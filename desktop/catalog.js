// The public aGolden apps. The Android app has the same list in Hub.java: keep them in step.
//   win: the release file for Windows, and the folder it lives in under %LOCALAPPDATA%\Programs
exports.APPS = [
  { key: "hub", name: "aGoldenHub", icon: "🏠", desc: "This app: all your aGolden apps, their versions and updates", repo: "agoldenhub-public", win: { exe: "aGoldenHub.exe", folder: "aGoldenHub", data: "aGoldenHub" }, android: true },
  { key: "flipfuse", name: "aGoldenTimer", icon: "🪙", desc: "Timers, alarms, a random timer, coin flips and dice", repo: "agoldentimer-public", win: { exe: "aGoldenTimer.exe", folder: "aGoldenTimer", data: "aGoldenTimer.exe" }, android: true },
  { key: "agoldenspecs", name: "aGoldenSpecs", icon: "🧾", desc: "Spec report of this device (general, detailed, highly detailed), saved as a picture and a text file", repo: "agoldenspecs-public", win: { exe: "aGoldenSpecs.exe", folder: "aGoldenSpecs", data: "aGoldenSpecs" }, android: true },
  { key: "agoldennoise", name: "aGoldenNoise", icon: "🌊", desc: "Makes long brown, pink or white noise files that loop seamlessly (for a USB key)", repo: "agoldennoise-public", win: { exe: "aGoldenNoise.exe", folder: "aGoldenNoise", data: "aGoldenNoise" }, android: true },
  { key: "agoldenmeme", name: "aGoldenMeme", icon: "😂", desc: "Makes memes from popular templates or your own pictures: text, pictures, drawing", repo: "agoldenmeme-public", win: { exe: "aGoldenMeme.exe", folder: "aGoldenMeme", data: "aGoldenMeme" }, android: true },
  { key: "agoldendiagnose", name: "aGoldenDiagnose", icon: "🩺", desc: "Watches your games and gathers everything about a crash into one report: Windows events, logs, dumps, and what to try (Windows)", repo: "agoldendiagnose-app", win: { exe: "aGoldenDiagnose.exe", folder: "aGoldenDiagnose", data: "aGoldenDiagnose" }, android: false },
];
exports.EXTRAS = [];
