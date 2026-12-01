/**
 * @typedef {"reset" | "uninstall" | "uninstallAll"} DangerAction
 * @typedef {{ android?: boolean, can?: Partial<Record<DangerAction, boolean>> }} DangerInfo
 * @typedef {{ ok?: boolean, cancelled?: boolean, note?: string }} DangerResult
 * @typedef {{ info: () => Promise<DangerInfo | null>, run: (action: DangerAction) => Promise<DangerResult> }} DangerBridge
 */

/**
 * Who does the work: the Android app (AGDanger, Danger.java) or the Windows / Linux app (trayOpt, desktop/danger.js).
 * Either one asks once more in its own pop-up before it does anything.
 *
 * @param {any} host the window
 * @returns {DangerBridge | null} null where neither is there (a plain browser)
 */
export function findDangerBridge(host) {
  if (host.AGDanger?.run)
    // Android's bridge answers right away, in JSON; its methods must be called on the object itself
    return {
      info() {
        try {
          return Promise.resolve(JSON.parse(host.AGDanger.info()));
        } catch {
          return Promise.resolve(null);
        }
      },
      run(action) {
        try {
          return Promise.resolve(JSON.parse(host.AGDanger.run(action)));
        } catch (error) {
          return Promise.resolve({ ok: false, note: String(error) });
        }
      },
    };
  if (typeof host.trayOpt === "function")
    return {
      info: () => host.trayOpt({ __x: "danger", v: "info" }),
      run: (action) => host.trayOpt({ __x: "danger", v: action }),
    };
  return null;
}
