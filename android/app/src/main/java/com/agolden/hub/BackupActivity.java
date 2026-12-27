package com.agolden.hub;

import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;

/* Shared file: kept the same in every Android app that uses it (copied out from the kit, only the package line differs).
 * Backup → A folder on this phone: Android's own folder picker (an SD card or a USB stick works too), and the folder is
 * remembered. Cancel leaves things as they were. */
public class BackupActivity extends Activity {
    private static final int RW = Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_GRANT_WRITE_URI_PERMISSION;

    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        if (b != null) return;
        try { startActivityForResult(new Intent(Intent.ACTION_OPEN_DOCUMENT_TREE).addFlags(RW | Intent.FLAG_GRANT_PERSISTABLE_URI_PERMISSION | Intent.FLAG_GRANT_PREFIX_URI_PERMISSION), 9); }
        catch (Exception e) { finish(); }          // a phone with no folder picker
    }

    @Override protected void onActivityResult(int req, int res, Intent data) {
        super.onActivityResult(req, res, data);
        Uri t = res == RESULT_OK && data != null ? data.getData() : null;
        if (t != null) try {
            getContentResolver().takePersistableUriPermission(t, RW);
            getSharedPreferences(Backup.PREFS, 0).edit().putString("tree", t.toString()).commit(); Backup.chose = true;
        } catch (Exception ignored) { }
        finish();
    }

    @Override protected void onDestroy() {
        super.onDestroy();
        if (isFinishing() && Backup.picked != null) Backup.picked.run();
    }
}
