import fs from 'node:fs/promises';
import path from 'node:path';
import vm from 'node:vm';
import ts from 'typescript';

function parseArgs(argv) {
  const args = {};
  for (let i = 2; i < argv.length; i += 1) {
    const key = argv[i];
    if (key.startsWith('--') && i + 1 < argv.length) {
      args[key.slice(2)] = argv[i + 1];
      i += 1;
    }
  }
  return args;
}

async function loadTsModule(filePath, stubs = {}) {
  const source = await fs.readFile(filePath, 'utf8');
  const compiled = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  });
  const mod = { exports: {} };
  vm.runInNewContext(
    compiled.outputText,
    {
      module: mod,
      exports: mod.exports,
      require: (specifier) => {
        if (Object.hasOwn(stubs, specifier)) return stubs[specifier];
        throw new Error(`Unexpected import "${specifier}" in ${filePath}`);
      },
    },
    { timeout: 2000 },
  );
  return mod.exports;
}

async function getTranslatedSlugs(root) {
  const idxPath = path.join(root, 'src/data/blog-translations/index.ts');
  const src = await fs.readFile(idxPath, 'utf8');
  const match = src.match(/translatedBlogSlugs\s*=\s*\[([\s\S]*?)\]/);
  if (!match) return new Set();
  return new Set([...match[1].matchAll(/['"]([^'"]+)['"]/g)].map((m) => m[1]));
}

