export const DEFAULT_BASE_URL = "https://api.ainestracloud.com/v1";

export const ASPECT_DIMENSIONS = {
  "16:9": { width: 1920, height: 1080, imageSize: "1792x1024" },
  "9:16": { width: 1080, height: 1920, imageSize: "1024x1792" },
  "1:1": { width: 1080, height: 1080, imageSize: "1024x1024" },
};

const TEMPLATE_SCENES = {
  launch: [
    {
      id: "scene-01-hook",
      title: "Opening Hook",
      durationSec: 4,
      narration: "Ship faster with one unified multimodal API.",
      visualPrompt: "Minimal dark studio hero frame with crisp volumetric cyan light beam, modern developer workstation silhouette, high contrast editorial cinematography",
      motionCue: "Slow push-in 1.0x to 1.08x with kinetic headline reveal",
      audioMood: "Clean pulsing synth intro",
    },
    {
      id: "scene-02-problem",
      title: "Fragmented Stack",
      durationSec: 5,
      narration: "Stop juggling five SDKs, keys, and billing dashboards.",
      visualPrompt: "Isometric minimalist diagram of tangled glowing API cables collapsing into a single clean prism beam, crisp vector-inspired 3D lighting",
      motionCue: "Left-to-right sweep transitioning cards into one central beam",
      audioMood: "Subtle percussive build",
    },
    {
      id: "scene-03-demo",
      title: "Live Workflow",
      durationSec: 6,
      narration: "Route text, image, video, and music through one key.",
      visualPrompt: "Sleek split-screen creative workstation showing live code terminal alongside cinematic frame previews, sharp UI lighting, ultra-clean composition",
      motionCue: "Smooth card parallax + animated latency counter",
      audioMood: "Confident modern electronic groove",
    },
    {
      id: "scene-04-cta",
      title: "Call To Action",
      durationSec: 4,
      narration: "Start building in under sixty seconds.",
      visualPrompt: "Clean geometric dark-slate end card with soft luminous gradient halo and crisp centered focal space for brand typography",
      motionCue: "Hold steady with gentle ambient shimmer and CTA fade-in",
      audioMood: "Clean resonant resolve",
    },
  ],
  "short-drama": [
    {
      id: "scene-01-establishing",
      title: "Rainy Neon Street",
      durationSec: 4,
      narration: "At midnight, the last train already left.",
      visualPrompt: "Cinematic 9:16 anime-inspired neo-Tokyo rain street at night, glowing reflections on wet asphalt, lone traveler holding a glowing tablet, dramatic rim light",
      motionCue: "Vertical tilt down from neon skyline to street puddle reflection",
      audioMood: "Ambient rain with lone piano motif",
    },
    {
      id: "scene-02-closeup",
      title: "Character Reaction",
      durationSec: 4,
      narration: "Then a single message lit up the screen.",
      visualPrompt: "Tight cinematic close-up of a young engineer eyes reflecting warm amber screen glow in rain, shallow depth of field, high-detail anime film frame",
      motionCue: "Micro handheld push-in with subtle light flicker",
      audioMood: "Low tension strings swell",
    },
    {
      id: "scene-03-climax",
      title: "Turning Point",
      durationSec: 5,
      narration: "The prototype compiled on the very first run.",
      visualPrompt: "Dynamic wide angle inside a warm cozy studio as holographic storyboard frames float above a desk, golden hour contrast against blue night window",
      motionCue: "Orbit pan right with crisp light flare transition",
      audioMood: "Uplifting orchestral synth hit",
    },
  ],
  explainer: [
    {
      id: "scene-01-title",
      title: "Concept Overview",
      durationSec: 4,
      narration: "How prompt caching cuts coding agent costs dramatically.",
      visualPrompt: "Editorial motion-graphics chalkboard on deep navy background with clean geometric cache blocks glowing emerald and amber",
      motionCue: "Title slide up + subtle grid drift",
      audioMood: "Crisp lo-fi tech beat",
    },
    {
      id: "scene-02-mechanism",
      title: "Prefix Reuse",
      durationSec: 6,
      narration: "Shared system prompts and repo context stay warm across turns.",
      visualPrompt: "Clean flat-3D architectural diagram showing repeated context blocks bypassing recomputation through a glowing green fast-lane cache",
      motionCue: "Animated token flow arrows left to right",
      audioMood: "Steady rhythmic pulse",
    },
    {
      id: "scene-03-takeaway",
      title: "Summary",
      durationSec: 4,
      narration: "Keep your prefix stable to unlock faster first tokens and lower cost.",
      visualPrompt: "Minimal clean metric card layout with bold upward efficiency arrow and balanced whitespace, modern Swiss design aesthetic",
      motionCue: "Zoom settle + clean outro fade",
      audioMood: "Warm soft chime outro",
    },
  ],
};

