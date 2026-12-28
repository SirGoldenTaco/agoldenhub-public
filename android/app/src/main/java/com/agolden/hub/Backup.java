package com.agolden.hub;

import android.app.Activity;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.UriPermission;
import android.database.Cursor;
import android.net.Uri;
import android.provider.DocumentsContract;
import android.util.Base64;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.SecureRandom;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Date;
import java.util.Iterator;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.TimeZone;
import java.util.TreeMap;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

import javax.crypto.Cipher;
import javax.crypto.Mac;
import javax.crypto.spec.GCMParameterSpec;
import javax.crypto.spec.SecretKeySpec;

/* Shared file: kept the same in every Android app that uses it (copied out from the kit, only the package line differs).
 * Backup on the phone: a copy of the app's settings in the places the person picks, and bringing one back. The page is
 * kit backup.html, the same as on a PC, and the copies are the same files (kit backup.js): a copy made on a PC opens
 * here and the other way round, locked ones too (AES-256-GCM, the key made from the password with scrypt).
 *   web.addJavascriptInterface(new Backup(this, web), "AGBackup");
 *   web.addJavascriptInterface(new Backup(this, web, "kb:lang,height"), "AGBackup");   settings the Android side keeps:
 *       "<preferences file>:<name>,<name>…", only the names listed go in a copy or come back from one
 *   new Backup(…).also(own)      settings kept any other way (Own: read them as text, take that text back), and
 *                                what the Android side does once settings came back
 * What's in a copy: the page's own settings (its localStorage, sent by the page), those Android settings, and, only when
 * the copy is locked with a password, the app's keys (Vault). Nothing that looks like a key goes into an open copy.
 * Places: inside the app (every copy, in its private storage: gone when the app is uninstalled), a folder picked with
 * Android's own picker (an SD card or a USB stick too),
 * WebDAV / Nextcloud. Off until the person turns it on; nothing goes
 * online while the page's Internet switch is off. Only the app's own page can ask for any of this. */
public final class Backup {
    static final String PREFS = "agbackup";
    private static final ExecutorService WORK = Executors.newSingleThreadExecutor();
    static Runnable picked;                       // told when the folder picker is done (BackupActivity)
    static volatile boolean chose;                // …with a folder (not cancelled)
    private static JSONObject page;               // what the page sent last
    private final Activity a;
    private final WebView web;
    private final Vault vault;
    private final Map<String, List<String>> own = new TreeMap<>();
    /** Settings the Android side keeps in its own way. read: as text (null: none); back: a copy's text (null: only the listed preferences came back). */
    public interface Own { String read() throws Exception; void back(String text) throws Exception; }
    private Own more;
    public Backup also(Own o) { more = o; return this; }

    public Backup(Activity a, WebView web, String... prefs) {
        this.a = a; this.web = web; vault = new Vault(a, web);
        for (String p : prefs) { int i = p.indexOf(':'); if (i > 0) own.put(p.substring(0, i), java.util.Arrays.asList(p.substring(i + 1).split(","))); }
    }

    /** The app's own page (the same test as the Danger zone): a site shown inside the app can't ask for a copy. */
    private volatile String url = "";
    private boolean ownPage() {
        final java.util.concurrent.CountDownLatch got = new java.util.concurrent.CountDownLatch(1);
        a.runOnUiThread(() -> { try { String u = web.getUrl(); url = u == null ? "" : u; } catch (Exception ignored) { } got.countDown(); });
        try { if (!got.await(60, java.util.concurrent.TimeUnit.SECONDS)) return false; } catch (InterruptedException e) { return false; }      // a busy phone (just started, a heavy page) takes longer than a moment: giving up left the page waiting for good (12-24)
        String u = url;
        return u.isEmpty() || u.startsWith("file:///android_asset/") || u.startsWith("https://appassets.androidplatform.net/")
            || u.startsWith("http://127.0.0.1") || u.startsWith("http://localhost") || Vault.OWN_SITE != null && u.matches(Vault.OWN_SITE);
    }