async function main() {
  const { slug } = parseArgs(process.argv);
  if (!slug) {
    console.error('Usage: node audit-blog-export.mjs --slug <slug>');
    process.exit(1);
  }

  const root = process.cwd();
  const problems = [];
  const warnings = [];

  const generatedVisuals = await loadTsModule(path.join(root, 'src/data/generated-visuals.ts'));
  const blogMod = await loadTsModule(path.join(root, 'src/data/blog.ts'), {
    './generated-visuals': generatedVisuals,
  });
  const contentMod = await loadTsModule(path.join(root, 'src/data/blog-content.ts'), {
    './generated-visuals': generatedVisuals,
    './blog': blogMod,
  });
  const translatedSlugs = await getTranslatedSlugs(root);
  const isTranslated = translatedSlugs.has(slug);

  const post = blogMod.blogPosts.find((item) => item.slug === slug);
  const blocks = contentMod.blogContentBySlug[slug];
  if (!post) problems.push(`Post "${slug}" not found in src/data/blog.ts`);
  if (!Array.isArray(blocks) || blocks.length === 0) {
    problems.push(`Content blocks for "${slug}" not found in src/data/blog-content.ts`);
  }

  const allSlugs = new Set(blogMod.blogPosts.map((item) => item.slug));
  if (post?.relatedSlugs) {
    for (const related of post.relatedSlugs) {
      if (!allSlugs.has(related)) problems.push(`Invalid relatedSlug: "${related}"`);
    }
  }

  const enHtmlPath = path.join(root, 'out/en/blog', `${slug}.html`);
  const itHtmlPath = path.join(root, 'out/it/blog', `${slug}.html`);
  const sitemapPath = path.join(root, 'out/sitemap.xml');

  const [enHtml, itHtml, sitemap] = await Promise.all([
    fs.readFile(enHtmlPath, 'utf8'),
    fs.readFile(itHtmlPath, 'utf8'),
    fs.readFile(sitemapPath, 'utf8'),
  ]);

  const title = enHtml.match(/<title>([^<]+)<\/title>/)?.[1] ?? '';
  const desc = enHtml.match(/<meta name="description" content="([^"]+)"/)?.[1] ?? '';
  const enCanonical = enHtml.match(/<link rel="canonical" href="([^"]+)"/)?.[1] ?? '';
  const itCanonical = itHtml.match(/<link rel="canonical" href="([^"]+)"/)?.[1] ?? '';
  const enRobots = enHtml.match(/<meta name="robots" content="([^"]+)"/)?.[1] ?? '';
  const itRobots = itHtml.match(/<meta name="robots" content="([^"]+)"/)?.[1] ?? '';

  if (title.length > 70) warnings.push(`Title length is ${title.length} chars (prefer <= 67): "${title}"`);
  if (desc.length > 160) problems.push(`Description length is ${desc.length} chars (must be <= 160)`);
  if (desc.length < 70) warnings.push(`Description is quite short (${desc.length} chars)`);

  const expectedEnCanonical = `https://www.gateremotesource.com/en/blog/${slug}`;
  const expectedItCanonical = `https://www.gateremotesource.com/it/blog/${slug}`;
  if (enCanonical !== expectedEnCanonical) problems.push(`EN canonical mismatch: ${enCanonical}`);
  if (/\bnoindex\b/i.test(enRobots)) problems.push(`EN page is unexpectedly noindex: ${enRobots}`);
  if (!sitemap.includes(expectedEnCanonical)) problems.push(`EN URL missing from out/sitemap.xml`);

  if (isTranslated) {
    if (itCanonical !== expectedItCanonical) problems.push(`Translated IT canonical mismatch: ${itCanonical}`);
    if (/\bnoindex\b/i.test(itRobots)) problems.push(`Translated IT page is unexpectedly noindex`);
    if (!sitemap.includes(expectedItCanonical)) problems.push(`Translated IT URL missing from out/sitemap.xml`);
  } else {
    if (itCanonical !== expectedEnCanonical) problems.push(`Untranslated IT canonical should point to EN, got: ${itCanonical}`);
    if (!/\bnoindex\b/i.test(itRobots)) problems.push(`Untranslated IT page is missing noindex`);
    if (sitemap.includes(expectedItCanonical)) problems.push(`Untranslated IT URL should not be in out/sitemap.xml`);
  }

  if (/href="(?:\/(?:en|es|fr|it|pt|ru))?\/products\//i.test(enHtml)) {
    problems.push('Found forbidden internal "/products/" dead link in EN HTML');
  }
  if (/(?:href|action)="(?:\/(?:en|es|fr|it|pt|ru))?\/api\//i.test(enHtml)) {
    problems.push('Found forbidden internal "/api/" endpoint reference in EN HTML');
  }
  if (/<form\b[^>]*\baction=/i.test(enHtml)) {
    problems.push('Found <form action="..."> in EN HTML (static export forbids backend form submissions)');
  }

  // Verify every paragraph inline link matches sequentially and renders as <a>
  let businessLinkCount = 0;
  const businessPrefixes = ['/compatibility', '/oem-odm', '/request-catalog', '/factory-quality'];
  const bodyImageSrcs = new Set();

  for (const [idx, block] of (blocks || []).entries()) {
    if (block.type === 'paragraph' && Array.isArray(block.links)) {
      let cursor = 0;
      for (const link of block.links) {
        const pos = block.text.indexOf(link.text, cursor);
        if (pos < 0) {
          problems.push(`Block #${idx} inline link text "${link.text}" did not match sequentially in paragraph (silent link drop!)`);
        } else {
          cursor = pos + link.text.length;
        }
        const resolvedHref = link.href.startsWith('http') || link.href.startsWith('mailto:') || link.href.startsWith('tel:')
          ? link.href
          : link.href.startsWith('/en/')
            ? link.href
            : `/en${link.href}`;
        if (!enHtml.includes(`href="${resolvedHref}"`)) {
          problems.push(`Block #${idx} link href "${resolvedHref}" not found in exported EN HTML`);
        }
        if (businessPrefixes.some((p) => link.href.startsWith(p))) {
          businessLinkCount += 1;
        }
      }
    }
    if (block.type === 'image') {
      bodyImageSrcs.add(block.src);
      const localPath = path.join(root, 'public', block.src.replace(/^\/+/, ''));
      try {
        const stat = await fs.stat(localPath);
        if (stat.size === 0) problems.push(`Image is empty: ${block.src}`);
      } catch {
        problems.push(`Image file missing: ${block.src}`);
      }
    }
  }

  if (post?.image) {
    const coverPath = path.join(root, 'public', post.image.replace(/^\/+/, ''));
    try {
      const stat = await fs.stat(coverPath);
      if (stat.size === 0) problems.push(`Cover image is empty: ${post.image}`);
    } catch {
      problems.push(`Cover image file missing: ${post.image}`);
    }
  }

  if (businessLinkCount === 0) {
    warnings.push('No contextual business internal link (/compatibility, /oem-odm, /request-catalog, /factory-quality) found in body');
  }
  if (post?.image && !post.image.startsWith('/images/generated/') && !bodyImageSrcs.has(post.image)) {
    warnings.push(
      `Custom cover image (${post.image}) is only used on archive cards and og:image; article detail hero has no <img>. Add it as a body image block if readers should see it inside the post.`,
    );
  }

  console.log(`Audit for /en/blog/${slug} (${isTranslated ? '6-locale translated' : 'EN-only'})`);
  console.log(`- Title (${title.length} chars): ${title}`);
  console.log(`- Description (${desc.length} chars): ${desc}`);
  console.log(`- Business internal links in body: ${businessLinkCount}`);
  console.log(`- Body images verified: ${bodyImageSrcs.size}`);

  if (warnings.length > 0) {
    console.log('\nWarnings:');
    for (const w of warnings) console.log(`  [WARN] ${w}`);
  }
  if (problems.length > 0) {
    console.error('\nFAILURES:');
    for (const p of problems) console.error(`  [FAIL] ${p}`);
    process.exit(1);
  }

  console.log('\nPASS: Adversarial export audit succeeded with 0 failures.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
