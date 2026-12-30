package com.agolden.hub;

import android.Manifest;
import android.app.Activity;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.content.pm.PackageInstaller;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.provider.Settings;
import android.webkit.JavascriptInterface;
import android.webkit.WebResourceRequest;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;

import org.json.JSONObject;

import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.ArrayList;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

/** The screen (assets/index.html, shared with the Windows app) plus the Android side of its buttons. */
public class MainActivity extends Activity {
    private WebView web;
    private boolean ready;
    private final ArrayList<String> waiting = new ArrayList<>();
    private final ExecutorService bg = Executors.newFixedThreadPool(3);
    private BroadcastReceiver installReceiver;
    private String installAction;

    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);

        web = new WebView(this);
        web.setBackgroundColor(0xFF000000);
        web.getSettings().setJavaScriptEnabled(true);
        web.getSettings().setDomStorageEnabled(true);
        web.addJavascriptInterface(new Danger(this, web), "AGDanger");      // Settings → Danger zone (reset / uninstall)
        web.addJavascriptInterface(new Vault(this, web), "agVault");        // secrets (keys, tokens) encrypted with the Android Keystore; the page uses window.agVault
        web.addJavascriptInterface(new Backup(this, web), "AGBackup");      // Settings â†’ Backup (kit backup.html)
        web.addJavascriptInterface(new Bridge(), "HUBA");
        // the page says which theme is on (Dark, Light, AMOLED) and its background colour: the phone's bars match it
        web.addJavascriptInterface(new Object() {
            @android.webkit.JavascriptInterface public void theme(String s) { runOnUiThread(() -> agBars(s)); }
        }, "agAndroid");
        web.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                if ("file".equals(r.getUrl().getScheme())) return false;
                openLink(r.getUrl().toString());
                return true;
            }
            @Override public void onPageFinished(WebView v, String url) {
                ready = true;
                for (String c : waiting) web.evaluateJavascript(c, null);
                waiting.clear();
            }
        });
        setContentView(web);
        web.loadUrl("file:///android_asset/index.html");
        registerInstallReceiver();
        if (Hub.prefs(this).getBoolean("notify", false) || Hub.prefs(this).getBoolean("auto", false)) CheckReceiver.arm(this);
    }

    @Override
    protected void onResume() {
        super.onResume();
        js("window.hubRefresh&&window.hubRefresh()");      // versions may have changed while you were in another app
    }

    @Override
    protected void onDestroy() {
        if (installReceiver != null) { try { unregisterReceiver(installReceiver); } catch (Exception ignored) { } }
        bg.shutdown();
        super.onDestroy();
    }

    private void js(String code) {
        runOnUiThread(() -> {
            if (ready || code.startsWith("window.hubDone(")) web.evaluateJavascript(code, null);
            else waiting.add(code);
        });
    }
    private void toast(String m) { runOnUiThread(() -> Toast.makeText(this, m, Toast.LENGTH_LONG).show()); }
    private void openLink(String url) {
        try { startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url))); } catch (Exception e) { toast(Tl.t(this, "Nothing on this phone can open that link.")); }
    }

    private class Bridge {
        @JavascriptInterface
        public void call(String name, String args, int id) {
            bg.execute(() -> {
                boolean ok = true;
                String out;
                try {
                    JSONObject r = handle(name, new JSONObject(args == null || args.isEmpty() ? "{}" : args));
                    out = r == null ? "{}" : r.toString();
                } catch (Exception e) {
                    ok = false;
                    out = "{\"error\":" + JSONObject.quote(e.getMessage() == null ? Tl.t(MainActivity.this, "Something went wrong.") : e.getMessage()) + "}";
                }
                js("window.hubDone(" + id + "," + ok + "," + JSONObject.quote(out) + ")");
            });
        }
    }

    // the same calls the page itself stops while Internet is off (NETCALLS in index.html); "status" shows what was known last
    private static final java.util.Set<String> NET_CALLS = new java.util.HashSet<>(java.util.Arrays.asList("install", "changes"));

    private JSONObject handle(String name, JSONObject a) throws Exception {
        if (NET_CALLS.contains(name) && Hub.netOff(this)) throw new Exception(Tl.t(this, Hub.NET_OFF));
        switch (name) {
            case "status": {
                JSONObject s = Hub.status(this, a.optBoolean("fresh"));
                CheckReceiver.tell(this);          // also clears the notification once everything is up to date
                return s;
            }
            case "settings":
                if (a.has("notify")) {
                    Hub.prefs(this).edit().putBoolean("notify", a.optBoolean("notify")).apply();
                    if (a.optBoolean("notify")) {                // turned on: ask for the notification permission now, and start the checks
                        CheckReceiver.arm(this);
                        if (Build.VERSION.SDK_INT >= 33 && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED)
                            runOnUiThread(() -> requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS}, 7));
                    }
                }
                if (a.has("auto")) Hub.prefs(this).edit().putBoolean("auto", a.optBoolean("auto")).apply();
                if (a.has("root")) {
                    boolean on = a.optBoolean("root");
                    if (on && !Hub.su("id").contains("uid=0")) throw new Exception(Tl.t(this, "Root access was refused. Allow aGoldenHub in APatch, then turn this on again."));
                    Hub.prefs(this).edit().putBoolean("root", on).apply();
                    if (!on) Hub.prefs(this).edit().putBoolean("auto", false).apply();
                }
                return new JSONObject();
            case "link":
                if (a.optString("url").startsWith("http")) { final String u = a.optString("url"); runOnUiThread(() -> openLink(u)); }
                return new JSONObject();
            case "open": {
                String[] app = Hub.find(a.optString("key"));
                if (app == null) throw new Exception(Tl.t(this, "Unknown app."));
                if ("hub".equals(app[0])) return new JSONObject();
                Intent i = getPackageManager().getLaunchIntentForPackage(app[5]);
                if (i == null) throw new Exception(Tl.t(this, "{1} isn't installed on this phone.", app[1]));
                runOnUiThread(() -> startActivity(i));
                return new JSONObject();
            }
            case "uninstall": {
                String[] app = Hub.find(a.optString("key"));
                if (app == null || "hub".equals(app[0])) throw new Exception(Tl.t(this, "That can't be uninstalled from here."));
                final String pkg = app[5], appName = app[1];
                if (getPackageManager().getLaunchIntentForPackage(pkg) == null) {
                    try { getPackageManager().getPackageInfo(pkg, 0); } catch (Exception e) { throw new Exception(Tl.t(this, "{1} isn't installed on this phone.", appName)); }
                }
                if (Hub.prefs(this).getBoolean("root", false)) {
                    // root: asked here, then removed without Android's own screen. "Keep its data" = pm uninstall -k
                    final int[] pick = {-1};
                    final java.util.concurrent.CountDownLatch done = new java.util.concurrent.CountDownLatch(1);
                    runOnUiThread(() -> {
                        android.app.AlertDialog d = new android.app.AlertDialog.Builder(this, android.R.style.Theme_DeviceDefault_Dialog_Alert)
                                .setTitle(Tl.t(this, "Uninstall {1}?", appName))
                                .setMessage(Tl.t(this, "It's removed from this phone. You can install it again from aGoldenHub any time."))
                                .setPositiveButton(Tl.t(this, "Uninstall"), (x, y) -> pick[0] = 0)
                                .setNeutralButton(Tl.t(this, "Uninstall, keep its data"), (x, y) -> pick[0] = 1)
                                .setNegativeButton(Tl.t(this, "Cancel"), (x, y) -> pick[0] = -1)
                                .setOnDismissListener(x -> done.countDown()).create();
                        d.show();
                    });
                    done.await();
                    if (pick[0] < 0) return new JSONObject().put("cancelled", true);
                    String out = Hub.su("pm uninstall " + (pick[0] == 1 ? "-k " : "") + "--user 0 " + pkg + " 2>&1").trim();
                    if (!out.toLowerCase().contains("success")) throw new Exception(Tl.t(this, "Android didn't uninstall it: {1}", out.isEmpty() ? Tl.t(this, "no answer") : out));
                    return new JSONObject().put("note", pick[0] == 1 ? Tl.t(this, "{1} is uninstalled (its data is kept for a reinstall).", appName) : Tl.t(this, "{1} is uninstalled.", appName));
                }
                // no root: Android's own uninstall screen asks
                Intent i = new Intent(Intent.ACTION_DELETE, Uri.parse("package:" + pkg));
                runOnUiThread(() -> { try { startActivity(i); } catch (Exception e) { toast(Tl.t(this, "Android's uninstall screen didn't open.")); } });
                return new JSONObject().put("asked", true);
            }
            case "changes": {         // ✨ What's new: the commit messages between two versions
                String repo = a.optString("repo").replaceAll("[^\\w.-]", ""), from = a.optString("from").replaceAll("[^\\w.]", ""), to = a.optString("to").replaceAll("[^\\w.]", "");
                // releases from before the three-part numbers are tagged v2.92, shown as 2.92.0: both spellings are tried
                String old = "^(\\d+\\.\\d+)\\.0$"; java.net.HttpURLConnection h = null;
                java.util.LinkedHashSet<String> pairs = new java.util.LinkedHashSet<>();
                for (String f : new String[]{from, from.replaceFirst(old, "$1")}) for (String t : new String[]{to, to.replaceFirst(old, "$1")}) pairs.add("v" + f + "...v" + t);
                for (String p : pairs) {
                    h = (java.net.HttpURLConnection) new java.net.URL("https://api.github.com/repos/" + Hub.OWNER + "/" + repo + "/compare/" + p).openConnection();
                    h.setRequestProperty("Accept", "application/vnd.github+json");
                    h.setConnectTimeout(15000); h.setReadTimeout(20000);
                    if (h.getResponseCode() != 404) break;
                }
                if (h.getResponseCode() != 200) throw new Exception(Tl.t(this, "GitHub answered {1}", h.getResponseCode()));
                org.json.JSONArray cs = new JSONObject(Hub.readAll(h.getInputStream())).optJSONArray("commits"), out = new org.json.JSONArray();
                for (int i = 0; cs != null && i < cs.length(); i++) {
                    String m = cs.getJSONObject(i).getJSONObject("commit").optString("message");
                    int c = m.indexOf("\n\nCo-Authored-By"); if (c > 0) m = m.substring(0, c);
                    if (!m.trim().isEmpty() && !m.startsWith("Merge ")) out.put(m.trim());
                }
                while (out.length() > 80) out.remove(0);
                return new JSONObject().put("commits", out);
            }
            case "running": return new JSONObject().put("keys", new org.json.JSONArray(Hub.running(this)));
            case "stop": {
                String[] app = Hub.find(a.optString("key"));
                if (app == null || "hub".equals(app[0])) throw new Exception(Tl.t(this, "That can't be stopped from here."));
                if (!Hub.prefs(this).getBoolean("root", false)) throw new Exception(Tl.t(this, "Turn on root in Settings to stop apps from here."));
                // stop-app (Android 14+) stops it like Force stop but leaves its alarms and jobs; older Android: force-stop
                String out = Hub.su("am stop-app " + app[5] + " 2>&1").toLowerCase();
                if (out.contains("unknown") || out.contains("error") || out.contains("exception")) Hub.su("am force-stop " + app[5]);
                return new JSONObject().put("note", Tl.t(this, "{1} was stopped.", app[1]));
            }
            case "forceClose": {
                String[] app = Hub.find(a.optString("key"));
                if (app == null || "hub".equals(app[0])) throw new Exception(Tl.t(this, "That can't be force closed from here."));
                final String pkg = app[5], appName = app[1];
                try { getPackageManager().getPackageInfo(pkg, 0); } catch (Exception e) { throw new Exception(Tl.t(this, "{1} isn't installed on this phone.", appName)); }
                if (Hub.prefs(this).getBoolean("root", false)) {
                    if (Hub.su("pidof " + pkg).trim().isEmpty()) return new JSONObject().put("note", Tl.t(this, "{1} isn't running.", appName));
                    final boolean[] yes = {false};
                    final java.util.concurrent.CountDownLatch done = new java.util.concurrent.CountDownLatch(1);
                    runOnUiThread(() -> new android.app.AlertDialog.Builder(this, android.R.style.Theme_DeviceDefault_Dialog_Alert)
                            .setTitle(Tl.t(this, "Force close {1}?", appName))
                            .setMessage(Tl.t(this, "It's stopped right away, with its background work and alarms it was holding."))
                            .setPositiveButton(Tl.t(this, "Force close"), (x, y) -> yes[0] = true)
                            .setNegativeButton(Tl.t(this, "Cancel"), null)
                            .setOnDismissListener(x -> done.countDown()).create().show());
                    done.await();
                    if (!yes[0]) return new JSONObject().put("cancelled", true);
                    Hub.su("am force-stop " + pkg);
                    return new JSONObject().put("note", Tl.t(this, "{1} was force closed.", appName));
                }
                // no root: Android's App info page has the Force stop button
                Intent i = new Intent(android.provider.Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.parse("package:" + pkg));
                runOnUiThread(() -> { try { startActivity(i); } catch (Exception e) { toast(Tl.t(this, "Android's App info page didn't open.")); } });
                return new JSONObject().put("note", Tl.t(this, "Tap Force stop on {1}'s App info page (turn on root in Settings to do it from here).", appName));
            }
            case "install": return install(a.optString("key"), a.optBoolean("all"));
        }
        throw new Exception("Not found");
    }

    /** Download the app's APK from its newest GitHub release and hand it to Android to install. */
    /** Install results by session, so "Update all" can wait for each app to really finish before starting the next. */
    private final java.util.Map<Integer, java.util.concurrent.ArrayBlockingQueue<String[]>> results = new java.util.concurrent.ConcurrentHashMap<>();

    private JSONObject install(String key, boolean all) throws Exception {
        String[] app = Hub.find(key);
        if (app == null) throw new Exception(Tl.t(this, "Unknown app."));
        if (Hub.useRoot(this)) {                  // root: no Android prompt at all, also for a first install
            java.io.File f = Hub.download(this, key, pct -> js("window.hubProgress&&window.hubProgress(" + JSONObject.quote(key) + "," + pct + "," + JSONObject.quote(Tl.t(this, "Downloading… {1}%", pct)) + ")"));
            js("window.hubProgress&&window.hubProgress(" + JSONObject.quote(key) + ",100," + JSONObject.quote(Tl.t(this, "Installing…")) + ")");
            String why = Hub.rootInstall(this, app[5], f);
            if (why.isEmpty()) return new JSONObject().put("note", all ? Tl.t(this, "{1} is updated.", app[1]) : Tl.t(this, "{1} is installed.", app[1]));
            return new JSONObject().put("ok", false).put("note", why);
        }
        if (!getPackageManager().canRequestPackageInstalls()) {
            runOnUiThread(() -> startActivity(new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES, Uri.parse("package:" + getPackageName()))));
            throw new Exception(Tl.t(this, "Allow aGoldenHub to install apps, then tap the button again."));
        }
        JSONObject l = Hub.latestCache(this).optJSONObject(key);
        String url = l == null ? "" : l.optString("url");
        if (url.isEmpty()) throw new Exception(Tl.t(this, "Couldn't find the Android file in the newest release. Check for updates and try again."));
        HttpURLConnection c = (HttpURLConnection) new URL(url).openConnection();
        c.setInstanceFollowRedirects(false);
        c.setConnectTimeout(15000); c.setReadTimeout(30000);     // a stalled download fails instead of hanging forever
        
        c.setRequestProperty("Accept", "application/octet-stream");
        int code = c.getResponseCode();
        if (code >= 300 && code < 400) {       // GitHub sends the file from another host, which must not get the token
            String loc = c.getHeaderField("Location");
            c.disconnect();
            c = (HttpURLConnection) new URL(loc).openConnection();
            c.setConnectTimeout(15000); c.setReadTimeout(30000);
            code = c.getResponseCode();
        }
        if (code == 403 || code == 429) {      // refused (the hourly limit): the plain release link, when the release has one
            String lim = Hub.limitNote(this, c, code), dl = l.optString("dl");
            if (!dl.isEmpty()) { c.disconnect(); c = Hub.plainLink(dl); code = c.getResponseCode(); }
            if (code != 200 && lim != null) throw new Exception(lim);
        }
        if (code != 200) throw new Exception(Tl.t(this, "The download failed ({1}).", code));
        long total = c.getContentLengthLong();
        PackageInstaller pi = getPackageManager().getPackageInstaller();
        PackageInstaller.SessionParams params = new PackageInstaller.SessionParams(PackageInstaller.SessionParams.MODE_FULL_INSTALL);
        params.setAppPackageName(app[5]);
        if (Build.VERSION.SDK_INT >= 31) params.setRequireUserAction(PackageInstaller.SessionParams.USER_ACTION_NOT_REQUIRED);
        final long before = Hub.updatedAt(this, app[5]);
        int id = pi.createSession(params);
        PackageInstaller.Session session = pi.openSession(id);
        try {
            try (InputStream in = c.getInputStream(); OutputStream out = session.openWrite("base.apk", 0, -1)) {
                byte[] buf = new byte[65536];
                long done = 0;
                int n, last = -1;
                while ((n = in.read(buf)) > 0) {
                    out.write(buf, 0, n);
                    done += n;
                    int pct = total > 0 ? (int) (done * 100 / total) : 0;
                    if (pct != last) { last = pct; js("window.hubProgress&&window.hubProgress(" + JSONObject.quote(key) + "," + pct + "," + JSONObject.quote(Tl.t(this, "Downloading… {1}%", pct)) + ")"); }
                }
                session.fsync(out);
            }
            // aGoldenHub itself restarts when it's replaced, so there's nothing to wait for
            boolean wait = !"hub".equals(app[0]);
            if (wait) results.put(id, new java.util.concurrent.ArrayBlockingQueue<>(1));
            PendingIntent sender = PendingIntent.getBroadcast(this, id, new Intent(installAction).setPackage(getPackageName()).putExtra("name", app[1]).putExtra("sid", id),
                    PendingIntent.FLAG_UPDATE_CURRENT | (Build.VERSION.SDK_INT >= 31 ? PendingIntent.FLAG_MUTABLE : 0));
            session.commit(sender.getIntentSender());
            session.close();
        } catch (Exception e) {
            try { session.abandon(); } catch (Exception ignored) { }
            throw e;
        }
        java.util.concurrent.ArrayBlockingQueue<String[]> q = results.get(id);
        if (q == null) return new JSONObject().put("note", Tl.t(this, "Installing {1}… Android may ask you to confirm.", app[1]));
        js("window.hubProgress&&window.hubProgress(" + JSONObject.quote(key) + ",100," + JSONObject.quote(Tl.t(this, "Installing…")) + ")");
        try {
            // Android's answer normally arrives on its own. If it gets lost, the app's own install time still tells
            // that it went through, so this never sits waiting on an update that already happened.
            long t0 = System.currentTimeMillis();
            String[] r = null;
            boolean seen = false;
            while (System.currentTimeMillis() - t0 < 180000) {
                r = q.poll(1, java.util.concurrent.TimeUnit.SECONDS);
                if (r != null) break;
                if (Hub.updatedAt(this, app[5]) != before) { seen = true; break; }
            }
            Hub.log("install " + app[5] + ": " + (r != null ? r[0] + " " + r[1] : seen ? "installed (Android's answer never came)" : "no answer in 3 minutes") + ", " + (System.currentTimeMillis() - t0) / 1000 + " s");
            if (seen || (r != null && "ok".equals(r[0]))) return new JSONObject().put("note", Tl.t(this, "{1} is updated.", app[1]));
            if (r == null) {
                try { pi.abandonSession(id); } catch (Exception ignored) { }
                return new JSONObject().put("ok", false).put("note", Tl.t(this, "Android didn't finish it in 3 minutes"));
            }
            return new JSONObject().put("ok", false).put("note", r[1]);
        } finally { results.remove(id); }
    }

    private void registerInstallReceiver() {
        installAction = getPackageName() + ".INSTALL_RESULT";
        installReceiver = new BroadcastReceiver() {
            @Override public void onReceive(Context c, Intent i) {
                int st = i.getIntExtra(PackageInstaller.EXTRA_STATUS, PackageInstaller.STATUS_FAILURE);
                java.util.concurrent.ArrayBlockingQueue<String[]> q = results.get(i.getIntExtra("sid", -1));
                if (st == PackageInstaller.STATUS_PENDING_USER_ACTION) {
                    Intent confirm = i.getParcelableExtra(Intent.EXTRA_INTENT);
                    if (confirm != null) { confirm.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK); startActivity(confirm); }
                } else if (st == PackageInstaller.STATUS_SUCCESS) {
                    if (q != null) q.offer(new String[]{"ok", ""});
                    else { toast(Tl.t(c, "{1} is installed.", i.getStringExtra("name"))); js("window.hubRefresh&&window.hubRefresh()"); }
                } else {
                    String why = String.valueOf(i.getStringExtra(PackageInstaller.EXTRA_STATUS_MESSAGE));
                    String msg = why.contains("signatures") || why.contains("INSTALL_FAILED_UPDATE_INCOMPATIBLE")
                            ? Tl.t(c, "the installed copy was signed with a different key. Uninstall it, then install again from here")
                            : st == PackageInstaller.STATUS_FAILURE_ABORTED ? Tl.t(c, "the install was cancelled") : Tl.t(c, "it didn't install: {1}", why);
                    if (q != null) q.offer(new String[]{"fail", msg});
                    else { toast(i.getStringExtra("name") + ": " + msg + "."); js("window.hubRefresh&&window.hubRefresh()"); }
                }
            }
        };
        IntentFilter f = new IntentFilter(installAction);
        if (Build.VERSION.SDK_INT >= 33) registerReceiver(installReceiver, f, Context.RECEIVER_NOT_EXPORTED);
        else registerReceiver(installReceiver, f);
    }

    @Override
    public void onBackPressed() {
        // Back, the same in every aGolden app: close the inner screen that's open, otherwise go to the first tab,
        // otherwise leave the app (it keeps running in the background, like Home)
        if (web == null) { super.onBackPressed(); return; }
        web.evaluateJavascript("(function(){try{return !!((window.goBack&&window.goBack())||(window.agBack&&window.agBack()));}catch(e){return false;}})()", v -> {
            if (!"true".equals(v)) { try { moveTaskToBack(true); } catch (Exception e) { finish(); } }
        });
    }

    /** The phone's status and navigation bars take the page's background ("dark|rgb(20, 22, 26)"), with dark icons in Light. */
    private void agBars(String s) {
        try {
            String t = s == null ? "" : s.split("\\|")[0];
            int c = 0xFF000000;
            java.util.regex.Matcher m = java.util.regex.Pattern.compile("(\\d+)\\D+(\\d+)\\D+(\\d+)").matcher(s == null ? "" : s);
            if (m.find()) c = 0xFF000000 | (Integer.parseInt(m.group(1)) << 16) | (Integer.parseInt(m.group(2)) << 8) | Integer.parseInt(m.group(3));
            else if ("light".equals(t)) c = 0xFFF3F4F6;
            android.view.Window w = getWindow();
            w.setStatusBarColor(c);
            w.setNavigationBarColor(c);
            if (web != null) web.setBackgroundColor(c);
            android.view.View d = w.getDecorView();
            int f = d.getSystemUiVisibility(), lightBits = android.view.View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR | android.view.View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR;
            d.setSystemUiVisibility("light".equals(t) ? (f | lightBits) : (f & ~lightBits));
        } catch (Exception ignored) {}
    }
}