    /** The page asks (backup.html): the answer goes back to agBackupDone(id, answer). */
    @JavascriptInterface public void call(final int id, final String what, final String args) {
        WORK.execute(() -> {
            if (!ownPage()) return;
            Object r;
            try { r = answer(what, new JSONArray(args == null || args.isEmpty() ? "[]" : args), id); if (r == WAIT) return; }
            catch (Exception e) { r = fail(e); }
            done(id, r);
        });
    }
    private static final Object WAIT = new Object();
    private void done(int id, Object r) {
        final String js = "window.agBackupDone&&agBackupDone(" + id + "," + (r == null ? "null" : r instanceof String ? JSONObject.quote((String) r) : r.toString()).replace("\u2028", "\\u2028").replace("\u2029", "\\u2029") + ")";
        a.runOnUiThread(() -> { try { web.evaluateJavascript(js, null); } catch (Exception ignored) { } });
    }
    private static JSONObject fail(Exception e) { try { return new JSONObject().put("ok", false).put("error", e.getMessage() == null ? e.getClass().getSimpleName() : e.getMessage()); } catch (Exception x) { return new JSONObject(); } }

    private Object answer(String what, JSONArray v, final int id) throws Exception {
        switch (what) {
            case "view": return view();
            case "set": set(v.getJSONObject(0)); return view();
            case "run": if ("look".equals(v.optString(1))) { page = v.optJSONObject(0); return new JSONObject().put("ok", true); } return run(v.optJSONObject(0), v.optString(1, "now"));      // look: what the page holds now, for Compare
            case "list": { JSONArray o = new JSONArray(); for (Copy c : list()) o.put(c.json()); return o; }
            case "compare": return compare(v.getString(0), text(v, 1));
            case "restore": return restore(v.getString(0), v.optJSONObject(1), text(v, 2));
            case "pick":
                chose = false; picked = () -> { picked = null; WORK.execute(() -> done(id, chose ? folderName(cfg()) : "")); };
                a.runOnUiThread(() -> { try { a.startActivity(new Intent(a, BackupActivity.class)); } catch (Exception e) { picked = null; done(id, ""); } });
                return WAIT;
            default: throw new Exception("unknown");
        }
    }
    private static String text(JSONArray v, int i) { return v.isNull(i) ? null : v.optString(i, null); }

    /* ---------------------------------------------------------------- the choices */
    private SharedPreferences sp() { return a.getSharedPreferences(PREFS, 0); }
    static JSONObject defaults() throws Exception {
        return new JSONObject().put("on", false).put("when", "change").put("what", new JSONObject().put("settings", true).put("lists", true).put("keys", false))
            .put("lock", false).put("keep", 10).put("mode", "backup")
            .put("places", new JSONObject().put("folder", new JSONObject().put("on", false).put("path", "")).put("webdav", new JSONObject().put("on", false).put("url", "").put("user", "")))
            .put("state", new JSONObject()).put("last", 0);
    }
    private JSONObject cfg() {
        try {
            JSONObject c = defaults(), j = new JSONObject(sp().getString("cfg", "{}"));
            merge(c, j); return c;
        } catch (Exception e) { try { return defaults(); } catch (Exception x) { return new JSONObject(); } }
    }
    /** Puts b's values into c, going into the groups ("what", "places") instead of replacing them. */
    static void merge(JSONObject c, JSONObject b) throws Exception {
        for (Iterator<String> i = b.keys(); i.hasNext(); ) {
            String k = i.next(); Object v = b.get(k);
            if (v instanceof JSONObject && c.opt(k) instanceof JSONObject) merge(c.getJSONObject(k), (JSONObject) v); else c.put(k, v);
        }
    }
    private void save(JSONObject c) { sp().edit().putString("cfg", c.toString()).commit(); }
    private void set(JSONObject o) throws Exception {
        JSONObject c = cfg(), n = new JSONObject();
        for (String k : new String[]{"on", "when", "lock", "keep"}) if (o.has(k)) n.put(k, o.get(k));
        if (o.optJSONObject("what") != null) n.put("what", o.get("what"));
        JSONObject p = o.optJSONObject("places");
        if (p != null) { JSONObject q = new JSONObject(); for (String k : new String[]{"folder", "webdav"}) if (p.optJSONObject(k) != null) q.put(k, p.get(k)); n.put("places", q); }
        if (o.has("pass") && !vault.set("backup.pass", o.getString("pass"))) throw new Exception("nopass");      // not kept encrypted: not kept at all
        if (o.has("webdavPass")) vault.set("backup.webdav", o.getString("webdavPass"));
        merge(c, n);
        if (!c.optBoolean("lock")) c.getJSONObject("what").put("keys", false);
        save(c);
    }
    private String app() { return a.getApplicationInfo().loadLabel(a.getPackageManager()).toString().replaceAll(" Test$", ""); }
    private String key() { return app().toLowerCase(Locale.ROOT).replaceAll("[^a-z0-9]", ""); }
    /** A made-up label for this device ("Phone 4F2A"), never its name or model. */
    private String dev() { String d = sp().getString("dev", null); if (d == null) { byte[] b = new byte[2]; new SecureRandom().nextBytes(b); d = String.format(Locale.US, "Phone %02X%02X", b[0] & 255, b[1] & 255); sp().edit().putString("dev", d).commit(); } return d; }
    private boolean netOff() { return "1".equals(vault.get("agnet.off")); }
    private JSONObject view() throws Exception {
        JSONObject c = cfg(); String f = folderName(c); JSONObject p = c.getJSONObject("places").getJSONObject("folder");
        p.put("path", f); c.remove("hash");
        return new JSONObject().put("cfg", c).put("device", dev()).put("app", app()).put("phone", true)
            .put("hasPass", vault.get("backup.pass") != null).put("hasWebdavPass", vault.get("backup.webdav") != null).put("netOff", netOff()).put("usbHere", false).put("here", "");
    }

