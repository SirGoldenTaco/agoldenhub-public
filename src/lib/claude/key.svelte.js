// The user's own Claude API key, kept on this device (localStorage). Only agc.js sends it, to api.anthropic.com.
const STORAGE_KEY = "agc.key";

function readStoredKey() {
  try {
    return localStorage.getItem(STORAGE_KEY) || "";
  } catch {
    return "";
  }
}

class ClaudeKey {
  value = $state(readStoredKey());
  /** the line under the key field */
  message = $state(this.value ? "Key saved." : "");

  /** keeps what was typed (trimmed; empty removes the key) */
  save(typed) {
    this.value = typed.trim();
    try {
      localStorage.setItem(STORAGE_KEY, this.value);
    } catch {}
    this.message = this.value ? "Key saved." : "Key removed.";
  }
}

export const claudeKey = new ClaudeKey();