export function createStoryboardTemplate(opts = {}) {
  const templateKey = TEMPLATE_SCENES[opts.template] ? opts.template : "launch";
  const aspect = ASPECT_DIMENSIONS[opts.aspect] ? opts.aspect : "16:9";
  const dims = ASPECT_DIMENSIONS[aspect];
  const title = String(opts.title || `AI Video Storyboard (${templateKey})`);
  const scenes = TEMPLATE_SCENES[templateKey].map((s, idx) => ({
    ...s,
    order: idx + 1,
    assetFile: `assets/${s.id}.png`,
  }));

  return {
    schemaVersion: "1.0",
    title,
    template: templateKey,
    aspectRatio: aspect,
    fps: 30,
    width: dims.width,
    height: dims.height,
    scenes,
  };
}

export function buildOfflineScriptStoryboard(topic, opts = {}) {
  const aspect = ASPECT_DIMENSIONS[opts.aspect] ? opts.aspect : "9:16";
  const dims = ASPECT_DIMENSIONS[aspect];
  const count = Math.min(8, Math.max(2, Number(opts.scenes || 4)));
  const cleanTopic = String(topic || "AI Developer Product").trim();
  const beats = [
    ["Hook", 4, `Why ${cleanTopic} changes the workflow immediately.`],
    ["Context", 5, `Before ${cleanTopic}, teams wasted hours wiring disconnected tools.`],
    ["Core Feature", 5, `Watch ${cleanTopic} unify scripting, assets, and rendering in one pass.`],
    ["Proof", 4, `Consistent framing, repeatable timelines, and predictable latency.`],
    ["Deep Dive", 5, `Customize every scene prompt, aspect ratio, and motion cue in plain JSON.`],
    ["Scale", 4, `Batch-generate assets across OpenAI-compatible multimodal endpoints.`],
    ["Ecosystem", 4, `Drop directly into HyperFrames, OpenMotion, or Toonflow timelines.`],
    ["Call To Action", 4, `Try ${cleanTopic} today and render your first video in minutes.`],
  ];

  const scenes = beats.slice(0, count).map(([label, dur, narration], idx) => {
    const id = `scene-${String(idx + 1).padStart(2, "0")}-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
    return {
      order: idx + 1,
      id,
      title: label,
      durationSec: dur,
      narration,
      visualPrompt: `Cinematic ${aspect} frame illustrating "${cleanTopic}" — ${label.toLowerCase()} beat, clean modern editorial lighting, sharp focal subject, no overlaid gibberish text`,
      motionCue: idx === 0 ? "Gentle zoom-in 1.0x -> 1.06x" : "Smooth horizontal pan with subtle parallax",
      audioMood: idx === count - 1 ? "Warm resolving synth chord" : "Clean modern ambient beat",
      assetFile: `assets/${id}.png`,
    };
  });

  return {
    schemaVersion: "1.0",
    title: cleanTopic,
    template: "generated",
    aspectRatio: aspect,
    fps: 30,
    width: dims.width,
    height: dims.height,
    scenes,
  };
}

export function validateStoryboard(sb) {
  const errors = [];
  if (!sb || typeof sb !== "object") {
    return { ok: false, errors: ["Storyboard must be a JSON object."], totalDurationSec: 0, sceneCount: 0 };
  }
  if (!sb.title || typeof sb.title !== "string") errors.push("Missing string field: title.");
  if (!ASPECT_DIMENSIONS[sb.aspectRatio]) {
    errors.push(`Invalid aspectRatio "${sb.aspectRatio}". Allowed: ${Object.keys(ASPECT_DIMENSIONS).join(", ")}.`);
  }
  if (!Array.isArray(sb.scenes) || sb.scenes.length === 0) {
    errors.push("Storyboard must contain a non-empty scenes array.");
    return { ok: false, errors, totalDurationSec: 0, sceneCount: 0 };
  }

  const seenIds = new Set();
  let cursor = 0;
  for (let i = 0; i < sb.scenes.length; i++) {
    const s = sb.scenes[i];
    const tag = `scenes[${i}]`;
    if (!s || typeof s !== "object") {
      errors.push(`${tag} must be an object.`);
      continue;
    }
    if (!s.id || typeof s.id !== "string") {
      errors.push(`${tag}.id is required.`);
    } else if (seenIds.has(s.id)) {
      errors.push(`Duplicate scene id "${s.id}".`);
    } else {
      seenIds.add(s.id);
    }
    if (typeof s.durationSec !== "number" || !Number.isFinite(s.durationSec) || s.durationSec <= 0) {
      errors.push(`${tag}.durationSec must be a positive number.`);
    } else {
      cursor += s.durationSec;
    }
    if (!s.visualPrompt || typeof s.visualPrompt !== "string" || s.visualPrompt.trim().length < 12) {
      errors.push(`${tag}.visualPrompt must be a descriptive string (>=12 chars).`);
    }
  }

  return {
    ok: errors.length === 0,
    errors,
    totalDurationSec: Math.round(cursor * 100) / 100,
    sceneCount: sb.scenes.length,
  };
}

export function computeTimeline(sb) {
  let start = 0;
  return (sb.scenes || []).map((s, idx) => {
    const dur = Number(s.durationSec || 0);
    const entry = {
      order: idx + 1,
      id: s.id,
      title: s.title || s.id,
      startSec: Math.round(start * 100) / 100,
      endSec: Math.round((start + dur) * 100) / 100,
      durationSec: dur,
      narration: s.narration || "",
      visualPrompt: s.visualPrompt || "",
      motionCue: s.motionCue || "",
      audioMood: s.audioMood || "",
      assetFile: s.assetFile || `assets/${s.id}.png`,
    };
    start += dur;
    return entry;
  });
}

export function exportPrompts(sb, target = "markdown") {
  const timeline = computeTimeline(sb);
  const t = String(target || "markdown").toLowerCase();

  if (t === "hyperframes") {
    return JSON.stringify(
      {
        framework: "hyperframes-compatible-timeline",
        title: sb.title,
        composition: { width: sb.width, height: sb.height, fps: sb.fps || 30 },
        clips: timeline.map((c) => ({
          id: c.id,
          startSec: c.startSec,
          durationSec: c.durationSec,
          asset: c.assetFile,
          caption: c.narration,
          animationHint: c.motionCue,
          imagePrompt: c.visualPrompt,
        })),
      },
      null,
      2
    );
  }

  if (t === "toonflow") {
    return JSON.stringify(
      {
        format: "toonflow-shot-list",
        projectTitle: sb.title,
        aspectRatio: sb.aspectRatio,
        shots: timeline.map((c) => ({
          shotNumber: c.order,
          shotId: c.id,
          durationSec: c.durationSec,
          dialogueOrVO: c.narration,
          imagePrompt: c.visualPrompt,
          cameraMotion: c.motionCue,
          bgmHint: c.audioMood,
        })),
      },
      null,
      2
    );
  }

  if (t === "openmotion") {
    return JSON.stringify(
      {
        format: "openmotion-scene-manifest",
        title: sb.title,
        canvas: { width: sb.width, height: sb.height, aspectRatio: sb.aspectRatio },
        scenes: timeline.map((c) => ({
          id: c.id,
          inSec: c.startSec,
          outSec: c.endSec,
          layerAsset: c.assetFile,
          motionDirective: c.motionCue,
          prompt: c.visualPrompt,
        })),
      },
      null,
      2
    );
  }

  const lines = [
    `# Storyboard Prompt Sheet: ${sb.title}`,
    `- Aspect Ratio: \`${sb.aspectRatio}\` (${sb.width}x${sb.height} @ ${sb.fps || 30}fps)`,
    `- Scenes: ${timeline.length} | Total Duration: ${timeline.at(-1)?.endSec ?? 0}s`,
    "",
    "| # | Time | Scene | Visual Prompt | Motion Cue | Narration |",
    "| ---: | --- | --- | --- | --- | --- |",
  ];
  for (const c of timeline) {
    lines.push(
      `| ${c.order} | ${c.startSec}s–${c.endSec}s | \`${c.id}\` | ${c.visualPrompt.replace(/\|/g, "\\|")} | ${c.motionCue.replace(/\|/g, "\\|")} | ${c.narration.replace(/\|/g, "\\|")} |`
    );
  }
  return lines.join("\n");
}

export function buildImagePayloads(sb, opts = {}) {
  const dims = ASPECT_DIMENSIONS[sb.aspectRatio] || ASPECT_DIMENSIONS["16:9"];
  const model = String(opts.model || "gpt-image-2.6-sunburst");
  return computeTimeline(sb).map((c) => ({
    sceneId: c.id,
    assetFile: c.assetFile,
    request: {
      model,
      prompt: c.visualPrompt,
      size: dims.imageSize,
      response_format: "b64_json",
    },
  }));
}

export function generateTimelineHtml(sb) {
  const timeline = computeTimeline(sb);
  const safeTitle = String(sb.title || "Storyboard").replace(/[<>&"]/g, "");
  const items = timeline
    .map(
      (c) => `      <section class="scene" data-id="${c.id}" data-start="${c.startSec}" data-duration="${c.durationSec}">
        <img src="./${c.assetFile}" alt="${c.title}" />
        <div class="caption"><h2>${c.title}</h2><p>${c.narration}</p></div>
      </section>`
    )
    .join("\n");

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${safeTitle}</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { background: #090d16; color: #f8fafc; font-family: system-ui, sans-serif; }
    main { width: ${sb.width}px; height: ${sb.height}px; position: relative; overflow: hidden; }
    .scene { position: absolute; inset: 0; display: grid; place-items: end start; padding: 64px; }
    .scene img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0.9; }
    .caption { position: relative; z-index: 2; max-width: 72%; background: rgba(9, 13, 22, 0.72); padding: 24px 32px; border-radius: 16px; }
    .caption h2 { font-size: 42px; margin-bottom: 10px; }
    .caption p { font-size: 26px; line-height: 1.4; color: #cbd5e1; }
  </style>
</head>
<body>
  <main data-fps="${sb.fps || 30}" data-aspect="${sb.aspectRatio}">
${items}
  </main>
</body>
</html>
`;
}