    /* ---------------------------------------------------------------- what goes in a copy */
    static boolean secret(String k) { return Pattern.compile("token|secret|passw|api.?key|cookie|session", Pattern.CASE_INSENSITIVE).matcher(k).find(); }
    /** A value that only means something on one device: a Windows path on a phone, a phone's own file address on a PC. */
    static boolean elsewhere(String v) { return v != null && Pattern.compile("(^|\")[A-Za-z]:\\\\").matcher(v).find(); }
    private JSONObject make() throws Exception {
        JSONObject c = cfg(), w = c.getJSONObject("what"), b = new JSONObject(), p = new JSONObject(), f = new JSONObject();
        boolean keys = c.optBoolean("lock") && w.optBoolean("keys");
        if (page != null) for (String k : sorted(page)) {
            if (secret(k) && !keys) continue;
            if (w.optBoolean(k.startsWith("agolden-") || k.startsWith("ag-") ? "settings" : "lists")) p.put(k, page.get(k));
        }
        if (w.optBoolean("settings")) for (String n : own.keySet()) { JSONObject o = new JSONObject(); Map<String, ?> all = a.getSharedPreferences(n, 0).getAll();
            for (String k : own.get(n)) if (all.get(k) != null && (keys || !secret(k))) o.put(k, typed(all.get(k)));
            if (o.length() > 0) f.put("android:" + n, o.toString()); }
        if (w.optBoolean("settings") && more != null) { String t = more.read(); if (t != null) f.put("android", t); }
        JSONObject ks = null;
        if (keys) { ks = new JSONObject(); for (String k : new TreeMap<>(a.getSharedPreferences("agvault", 0).getAll()).keySet()) if (!k.startsWith("backup.")) { String s = vault.get(k); if (s != null) ks.put(k, s); } }
        return b.put("app", app()).put("device", dev()).put("os", "android").put("at", System.currentTimeMillis()).put("page", p).put("files", f).put("keys", ks == null ? JSONObject.NULL : ks);
    }
    static List<String> sorted(JSONObject o) { List<String> l = new ArrayList<>(); for (Iterator<String> i = o.keys(); i.hasNext(); ) l.add(i.next()); Collections.sort(l); return l; }
    /** An Android setting with its kind, so it comes back as the same kind (a number written as text would crash the app). */
    static JSONArray typed(Object v) {
        if (v instanceof java.util.Set) { JSONArray s = new JSONArray(); List<String> l = new ArrayList<>(); for (Object x : (java.util.Set<?>) v) l.add(String.valueOf(x)); Collections.sort(l); for (String x : l) s.put(x); return new JSONArray().put("set").put(s); }
        return new JSONArray().put(v instanceof Boolean ? "bool" : v instanceof Integer ? "int" : v instanceof Long ? "long" : v instanceof Float ? "float" : "text").put(v instanceof Boolean ? v : String.valueOf(v));
    }
    static void put(SharedPreferences.Editor e, String k, JSONArray t) throws Exception {
        switch (t.getString(0)) {
            case "bool": e.putBoolean(k, t.getBoolean(1)); break;
            case "int": e.putInt(k, Integer.parseInt(t.getString(1))); break;
            case "long": e.putLong(k, Long.parseLong(t.getString(1))); break;
            case "float": e.putFloat(k, Float.parseFloat(t.getString(1))); break;
            case "set": { java.util.Set<String> s = new java.util.HashSet<>(); JSONArray j = t.getJSONArray(1); for (int i = 0; i < j.length(); i++) s.add(j.getString(i)); e.putStringSet(k, s); break; }
            default: e.putString(k, t.getString(1));
        }
    }
    private static String hash(JSONObject b) throws Exception {
        return Base64.encodeToString(MessageDigest.getInstance("SHA-256").digest((b.get("page") + "\n" + b.get("files") + "\n" + b.get("keys")).getBytes(StandardCharsets.UTF_8)), Base64.NO_WRAP);
    }

