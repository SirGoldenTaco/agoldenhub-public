/* Claude for this app, with your own Claude API key (console.anthropic.com). The key stays on this device and is
 * sent only to api.anthropic.com.
 *   AGC.ready()             is there a key?
 *   AGC.ask(app, request)   one Messages API request -> the answer (JSON); throws with a readable message
 *   AGC.text(answer) / AGC.tool(answer)   the answer's text / its tool input
 *   AGC.md(markdown)        the answer's light Markdown as safe HTML
 * The key is held by key.svelte.js; its field (Settings → Claude) is ClaudeKeyField.svelte. */
import { claudeKey } from "./key.svelte.js";

const ready = () => !!claudeKey.value;

async function ask(app, request) {
  if (!claudeKey.value)
    throw new Error("Add your Claude API key first (Settings → Claude).");
  let response;
  try {
    response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      body: JSON.stringify(request),
      headers: {
        "content-type": "application/json",
        "x-api-key": claudeKey.value,
        "anthropic-version": "2023-06-01",
        "anthropic-dangerous-direct-browser-access": "true",
      },
    });
  } catch {
    throw new Error("Couldn't reach Claude. Check the internet connection.");
  }
  const answer = await response.json().catch(() => null);
  if (response.status === 401)
    throw new Error(
      "That Claude API key isn't accepted. Check it in Settings → Claude.",
    );
  if (response.status === 429 || response.status === 529)
    throw new Error("Claude is busy right now. Try again in a minute.");
  if (!response.ok)
    throw new Error(
      answer?.error?.message ||
        answer?.error ||
        "Claude couldn't answer (" + response.status + ").",
    );
  return answer;
}

const text = (answer) =>
  (answer?.content || [])
    .filter((block) => block.type === "text")
    .map((block) => block.text)
    .join("")
    .trim();

const tool = (answer) => {
  const toolUse = (answer?.content || []).find(
    (block) => block.type === "tool_use",
  );
  if (!toolUse) throw new Error("Claude's answer couldn't be read.");
  return toolUse.input || {};
};

const escapeHtml = (raw) =>
  String(raw).replace(/[&<>"]/g, (char) => "&#" + char.charCodeAt(0) + ";");

/** Light Markdown (bold, bullets, headings) to safe HTML, for showing Claude's text. */
function md(markdown) {
  let html = "";
  let inList = false;
  for (const line of String(markdown).split("\n")) {
    const inline = escapeHtml(line).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
    if (/^\s*[-*•] /.test(line)) {
      if (!inList) {
        html += "<ul>";
        inList = true;
      }
      html += "<li>" + inline.replace(/^\s*[-*•] /, "") + "</li>";
      continue;
    }
    if (inList) {
      html += "</ul>";
      inList = false;
    }
    if (/^#{1,4} /.test(line))
      html += "<h4>" + inline.replace(/^#+ /, "") + "</h4>";
    else if (line.trim()) html += "<p>" + inline + "</p>";
  }
  return html + (inList ? "</ul>" : "");
}

export const AGC = { ready, ask, text, tool, md };
