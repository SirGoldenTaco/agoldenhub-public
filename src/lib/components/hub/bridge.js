// This device's side of the page: the Android app (window.HUBA) or the Windows / Linux app (window.HUBW).

let nextCallId = 0;
const waiting = {};

/** window.hubDone: the Android app's answer to call number `id` */
export function onCallDone(id, ok, text) {
  const call = waiting[id];
  if (!call) return;
  delete waiting[id];
  let answer = {};
  try {
    answer = JSON.parse(text || "{}");
  } catch (e) {}
  ok
    ? call.resolve(answer)
    : call.reject(new Error(answer.error || "Something went wrong."));
}

export function call(name, args) {
  if (window.HUBW)
    return window.HUBW.call(name, args || {}).then((answer) => {
      if (answer && answer.error) throw new Error(answer.error);
      return answer || {};
    });
  if (window.HUBA)
    return new Promise((resolve, reject) => {
      const id = ++nextCallId;
      waiting[id] = { resolve, reject };
      window.HUBA.call(name, JSON.stringify(args || {}), id);
    });
  return Promise.reject(new Error("Open this inside the aGoldenHub app."));
}