    /* ---------------------------------------------------------------- locking (the same as on a PC) */
    static String seal(JSONObject body, boolean lock, String pass) throws Exception {
        JSONObject o = new JSONObject().put("v", 1).put("locked", lock).put("app", body.get("app")).put("device", body.get("device")).put("at", body.get("at"));
        if (!lock) return o.put("body", body).toString();
        if (pass == null) throw new Exception("nopass");
        byte[] salt = new byte[16], iv = new byte[12]; SecureRandom r = new SecureRandom(); r.nextBytes(salt); r.nextBytes(iv);
        Cipher c = Cipher.getInstance("AES/GCM/NoPadding"); c.init(Cipher.ENCRYPT_MODE, new SecretKeySpec(scrypt(pass.getBytes(StandardCharsets.UTF_8), salt, 16384, 8, 1, 32), "AES"), new GCMParameterSpec(128, iv));
        byte[] all = c.doFinal(body.toString().getBytes(StandardCharsets.UTF_8)); int n = all.length - 16;
        return o.put("salt", b64(salt, 0, 16)).put("iv", b64(iv, 0, 12)).put("tag", b64(all, n, 16)).put("data", b64(all, 0, n)).toString();
    }
    static JSONObject open(String txt, String pass) throws Exception {
        JSONObject w = new JSONObject(txt); if (!w.optBoolean("locked")) return w.getJSONObject("body");
        if (pass == null || pass.isEmpty()) throw new Exception("needpass");
        byte[] data = Base64.decode(w.getString("data"), Base64.DEFAULT), tag = Base64.decode(w.getString("tag"), Base64.DEFAULT), all = java.util.Arrays.copyOf(data, data.length + tag.length);
        System.arraycopy(tag, 0, all, data.length, tag.length);
        Cipher c = Cipher.getInstance("AES/GCM/NoPadding"); c.init(Cipher.DECRYPT_MODE, new SecretKeySpec(scrypt(pass.getBytes(StandardCharsets.UTF_8), Base64.decode(w.getString("salt"), Base64.DEFAULT), 16384, 8, 1, 32), "AES"), new GCMParameterSpec(128, Base64.decode(w.getString("iv"), Base64.DEFAULT)));
        byte[] t; try { t = c.doFinal(all); } catch (Exception e) { throw new Exception("badpass"); }
        return new JSONObject(new String(t, StandardCharsets.UTF_8));
    }
    private static String b64(byte[] b, int at, int n) { return Base64.encodeToString(b, at, n, Base64.NO_WRAP); }
    /** scrypt (RFC 7914): Android has none of its own, and the PC's copies use it. */
    static byte[] scrypt(byte[] pass, byte[] salt, int N, int r, int p, int len) throws Exception {
        byte[] b = pbkdf2(pass, salt, p * 128 * r); int w = 32 * r;
        int[] x = new int[w], y = new int[w], v = new int[N * w], t = new int[16];
        for (int q = 0; q < p; q++) {
            int o = q * 128 * r;
            for (int i = 0; i < w; i++) x[i] = (b[o + i * 4] & 255) | (b[o + i * 4 + 1] & 255) << 8 | (b[o + i * 4 + 2] & 255) << 16 | (b[o + i * 4 + 3] & 255) << 24;
            for (int i = 0; i < N; i++) { System.arraycopy(x, 0, v, i * w, w); mix(x, y, t, r); }
            for (int i = 0; i < N; i++) { int j = (x[w - 16] & (N - 1)) * w; for (int k = 0; k < w; k++) x[k] ^= v[j + k]; mix(x, y, t, r); }
            for (int i = 0; i < w; i++) { b[o + i * 4] = (byte) x[i]; b[o + i * 4 + 1] = (byte) (x[i] >>> 8); b[o + i * 4 + 2] = (byte) (x[i] >>> 16); b[o + i * 4 + 3] = (byte) (x[i] >>> 24); }
        }
        return pbkdf2(pass, b, len);
    }
    private static void mix(int[] b, int[] y, int[] t, int r) {
        System.arraycopy(b, (2 * r - 1) * 16, t, 0, 16);
        for (int i = 0; i < 2 * r; i++) { for (int k = 0; k < 16; k++) t[k] ^= b[i * 16 + k]; salsa(t); System.arraycopy(t, 0, y, (i / 2 + (i & 1) * r) * 16, 16); }
        System.arraycopy(y, 0, b, 0, b.length);
    }
    private static int rot(int a, int n) { return a << n | a >>> 32 - n; }
    private static void salsa(int[] s) {
        int[] x = s.clone();
        for (int i = 0; i < 4; i++) {
            for (int c = 0; c < 4; c++) quarter(x, c * 5, (c * 5 + 4) & 15, (c * 5 + 8) & 15, (c * 5 + 12) & 15);
            for (int c = 0; c < 4; c++) quarter(x, c * 5, c * 4 + (c + 1 & 3), c * 4 + (c + 2 & 3), c * 4 + (c + 3 & 3));
        }
        for (int i = 0; i < 16; i++) s[i] += x[i];
    }
    private static void quarter(int[] x, int a, int b, int c, int d) { x[b] ^= rot(x[a] + x[d], 7); x[c] ^= rot(x[b] + x[a], 9); x[d] ^= rot(x[c] + x[b], 13); x[a] ^= rot(x[d] + x[c], 18); }
    /** PBKDF2-HMAC-SHA256 with one round (all scrypt needs). */
    private static byte[] pbkdf2(byte[] pass, byte[] salt, int len) throws Exception {
        Mac m = Mac.getInstance("HmacSHA256"); m.init(new SecretKeySpec(pass.length == 0 ? new byte[1] : pass, "HmacSHA256")); byte[] out = new byte[len];
        for (int i = 1, at = 0; at < len; i++) { m.update(salt); byte[] u = m.doFinal(new byte[]{(byte) (i >>> 24), (byte) (i >>> 16), (byte) (i >>> 8), (byte) i}); int n = Math.min(32, len - at); System.arraycopy(u, 0, out, at, n); at += n; }
        return out;
    }

