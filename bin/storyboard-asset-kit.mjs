#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import {
  DEFAULT_BASE_URL,
  buildImagePayloads,
  buildOfflineScriptStoryboard,
  createStoryboardTemplate,
  exportPrompts,
  generateTimelineHtml,
  validateStoryboard,
} from "../src/lib.mjs";

function parseArgs(argv) {
  const positional = [];
  const flags = {};
  for (let i = 0; i < argv.length; i++) {
    const tok = argv[i];
    if (tok.startsWith("--")) {
      const [k, inlineVal] = tok.slice(2).split("=", 2);
      if (inlineVal !== undefined) {
        flags[k] = inlineVal;
      } else if (i + 1 < argv.length && !argv[i + 1].startsWith("--")) {
        flags[k] = argv[++i];
      } else {
        flags[k] = true;
      }
    } else {
      positional.push(tok);
    }
  }
  return { command: positional[0] || "help", positional, flags };
}

function printHelp() {
  console.log(`storyboard-asset-kit v1.0.0 — AI Video Storyboard, HTML Timeline & Multimodal Asset CLI

Usage:
  storyboard-asset-kit init <dir> [--template launch|short-drama|explainer] [--aspect 16:9|9:16|1:1] [--title "<name>"]
  storyboard-asset-kit validate <storyboard.json>
  storyboard-asset-kit export-prompts <storyboard.json> [--target markdown|hyperframes|toonflow|openmotion]
  storyboard-asset-kit generate-script --topic "<brief>" [--scenes 4] [--aspect 9:16] [--out storyboard.json] [--offline-demo]
  storyboard-asset-kit render-assets <storyboard.json> [--model gpt-image-2.6-sunburst] [--base-url <url>] [--api-key <key>] [--dry-run]

Examples:
  npx -y github:AthrunChen/storyboard-asset-kit init ./demo-video --template launch --aspect 16:9
  npx -y github:AthrunChen/storyboard-asset-kit validate ./demo-video/storyboard.json
  npx -y github:AthrunChen/storyboard-asset-kit export-prompts ./demo-video/storyboard.json --target hyperframes
  npx -y github:AthrunChen/storyboard-asset-kit render-assets ./demo-video/storyboard.json --dry-run

Docs: https://docs.ainestracloud.com/?utm_source=github&utm_medium=oss&utm_campaign=storyboard-asset-kit`);
}

function loadStoryboard(filePath) {
  return JSON.parse(fs.readFileSync(path.resolve(filePath), "utf8"));
}

