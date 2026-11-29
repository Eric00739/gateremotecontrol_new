---
name: publish-blog-post
description: >-
  Publish any new blog post (HTML, Markdown, or notes + any image type or no images) into WindChord
  Remote with consistent typography, responsive WebP assets, internal business links, type-aware
  adversarial review, and static build verification. Trigger when the user uploads a blog draft or
  images, or asks to format/publish a new article from BLOG_CONTENT_PLAN.md.
---

# Publish Blog Post (WindChord Remote)

Flexible end-to-end publishing workflow for **all article types** (technical explainers, buyer checklists, OEM/ODM guides, brand identification guides, regulatory overviews, troubleshooting, or reference lists) and **all image scenarios** (diagrams, real factory/product photos, screenshots, existing site illustrations, or text-only posts).

## Core Architecture Facts (Always True)
1. **Cover image is NOT rendered in the article detail hero**: `blog.ts`'s `image` is only used on blog archive cards and `og:image`; `[locale]/blog/[slug]/page.tsx` renders a dark-blue CSS grid hero without an `<img>`. If an uploaded image should also be visible inside the article, include it as a body `image` block in `blog-content.ts`.
2. **Inline links match sequentially (`indexOf`)**: `renderLinkedText` matches `block.links` in order via `text.indexOf(link.text, cursor)`. Out-of-order entries or mismatched straight/curly quotes (`'` vs `’`) silently drop the link without failing `next build`.
3. **Static export (`output: 'export'`)**: No `<form action="/api/...">`, no `/products/...` routes. Article footer automatically renders `BlogCommentBox`, `AuthorBio`, and `LeadModalTrigger` (pre-filled by category and tracked in GA4).

---

## Step 1: Identify Article Type, Slug & Metadata
- Check [BLOG_CONTENT_PLAN.md](../../../BLOG_CONTENT_PLAN.md) if the draft maps to a planned item (e.g. `A2`, `B1`, `C1`, `D1`, `E3`).
- Choose a clean lowercase kebab-case `slug` (4–8 words).
- Choose one valid `category` from `src/data/blog.ts`:
  `'rf-engineering' | 'compatibility' | 'rolling-code' | 'oem-odm' | 'buyer-checklist' | 'troubleshooting'`
- Use today's real date (`YYYY-MM-DD`) for `publishedAt` unless specified otherwise. Never rewrite historical dates on existing posts.
- Keep `seoTitle` concise (full `<title>` with ` | WindChord Remote` ≤ 67 chars; remember `&` expands to `&amp;` in raw HTML) and `excerpt` ≤ 155 chars.

## Step 2: Handle Images (Flexible by Asset Type)
Choose the path that fits the post:
- **Uploaded images (diagrams, illustrations, real photos, screenshots)**:
  Pipe JSON via `--stdin` (zero temp files in repo) and pass the matching `--kind`:
  ```bash
  node .agents/skills/publish-blog-post/scripts/prepare-blog-images.mjs \
    --slug <slug> \
    --kind <diagram|illustration|photo|screenshot> \
    --stdin <<'EOF'
  [
    { "id": "kebab-id", "src": "/abs/path/to/file", "intent": "Short factual description", "crop": { "left": 0, "top": 0, "width": 1024, "height": 236 } }
  ]
  EOF
  ```
  - Auto-orients EXIF (`.rotate()`) for real photos, preserves aspect ratio, supports optional per-image `crop` (`{ left, top, width, height }` for splitting multi-panel sheets in one step) and `kind` overrides, deduplicates `srcSet` tiers for narrow images, and prints ready-to-paste `src` / `thumbnail` / `srcSet`.
- **Reusing existing site visuals**: Reference an existing entry from `illustratedBlogPhotos` in `src/data/generated-visuals.ts` or `/images/video/...` if no new images were supplied.
- **Text-only post**: Omit `image` / `thumbnail` / `imageSrcSet` (or reuse a fitting archive illustration if desired).

## Step 3: Format Content & Apply Type-Specific Rules
Map any input format (HTML, Markdown, rough outline) strictly to the 6 standard `BlogPostContentBlock` types in `src/data/blog-content.ts`:
`heading` (unique kebab-case `id`), `paragraph` (ordered `links`), `list`, `callout`, `quote`, `image`.

**Universal rules (every post):**
- Sanitize pasted drafts: strip `https://www.google.com/search?q=...` wrappers, convert inline LaTeX like `$f_0$`/`$f_1$` to plain text (`f0`/`f1`), and resolve or remove `[Insert ... URL]` placeholders (skip extra web searches if authoritative URLs are already present).
- Convert HTML tables / checklists into clean `list` + `callout`/`quote` blocks to keep typography identical across all posts.
- Replace non-existent routes (`/products/...`, `/contact`, `/about`) with real routes (`/compatibility`, `/oem-odm`, `/request-catalog`, `/factory-quality`, `/compatibility/<brand>`, `/blog/<existing-slug>`). Use unprefixed paths (`resolveInternalHref` prepends `/${locale}`).
- Include at least **1 contextual business internal link** relevant to the topic.
- Reconcile any numbers, specs, or claims shown inside uploaded images with the surrounding prose and captions.

**Type-specific guardrails (apply whichever fit the post):**
- **Brand identification (`D1–D6` / compatibility)**: Base technical facts on public manufacturer manuals; explicitly state independent aftermarket replacement, non-OEM, no brand affiliation/endorsement; link to the matching `/compatibility/<brand>` page.
- **Buyer / OEM / Commercial (`B1–B7`)**: Never fabricate MOQ, lead times, pricing, capacity, certifications, or factory claims; use only owner-confirmed facts or frame as general buyer evaluation criteria.
- **Regulatory / Compliance (`E3–E5`: FCC / ETSI / ANATEL)**: Cite official regulatory documents with outbound links; do not present general guidance as legal advice or product certification proof.
- **Real photos (`--kind photo`)**: Describe only what is visibly verifiable in the frame; do not claim unverified lab test results or factory ownership evidence unless confirmed.
- **Security / Technical (`A1–A6`, `C1–C5`)**: Avoid absolute security guarantees (e.g. prefer `"resists simple replay attacks"` over `"blocks all attacks"`).

## Step 4: Register & Update Plan
1. Prepend the new `BlogPostMeta` entry to `blogPosts` in `src/data/blog.ts`.
2. Add the matching `BlogPostContentBlock[]` entry to `blogContentBySlug` in `src/data/blog-content.ts`.
3. If the article matches an entry in `BLOG_CONTENT_PLAN.md`, mark it `✅ 已发布（YYYY-MM-DD）` and record its route.

## Step 5: Verify & Run Automated Adversarial Audit
Run all three checks in a single chained command to minimize tool round-trips:

```bash
npm run lint && npm run build && node .agents/skills/publish-blog-post/scripts/audit-blog-export.mjs --slug <slug>
```

- `audit-blog-export.mjs` automatically adapts to EN-only vs 6-locale translated posts, posts with or without images, and checks SEO metadata lengths, canonical/robots/sitemap consistency, zero `/products/` or `/api/` or `<form action=...>` leaks, sequential inline link rendering, `relatedSlugs`, and file existence.
- Fix all `[FAIL]` items and review every `[WARN]`.
- **Do not commit, push, or deploy** unless the user explicitly asks (per `AGENTS.md`). Report local preview URL, adversarial findings fixed, and build/audit status.