    /* ---------------------------------------------------------------- the places */
    private File here() { File d = new File(a.getFilesDir(), "agbackups"); d.mkdirs(); return d; }
    private static Uri tree(Context c) {
        String s = c.getSharedPreferences(PREFS, 0).getString("tree", ""); if (s.isEmpty()) return null; Uri u = Uri.parse(s);
        for (UriPermission p : c.getContentResolver().getPersistedUriPermissions()) if (p.getUri().equals(u) && p.isWritePermission()) return u;
        return null;
    }
    /** The picked folder in words ("" when there is none, or Android took the permission back). */
    private String folderName(JSONObject c) {
        Uri t = tree(a); if (t == null) return "";
        String id = DocumentsContract.getTreeDocumentId(t); int i = id.indexOf(':'); String p = i >= 0 ? id.substring(i + 1) : id;
        return p.isEmpty() ? "/" : p;
    }
    private static Uri root(Uri t) { return DocumentsContract.buildDocumentUriUsingTree(t, DocumentsContract.getTreeDocumentId(t)); }
    private boolean mine(String n) { return n != null && n.startsWith(key() + "-") && n.endsWith(".agbackup"); }
    /** This app's copies in the picked folder: name → address. */
    private TreeMap<String, Uri> inFolder(Uri t) throws Exception {
        TreeMap<String, Uri> out = new TreeMap<>();
        try (Cursor k = a.getContentResolver().query(DocumentsContract.buildChildDocumentsUriUsingTree(t, DocumentsContract.getTreeDocumentId(t)), new String[]{DocumentsContract.Document.COLUMN_DOCUMENT_ID, DocumentsContract.Document.COLUMN_DISPLAY_NAME}, null, null, null)) {
            if (k == null) throw new Exception("write");
            while (k.moveToNext()) if (mine(k.getString(1))) out.put(k.getString(1), DocumentsContract.buildDocumentUriUsingTree(t, k.getString(0)));
        }
        return out;
    }
    private void toFolder(String name, String txt, int keep) throws Exception {
        Uri t = tree(a); if (t == null) throw new Exception("write");
        Uri u = DocumentsContract.createDocument(a.getContentResolver(), root(t), "application/octet-stream", name); if (u == null) throw new Exception("write");
        try (OutputStream o = a.getContentResolver().openOutputStream(u)) { o.write(txt.getBytes(StandardCharsets.UTF_8)); }
        catch (Exception e) { try { DocumentsContract.deleteDocument(a.getContentResolver(), u); } catch (Exception ignored) { } throw new Exception("write"); }
        TreeMap<String, Uri> l = inFolder(t); int drop = l.size() - keep;
        for (Uri old : l.values()) { if (drop-- <= 0) break; try { DocumentsContract.deleteDocument(a.getContentResolver(), old); } catch (Exception ignored) { } }
    }
    private void toHere(String name, String txt, int keep) throws Exception {
        File tmp = new File(here(), name + ".part"); try (FileOutputStream o = new FileOutputStream(tmp)) { o.write(txt.getBytes(StandardCharsets.UTF_8)); }
        if (!tmp.renameTo(new File(here(), name))) { tmp.delete(); throw new Exception("write"); }
        List<String> l = hereNames(); for (int i = 0; i < l.size() - keep; i++) new File(here(), l.get(i)).delete();
    }
    private List<String> hereNames() { List<String> l = new ArrayList<>(); String[] all = here().list(); if (all != null) for (String n : all) if (mine(n)) l.add(n); Collections.sort(l); return l; }
    /** One WebDAV file. A PUT into a folder that isn't there answers 404 or 409: said as "nofolder". */
    private String dav(JSONObject c, String method, String name, String body) throws Exception {
        JSONObject w = c.getJSONObject("places").getJSONObject("webdav"); String base = w.optString("url").replaceAll("/+$", ""); if (!base.startsWith("https://")) throw new Exception("nourl");
        HttpURLConnection h = (HttpURLConnection) new URL(base + "/" + Uri.encode(name)).openConnection();
        try {
            h.setRequestMethod(method); h.setConnectTimeout(20000); h.setReadTimeout(60000); h.setInstanceFollowRedirects(false);      // the password goes to the address typed in, nowhere else
            String pass = vault.get("backup.webdav");
            h.setRequestProperty("Authorization", "Basic " + Base64.encodeToString((w.optString("user") + ":" + (pass == null ? "" : pass)).getBytes(StandardCharsets.UTF_8), Base64.NO_WRAP));
            if (body != null) { h.setDoOutput(true); h.setRequestProperty("Content-Type", "application/json"); byte[] b = body.getBytes(StandardCharsets.UTF_8); h.setFixedLengthStreamingMode(b.length); try (OutputStream o = h.getOutputStream()) { o.write(b); } }
            int code = h.getResponseCode();
            if (code == 404 && !"PUT".equals(method)) return null;
            if (code == 404 || code == 409) throw new Exception("nofolder");
            if (code < 200 || code > 299) throw new Exception("webdav" + code);
            return "GET".equals(method) ? all(h.getInputStream()) : "";
        } finally { h.disconnect(); }
    }
    /** The phone can't ask WebDAV for a list, so the copies put there by phones are named in one small file beside them. */
    private JSONArray davIndex(JSONObject c) throws Exception { String t = dav(c, "GET", key() + "-copies.json", null); return t == null ? new JSONArray() : new JSONArray(t); }
    /** Two copies in one second have one name: the later one takes its place in the list. */
    private static JSONArray without(JSONArray l, String id) throws Exception { JSONArray o = new JSONArray(); for (int i = 0; i < l.length(); i++) if (!id.equals(l.getJSONObject(i).optString("id"))) o.put(l.get(i)); return o; }
    private void toDav(JSONObject c, String name, String txt, JSONObject b, int keep) throws Exception {
        JSONArray l = without(davIndex(c), name.replace(".agbackup", "")), n = new JSONArray(); dav(c, "PUT", name, txt);
        n.put(new JSONObject().put("id", name.replace(".agbackup", "")).put("at", b.get("at")).put("device", b.get("device")).put("size", txt.length()).put("locked", c.optBoolean("lock")));
        List<String> old = new ArrayList<>(); for (int i = 0; i < l.length(); i++) if (i < keep - 1) n.put(l.get(i)); else old.add(l.getJSONObject(i).getString("id"));
        dav(c, "PUT", key() + "-copies.json", n.toString());
        for (String o : old) if (mine(o + ".agbackup")) try { dav(c, "DELETE", o + ".agbackup", null); } catch (Exception ignored) { }
    }
    private static String all(InputStream in) throws Exception { try (InputStream i = in) { ByteArrayOutputStream o = new ByteArrayOutputStream(); byte[] b = new byte[65536]; int n; while ((n = i.read(b)) > 0) o.write(b, 0, n); return o.toString("UTF-8"); } }

