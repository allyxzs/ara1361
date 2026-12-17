import { createServer } from "node:http";
import { readFileSync, writeFileSync } from "node:fs";
import { PORTA, VERSAO, buildRoute, demoStops, demoText, graficoSvg, parseStops } from "./core.ts";
import { paginaHtml } from "./pagina.ts";

const args = process.argv.slice(2);
const cmd = args[0] ?? "demo";

function json(res: any, status: number, value: unknown) {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(value));
}

if (cmd === "--version" || cmd === "version") {
  console.log(`ara1361 ${VERSAO}`);
} else if (cmd === "demo") {
  process.stdout.write(demoText());
} else if (cmd === "grafico") {
  if (args[1]) writeFileSync(args[1], graficoSvg());
  else process.stdout.write(graficoSvg());
} else if (cmd === "route") {
  if (!args[1]) { console.error("usage: ara1361 route <file.json>"); process.exit(2); }
  try {
    const r = buildRoute(parseStops(readFileSync(args[1], "utf8")));
    console.log(`Route: ${r.chapters.length} stops · ${r.totalMinutes} min · ${r.totalKm} km · ${r.inSeasonCount} in season · ${r.pace}`);
    for (const c of r.chapters) console.log(`- ${c.narration}`);
  } catch (e: any) {
    console.error("error:", e.message);
    process.exit(1);
  }
} else if (cmd === "serve") {
  const server = createServer((req, res) => {
    const url = req.url ?? "/";
    if (req.method === "GET" && url === "/") {
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.end(paginaHtml);
    } else if (req.method === "GET" && url === "/api/health") {
      json(res, 200, { ok: true, agente: "ara1361", porta: PORTA });
    } else if (req.method === "GET" && url === "/api/demo") {
      json(res, 200, buildRoute(demoStops()));
    } else if (req.method === "POST" && url === "/api/route") {
      let body = "";
      req.on("data", (chunk) => { body += chunk; if (body.length > 1_000_000) req.destroy(); });
      req.on("end", () => {
        try { json(res, 200, buildRoute(parseStops(body))); }
        catch (e: any) { json(res, 400, { error: e.message }); }
      });
    } else {
      json(res, 404, { error: "not found" });
    }
  });
  server.listen(PORTA, "127.0.0.1", () =>
    console.log(`ARA 1361 Regional Culinary Guide at http://127.0.0.1:${PORTA}`));
} else {
  console.error(`unknown command: ${cmd}\nusage: ara1361 [demo|route <file.json>|grafico [path]|serve|--version] [--lang en|pt|es]`);
  process.exit(2);
}
