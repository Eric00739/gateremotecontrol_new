import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import sharp from 'sharp';

const KEBAB_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const KIND_DEFAULTS = {
  diagram: {
    tool: 'Owner-supplied technical diagram; sharp WebP conversion',
    usage: 'Technical or conceptual diagram for explanation; not a guaranteed specification for every model.',
  },
  illustration: {
    tool: 'Owner-supplied illustration; sharp WebP conversion',
    usage: 'Illustrative visual for explanation; not a specific SKU photo or compatibility guarantee.',
  },
  photo: {
    tool: 'Owner-supplied photograph; sharp WebP conversion (EXIF auto-oriented)',
    usage: 'Photographic reference supplied by the site owner; caption reflects only visible facts.',
  },
  screenshot: {
    tool: 'Owner-supplied screenshot/capture; sharp WebP conversion',
    usage: 'Reference capture for walkthrough/documentation purposes.',
  },
};

function parseArgs(argv) {
  const args = { stdin: false, kind: 'illustration', widths: '1280,640,320', quality: '88,86,84' };
  for (let i = 2; i < argv.length; i += 1) {
    const key = argv[i];
    if (key === '--stdin') {
      args.stdin = true;
    } else if (key.startsWith('--') && i + 1 < argv.length) {
      args[key.slice(2)] = argv[i + 1];
      i += 1;
    }
  }
  return args;
}

function sha256(buf) {
  return crypto.createHash('sha256').update(buf).digest('hex');
}

async function readStdin() {
  const chunks = [];
  for await (const chunk of process.stdin) {
    chunks.push(chunk);
  }
  return Buffer.concat(chunks).toString('utf8');
}

function parseWidths(widthsStr, qualityStr) {
  const widths = widthsStr.split(',').map((n) => Number.parseInt(n.trim(), 10)).filter((n) => Number.isFinite(n) && n > 0);
  const qualities = qualityStr.split(',').map((n) => Number.parseInt(n.trim(), 10)).filter((n) => Number.isFinite(n) && n > 0 && n <= 100);
  if (widths.length === 0) throw new Error(`Invalid --widths "${widthsStr}"`);
  widths.sort((a, b) => b - a);
  return widths.map((w, idx) => ({
    width: w,
    suffix: idx === 0 ? '' : `-${w}`,
    quality: qualities[idx] ?? qualities[qualities.length - 1] ?? 86,
  }));
}

async function main() {
  const args = parseArgs(process.argv);
  const { slug, manifest: manifestPath, stdin, kind, usage: customUsage, tool: customTool } = args;

  if (!slug || (!manifestPath && !stdin)) {
    console.error(
      'Usage: node prepare-blog-images.mjs --slug <kebab-slug> (--manifest <items.json> | --stdin) [--kind diagram|illustration|photo|screenshot] [--widths 1280,640,320] [--quality 88,86,84]',
    );
    process.exit(1);
  }
  if (!KEBAB_RE.test(slug)) {
    console.error(`Invalid --slug "${slug}": must be lowercase kebab-case.`);
    process.exit(1);
  }

  const preset = KIND_DEFAULTS[kind] ?? KIND_DEFAULTS.illustration;
  const sizes = parseWidths(args.widths, args.quality);

  const rawJson = stdin ? await readStdin() : await fs.readFile(manifestPath, 'utf8');
  const items = JSON.parse(rawJson);
  if (!Array.isArray(items) || items.length === 0) {
    console.error('Input JSON must be a non-empty array of { id, src, intent?, kind? }.');
    process.exit(1);
  }

  const seenIds = new Set();
  for (const item of items) {
    if (!item?.id || !KEBAB_RE.test(item.id)) {
      console.error(`Invalid image id "${item?.id}": must be lowercase kebab-case.`);
      process.exit(1);
    }
    if (seenIds.has(item.id)) {
      console.error(`Duplicate image id "${item.id}".`);
      process.exit(1);
    }
    seenIds.add(item.id);
    if (!item.src) {
      console.error(`Missing src path for image "${item.id}".`);
      process.exit(1);
    }
    if (item.crop !== undefined) {
      const { left, top, width, height } = item.crop ?? {};
      const valid =
        Number.isInteger(left) && left >= 0 &&
        Number.isInteger(top) && top >= 0 &&
        Number.isInteger(width) && width > 0 &&
        Number.isInteger(height) && height > 0;
      if (!valid) {
        console.error(`Invalid crop for image "${item.id}": expected { left, top, width, height } integers.`);
        process.exit(1);
      }
    }
  }

  const outDir = path.join(process.cwd(), 'public', 'images', 'blog', slug);
  await fs.mkdir(outDir, { recursive: true });

  const today = new Date().toISOString().slice(0, 10);
  const manifest = {
    slug,
    createdAt: today,
    kind,
    tool: customTool || preset.tool,
    usage: customUsage || preset.usage,
    processing: `EXIF auto-oriented; aspect ratio preserved without cropping; responsive WebP (${sizes.map((s) => `${s.width}px`).join('/')}).`,
    assets: [],
  };

  const snippets = [];

  for (const item of items) {
    const raw = await fs.readFile(item.src);
    // .rotate() honors EXIF orientation; apply optional crop once before resizing tiers
    const oriented = sharp(raw).rotate();
    const baseBuf = item.crop ? await oriented.extract(item.crop).toBuffer() : await oriented.toBuffer();
    const files = [];

    for (const s of sizes) {
      const fileName = `${item.id}${s.suffix}.webp`;
      const outPath = path.join(outDir, fileName);
      const buf = await sharp(baseBuf)
        .resize({ width: s.width, withoutEnlargement: true })
        .webp({ quality: s.quality })
        .toBuffer();

      await fs.writeFile(outPath, buf);
      const meta = await sharp(buf).metadata();
      files.push({
        file: fileName,
        width: meta.width,
        height: meta.height,
        bytes: buf.length,
        sha256: sha256(buf),
      });
    }

    manifest.assets.push({
      id: item.id,
      kind: item.kind || kind,
      sourceFile: path.basename(item.src),
      sourceSha256: sha256(raw),
      ...(item.crop ? { crop: item.crop } : {}),
      designIntent: item.intent || '',
      files,
    });

    const base = `/images/blog/${slug}`;
    const full = files[0];
    const thumb = files[files.length - 1];
    // Deduplicate identical widths (e.g. if source image is narrower than two target tiers)
    const uniqueByWidth = [];
    const seenWidths = new Set();
    for (const f of [...files].reverse()) {
      if (!seenWidths.has(f.width)) {
        seenWidths.add(f.width);
        uniqueByWidth.push(`${base}/${f.file} ${f.width}w`);
      }
    }

    snippets.push({
      id: item.id,
      kind: item.kind || kind,
      src: `${base}/${full.file}`,
      thumbnail: `${base}/${thumb.file}`,
      srcSet: uniqueByWidth.join(', '),
      dimensions: `${full.width}x${full.height}`,
    });
  }

  await fs.writeFile(path.join(outDir, 'visuals.json'), `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');
  console.log(`Generated ${manifest.assets.length * sizes.length} WebP files + visuals.json in ${outDir}\n`);
  console.log('Ready-to-paste image metadata:');
  console.log(JSON.stringify(snippets, null, 2));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