    /* ---------------------------------------------------------------- making a copy */
    private JSONObject run(JSONObject p, String why) throws Exception {
        if (p != null) page = p;
        JSONObject c = cfg(); boolean now = "now".equals(why);
        if (!c.optBoolean("on") && !now) return new JSONObject().put("ok", false).put("off", true);
        JSONObject b = make(); String h = hash(b);
        if (!now && !"place".equals(why) && h.equals(c.optString("hash"))) return new JSONObject().put("ok", true).put("same", true);
        String txt = seal(b, c.optBoolean("lock"), vault.get("backup.pass")); int keep = Math.max(1, c.optInt("keep", 10));
        SimpleDateFormat f = new SimpleDateFormat("yyyy-MM-dd'T'HH-mm-ss", Locale.US); f.setTimeZone(TimeZone.getTimeZone("UTC"));
        String name = key() + "-" + f.format(new Date(b.getLong("at"))) + "-" + dev().replaceAll("[^A-Za-z0-9-]", "") + ".agbackup";
        toHere(name, txt, keep);
        JSONObject places = c.getJSONObject("places"), st = c.getJSONObject("state");
        if (places.getJSONObject("folder").optBoolean("on")) try { toFolder(name, txt, keep); mark(st, "folder", null); } catch (Exception e) { mark(st, "folder", e); }
        if (places.getJSONObject("webdav").optBoolean("on")) { if (netOff()) mark(st, "webdav", new Exception("netoff")); else try { toDav(c, name, txt, b, keep); mark(st, "webdav", null); } catch (Exception e) { mark(st, "webdav", e); } }
        c.put("last", b.get("at")).put("hash", h); save(c);
        return new JSONObject().put("ok", true).put("places", st);
    }
    private static void mark(JSONObject st, String k, Exception e) throws Exception { st.put(k, new JSONObject().put("ok", e == null).put("at", System.currentTimeMillis()).put("err", e == null ? "" : String.valueOf(e.getMessage()))); }

