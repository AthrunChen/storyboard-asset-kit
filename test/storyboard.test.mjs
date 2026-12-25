import test from "node:test";
import assert from "node:assert/strict";
import {
  buildImagePayloads,
  buildOfflineScriptStoryboard,
  computeTimeline,
  createStoryboardTemplate,
  exportPrompts,
  generateTimelineHtml,
  validateStoryboard,
} from "../src/lib.mjs";

test("createStoryboardTemplate builds valid launch, short-drama, and explainer templates", () => {
  for (const tpl of ["launch", "short-drama", "explainer"]) {
    const sb = createStoryboardTemplate({ template: tpl, aspect: "16:9" });
    const res = validateStoryboard(sb);
    assert.equal(res.ok, true, `${tpl} template should validate cleanly: ${res.errors.join(", ")}`);
    assert.ok(res.totalDurationSec > 0);
  }
});

test("buildOfflineScriptStoryboard produces valid 9:16 vertical storyboard", () => {
  const sb = buildOfflineScriptStoryboard("AI Video Renderer", { aspect: "9:16", scenes: 5 });
  assert.equal(sb.width, 1080);
  assert.equal(sb.height, 1920);
  assert.equal(sb.scenes.length, 5);
  assert.equal(validateStoryboard(sb).ok, true);
});

test("validateStoryboard catches duplicate IDs, bad aspect ratio, and short prompts", () => {
  const bad = {
    title: "Broken",
    aspectRatio: "4:3",
    scenes: [
      { id: "s1", durationSec: 3, visualPrompt: "short" },
      { id: "s1", durationSec: -1, visualPrompt: "A sufficiently long cinematic prompt." },
    ],
  };
  const res = validateStoryboard(bad);
  assert.equal(res.ok, false);
  assert.ok(res.errors.length >= 4);
});

test("computeTimeline produces contiguous non-overlapping scene timestamps", () => {
  const sb = createStoryboardTemplate({ template: "launch" });
  const tl = computeTimeline(sb);
  assert.equal(tl[0].startSec, 0);
  for (let i = 1; i < tl.length; i++) {
    assert.equal(tl[i].startSec, tl[i - 1].endSec);
  }
});

test("exportPrompts supports markdown, hyperframes, toonflow, and openmotion targets", () => {
  const sb = createStoryboardTemplate({ template: "short-drama", aspect: "9:16" });
  assert.match(exportPrompts(sb, "markdown"), /\| # \| Time \| Scene \|/);

  const hf = JSON.parse(exportPrompts(sb, "hyperframes"));
  assert.equal(hf.framework, "hyperframes-compatible-timeline");
  assert.equal(hf.clips.length, sb.scenes.length);

  const tf = JSON.parse(exportPrompts(sb, "toonflow"));
  assert.equal(tf.format, "toonflow-shot-list");
  assert.equal(tf.shots.length, sb.scenes.length);

  const om = JSON.parse(exportPrompts(sb, "openmotion"));
  assert.equal(om.format, "openmotion-scene-manifest");
  assert.equal(om.scenes.length, sb.scenes.length);
});

test("buildImagePayloads maps aspect ratios to OpenAI-compatible image sizes", () => {
  const sb = createStoryboardTemplate({ template: "explainer", aspect: "1:1" });
  const payloads = buildImagePayloads(sb, { model: "gpt-image-2.6-sunburst" });
  assert.equal(payloads.length, 3);
  assert.equal(payloads[0].request.size, "1024x1024");
  assert.equal(payloads[0].request.response_format, "b64_json");
});

test("generateTimelineHtml outputs valid HTML timeline referencing scene assets", () => {
  const sb = createStoryboardTemplate({ template: "launch", aspect: "16:9" });
  const html = generateTimelineHtml(sb);
  assert.match(html, /<!doctype html>/i);
  assert.match(html, /data-id="scene-01-hook"/);
  assert.match(html, /assets\/scene-01-hook\.png/);
});
