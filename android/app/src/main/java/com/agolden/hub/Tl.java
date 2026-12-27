package com.agolden.hub;

import android.content.Context;
import android.webkit.WebView;

import org.json.JSONObject;

/* Shared file: kept the same in every Android app that uses it (copied out from the kit, only the package line differs).
 * The texts Android shows outside the page (pop-ups, notifications, short messages, widgets) in the app's language: the
 * same language files as the page (lang/<code>.json and lang/kit/<code>.json inside the app), English is the key.
 *   Tl.t(context, "{1} is updated.", name)
 * Which language: the page knows (kit i18n.html); Danger asks it each time the page opens and it's remembered here, so a
 * notification while the app is closed is in that language too. Anything that goes wrong gives the English text: a text
 * must never stop an alarm or an update. Nothing is downloaded. */
public final class Tl {
    private static final String PREFS = "ag-tl";
    private static String have = null;                 // the language D holds
    private static JSONObject D = new JSONObject();
    private Tl() { }

    /** Ask the app's page for its language (call it from any thread, once the page is open). */
    static void learn(final Context c, final WebView web) {
        web.post(() -> {
            try {
                web.evaluateJavascript("window.agI18n?String(agI18n.code):''", v -> {
                    String code = v == null ? "" : v.replace("\"", "");
                    if (code.matches("[a-z]{2}(-[A-Z]{2})?")) c.getSharedPreferences(PREFS, 0).edit().putString("code", code).apply();
                });
            } catch (Throwable ignored) { }
        });
    }

    static String t(Context c, String en, Object... vals) {
        String s = en;
        try {
            String code = c.getSharedPreferences(PREFS, 0).getString("code", "en");
            if (!"en".equals(code)) s = lines(c.getApplicationContext() == null ? c : c.getApplicationContext(), code).optString(en, en);
        } catch (Throwable ignored) { }
        StringBuilder o = new StringBuilder();          // {1} {2}… in one go, so a name with {2} in it stays as it is
        for (int i = 0; i < s.length(); i++) {
            int n = i + 2 < s.length() && s.charAt(i) == '{' && s.charAt(i + 2) == '}' ? s.charAt(i + 1) - '0' : 0;
            if (n >= 1 && n <= vals.length) { o.append(vals[n - 1]); i += 2; } else o.append(s.charAt(i));
        }
        return o.toString();
    }

    private static synchronized JSONObject lines(Context c, String code) {
        if (code.equals(have)) return D;
        JSONObject all = new JSONObject();
        for (String f : new String[]{"lang/kit/" + code + ".json", "lang/" + code + ".json"}) {
            try (java.io.InputStream in = c.getAssets().open(f)) {
                java.io.ByteArrayOutputStream b = new java.io.ByteArrayOutputStream(); byte[] buf = new byte[16384]; int n;
                while ((n = in.read(buf)) > 0) b.write(buf, 0, n);
                JSONObject j = new JSONObject(b.toString("UTF-8"));
                for (java.util.Iterator<String> k = j.keys(); k.hasNext(); ) { String key = k.next(); all.put(key, j.get(key)); }
            } catch (Exception ignored) { }
        }
        D = all; have = code; return D;
    }
}