    /* ---------------------------------------------------------------- the list of copies, bringing one back */
    private static final class Copy {
        String id, device = ""; long at, size; boolean locked; final List<String> places = new ArrayList<>(); File file; Uri uri;
        JSONObject json() throws Exception { return new JSONObject().put("id", id).put("at", at).put("device", device).put("size", size).put("locked", locked).put("places", new JSONArray(places)); }
    }
    private static final Pattern HEAD = Pattern.compile("^\\s*\\{\"v\":\\d+,\"locked\":(true|false),\"app\":\"(?:[^\"\\\\]|\\\\.)*\",\"device\":(\"(?:[^\"\\\\]|\\\\.)*\"),\"at\":(\\d+)");
    /** Who made a copy and when: its first line of text is enough. */
    private static boolean head(Copy c, InputStream in) throws Exception {
        byte[] b = new byte[2048]; int n = 0, r; try (InputStream i = in) { while (n < b.length && (r = i.read(b, n, b.length - n)) > 0) n += r; }
        Matcher m = HEAD.matcher(new String(b, 0, n, StandardCharsets.UTF_8)); if (!m.find()) return false;
        c.locked = "true".equals(m.group(1)); c.device = new JSONArray("[" + m.group(2) + "]").getString(0); c.at = Long.parseLong(m.group(3)); return true;
    }
    private List<Copy> list() {
        TreeMap<String, Copy> by = new TreeMap<>(); JSONObject c = cfg(); JSONObject places = c.optJSONObject("places");
        for (String n : hereNames()) try { Copy x = new Copy(); x.id = n.replace(".agbackup", ""); x.file = new File(here(), n); x.size = x.file.length(); if (head(x, new FileInputStream(x.file))) { x.places.add("here"); by.put(x.id, x); } } catch (Exception ignored) { }
        if (places.optJSONObject("folder").optBoolean("on") && tree(a) != null) try {
            for (Map.Entry<String, Uri> e : inFolder(tree(a)).entrySet()) try { String id = e.getKey().replace(".agbackup", ""); Copy x = by.get(id); if (x == null) { x = new Copy(); x.id = id; x.uri = e.getValue(); if (!head(x, a.getContentResolver().openInputStream(x.uri))) continue; by.put(id, x); } x.places.add("folder"); } catch (Exception ignored) { }
        } catch (Exception ignored) { }
        if (places.optJSONObject("webdav").optBoolean("on") && !netOff()) try {
            JSONArray l = davIndex(c);
            for (int i = 0; i < l.length(); i++) { JSONObject j = l.getJSONObject(i); String id = j.getString("id"); if (!mine(id + ".agbackup") || !id.matches("[A-Za-z0-9-]+")) continue; Copy x = by.get(id); if (x == null) { x = new Copy(); x.id = id; x.at = j.getLong("at"); x.device = j.optString("device"); x.size = j.optLong("size"); x.locked = j.optBoolean("locked"); by.put(id, x); } x.places.add("webdav"); }
        } catch (Exception ignored) { }
        List<Copy> out = new ArrayList<>(by.values()); Collections.sort(out, (x, y) -> Long.compare(y.at, x.at)); return out;
    }
    private JSONObject read(String id, String pass) throws Exception {
        for (Copy c : list()) if (c.id.equals(id)) {
            String t = c.file != null ? all(new FileInputStream(c.file)) : c.uri != null ? all(a.getContentResolver().openInputStream(c.uri)) : dav(cfg(), "GET", id + ".agbackup", null);
            if (t == null) break;
            JSONObject b = open(t, pass != null ? pass : vault.get("backup.pass")), p = b.optJSONObject("page"), f = b.optJSONObject("files");
            if (p == null) b.put("page", p = new JSONObject()); if (f == null) b.put("files", f = new JSONObject());
            // a PC's copy: its own settings files and Windows paths mean nothing here
            for (String k : sorted(f)) if (!(k.startsWith("android:") && own.containsKey(k.substring(8)) || k.equals("android") && more != null)) f.remove(k);
            for (String k : sorted(p)) if (!(p.opt(k) instanceof String) || elsewhere(p.optString(k))) p.remove(k);
            return b;
        }
        throw new Exception("gone");
    }
    /** What would change here, by name (what's only here and not in the copy stays as it is). */
    static JSONArray differs(JSONObject copy, JSONObject now) { JSONArray o = new JSONArray(); for (String k : sorted(copy)) if (!copy.opt(k).equals(now.opt(k))) o.put(k); return o; }
    private JSONObject compare(String id, String pass) throws Exception {
        JSONObject b = read(id, pass), n = make(), k = b.optJSONObject("keys");
        if (page != null) n.put("page", page);      // everything here, also what a copy leaves out
        return new JSONObject().put("ok", true).put("at", b.get("at")).put("device", b.optString("device"))
            .put("diff", new JSONObject().put("page", differs(b.getJSONObject("page"), n.getJSONObject("page"))).put("files", differs(b.getJSONObject("files"), n.getJSONObject("files"))).put("keys", k == null ? 0 : k.length()));
    }
    private JSONObject restore(String id, JSONObject g, String pass) throws Exception {
        JSONObject b = read(id, pass);
        run(null, "now");                    // how things are now, first: this can be undone (no copy, no restore)
        if (g == null || g.optBoolean("files")) { JSONObject f = b.getJSONObject("files");
            for (String n : sorted(f)) { if (n.equals("android")) continue; String file = n.substring(8); JSONObject o = new JSONObject(f.getString(n)); SharedPreferences.Editor e = a.getSharedPreferences(file, 0).edit();
                for (String k : sorted(o)) if (own.get(file).contains(k)) put(e, k, o.getJSONArray(k));
                e.commit(); }
            if (more != null) more.back(f.has("android") ? f.getString("android") : null); }
        JSONObject ks = b.optJSONObject("keys");
        if (ks != null && (g == null || g.optBoolean("keys"))) for (String k : sorted(ks)) if (!k.startsWith("backup.")) vault.set(k, ks.getString(k));
        return new JSONObject().put("ok", true).put("page", g == null || g.optBoolean("page") ? b.get("page") : JSONObject.NULL);
    }
}
