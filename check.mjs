import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const manifest = JSON.parse(readFileSync(new URL("server.json", import.meta.url)));
const endpoint = manifest.remotes[0].url;
assert.equal(endpoint, "https://oyeph.com/mcp");
let id = 0;
let protocolVersion = "2025-06-18";

async function send(method, params = {}, notification = false) {
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json, text/event-stream",
      "MCP-Protocol-Version": protocolVersion },
    redirect: "error",
    body: JSON.stringify({jsonrpc:"2.0", ...(!notification && {id: ++id}), method, params}),
    signal: AbortSignal.timeout(20000),
  });
  assert(response.ok, method + " returned HTTP " + response.status);
  if (notification) return;
  const message = await response.json();
  assert.equal(message.id, id);
  assert(!message.error && message.result && !message.result.isError, method);
  return message.result;
}
const hello = await send("initialize",{protocolVersion, capabilities:{}, clientInfo:{name:"oyeph-check",version:"1.0.0"}});
protocolVersion = hello.protocolVersion;
assert.equal(hello.serverInfo.name, "oyeph");
await send("notifications/initialized",{},true);
const {tools} = await send("tools/list");
assert.deepEqual(tools.map(t=>t.name).sort(),["fetch","get_article","get_ph","search","search_ph"]);
assert(tools.every(t=>t.annotations?.readOnlyHint && !t.annotations.destructiveHint));
const hit = await send("tools/call",{name:"search", arguments:{query:"balcony",language:"en"}});
assert(hit.structuredContent.results.some(row=>row.id==="guide:guia-31"));
console.log(hello.serverInfo.title, hello.serverInfo.version, tools.length, "read-only tools, search OK");