async function main() {
  const { command, positional, flags } = parseArgs(process.argv.slice(2));
  if (command === "help" || flags.help || flags.h) {
    printHelp();
    return;
  }

  if (command === "init") {
    const dir = path.resolve(positional[1] || "./storyboard-project");
    const sb = createStoryboardTemplate({
      template: flags.template || "launch",
      aspect: flags.aspect || "16:9",
      title: flags.title,
    });
    fs.mkdirSync(path.join(dir, "assets"), { recursive: true });
    fs.writeFileSync(path.join(dir, "storyboard.json"), JSON.stringify(sb, null, 2) + "\n", "utf8");
    fs.writeFileSync(path.join(dir, "index.html"), generateTimelineHtml(sb), "utf8");
    fs.writeFileSync(
      path.join(dir, "assets", "manifest.json"),
      JSON.stringify({ generatedAt: null, assets: sb.scenes.map((s) => ({ sceneId: s.id, file: s.assetFile, status: "pending" })) }, null, 2) + "\n",
      "utf8"
    );
    console.log(`Initialized storyboard project at ${dir} (${sb.scenes.length} scenes, ${sb.aspectRatio})`);
    return;
  }

  if (command === "validate") {
    const file = positional[1];
    if (!file) {
      console.error("Error: specify path to storyboard.json");
      process.exitCode = 1;
      return;
    }
    const res = validateStoryboard(loadStoryboard(file));
    if (!res.ok) {
      console.error("INVALID storyboard:");
      for (const e of res.errors) console.error(`  - ${e}`);
      process.exitCode = 1;
      return;
    }
    console.log(`VALID storyboard: ${res.sceneCount} scenes, ${res.totalDurationSec}s total duration.`);
    return;
  }

  if (command === "export-prompts") {
    const file = positional[1];
    if (!file) {
      console.error("Error: specify path to storyboard.json");
      process.exitCode = 1;
      return;
    }
    const sb = loadStoryboard(file);
    const check = validateStoryboard(sb);
    if (!check.ok) {
      console.error("Cannot export invalid storyboard:", check.errors.join("; "));
      process.exitCode = 1;
      return;
    }
    console.log(exportPrompts(sb, flags.target || "markdown"));
    return;
  }

  if (command === "generate-script") {
    const topic = String(flags.topic || positional[1] || "").trim();
    if (!topic) {
      console.error("Error: pass --topic \"<brief>\"");
      process.exitCode = 1;
      return;
    }
    let sb;
    if (flags["offline-demo"]) {
      sb = buildOfflineScriptStoryboard(topic, { aspect: flags.aspect || "9:16", scenes: flags.scenes || 4 });
    } else {
      const apiKey = String(flags["api-key"] || process.env.AINESTRA_API_KEY || process.env.OPENAI_API_KEY || "");
      const baseUrl = String(flags["base-url"] || process.env.AINESTRA_BASE_URL || process.env.OPENAI_BASE_URL || DEFAULT_BASE_URL).replace(/\/$/, "");
      if (!apiKey) {
        console.error("Error: set AINESTRA_API_KEY (get key: https://ainestracloud.com/?utm_source=github&utm_medium=oss&utm_campaign=storyboard-asset-kit) or OPENAI_API_KEY, or pass --offline-demo.");
        process.exitCode = 1;
        return;
      }
      const model = String(flags.model || "deepseek-v4-pro");
      const res = await fetch(`${baseUrl}/chat/completions`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
        body: JSON.stringify({
          model,
          response_format: { type: "json_object" },
          messages: [
            {
              role: "system",
              content:
                "Return ONLY valid JSON matching schema {schemaVersion:'1.0', title, template:'generated', aspectRatio, fps:30, width, height, scenes:[{order,id,title,durationSec,narration,visualPrompt,motionCue,audioMood,assetFile}]}.",
            },
            {
              role: "user",
              content: `Create a ${flags.scenes || 4}-scene ${flags.aspect || "9:16"} video storyboard about: ${topic}`,
            },
          ],
        }),
      });
      if (!res.ok) {
        throw new Error(`API error (${res.status}): ${(await res.text()).slice(0, 160)}`);
      }
      const data = await res.json();
      sb = JSON.parse(data.choices?.[0]?.message?.content || "{}");
    }
    const out = flags.out ? path.resolve(String(flags.out)) : null;
    const jsonText = JSON.stringify(sb, null, 2) + "\n";
    if (out) {
      fs.mkdirSync(path.dirname(out), { recursive: true });
      fs.writeFileSync(out, jsonText, "utf8");
      console.log(`Wrote generated storyboard to ${out}`);
    } else {
      process.stdout.write(jsonText);
    }
    return;
  }

  if (command === "render-assets") {
    const file = positional[1];
    if (!file) {
      console.error("Error: specify path to storyboard.json");
      process.exitCode = 1;
      return;
    }
    const sbPath = path.resolve(file);
    const sb = loadStoryboard(sbPath);
    const check = validateStoryboard(sb);
    if (!check.ok) {
      console.error("Invalid storyboard:", check.errors.join("; "));
      process.exitCode = 1;
      return;
    }
    const baseUrl = String(flags["base-url"] || process.env.AINESTRA_BASE_URL || process.env.OPENAI_BASE_URL || DEFAULT_BASE_URL).replace(/\/$/, "");
    const payloads = buildImagePayloads(sb, { model: flags.model || "gpt-image-2.6-sunburst" });
    if (flags["dry-run"]) {
      console.log(JSON.stringify({ endpoint: `${baseUrl}/images/generations`, count: payloads.length, payloads }, null, 2));
      return;
    }
    const apiKey = String(flags["api-key"] || process.env.AINESTRA_API_KEY || process.env.OPENAI_API_KEY || "");
    if (!apiKey) {
      console.error("Error: set AINESTRA_API_KEY (get key: https://ainestracloud.com/?utm_source=github&utm_medium=oss&utm_campaign=storyboard-asset-kit) or OPENAI_API_KEY, or pass --dry-run.");
      process.exitCode = 1;
      return;
    }
    const baseDir = path.dirname(sbPath);
    const results = [];
    for (const item of payloads) {
      const res = await fetch(`${baseUrl}/images/generations`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
        body: JSON.stringify(item.request),
      });
      if (!res.ok) {
        results.push({ sceneId: item.sceneId, status: "failed", httpStatus: res.status });
        continue;
      }
      const data = await res.json();
      const b64 = data?.data?.[0]?.b64_json;
      const targetFile = path.join(baseDir, item.assetFile);
      fs.mkdirSync(path.dirname(targetFile), { recursive: true });
      if (b64) {
        fs.writeFileSync(targetFile, Buffer.from(b64, "base64"));
        results.push({ sceneId: item.sceneId, file: item.assetFile, status: "rendered" });
      } else {
        results.push({ sceneId: item.sceneId, file: item.assetFile, status: "url_returned", url: data?.data?.[0]?.url || null });
      }
    }
    console.log(JSON.stringify({ renderedAt: new Date().toISOString(), results }, null, 2));
    return;
  }

  console.error(`Unknown command: ${command}`);
  printHelp();
  process.exitCode = 1;
}

main().catch((err) => {
  console.error(`Error: ${err.message}`);
  process.exitCode = 1;
});
