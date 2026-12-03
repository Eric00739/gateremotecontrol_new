# WindChord Remote

多语言 B2B 静态网站，围绕两类需求获取询盘：定制 RF 遥控器、接收器／控制器及汽车遥控器项目；品牌门与车库遥控器的独立售后替代采购。

- **品牌与主体**：对外品牌 **WindChord Remote**，公司名称 **Dongguan Fengxian Electronics Technology Co., Ltd.（东莞市风弦电子科技有限公司）**，域名 `www.gateremotesource.com`。品牌、主体、Logo 与联系方式统一维护在 `src/data/site.ts`。
- **Logo 与素材**：页头／页脚使用 144×144 透明 `public/images/brand/windchord-logo-144.png`，Organization JSON-LD 使用 `windchord-logo.png`，favicon 为 `src/app/favicon.ico`（来源校验见 [provenance.json](public/images/brand/provenance.json)）。

## 本地运行与验证

要求：Node.js 20（与 GitHub Pages 工作流一致）。支持语言：`en`、`es`、`fr`、`it`、`pt`、`ru`。

```bash
npm ci
npm run dev       # http://localhost:3000/en
npm run lint      # ESLint 检查
npm run build     # 静态导出 + 重定向/元数据生成 + scripts/verify-export.mjs 全量校验
```

- 项目使用 Next.js `output: 'export'`，不要运行 `next start`。
- `npm run build` 自动校验：六套词典同构、121 条 sitemap URL、canonical/hreflang/noindex、旧 URL 与尾斜杠重定向、`BlogPosting.datePublished` 与六语发布日期一致性（继续禁止输出修改日期）、定制 `404.html` 品牌与联系挽回入口、OEM 本地化、FAQ 与结构化数据一致、媒体资源存在性及品牌一致性。
- 如需快速浏览静态产物可运行 `python3 -m http.server 4173 --bind 127.0.0.1 --directory out`（打开 `http://127.0.0.1:4173/en.html`，不模拟无扩展名路由）。
- 浏览器询盘回归脚本位于 `scripts/verify-inquiry-browser.js`（仅限 `localhost`，拦截 WhatsApp 与剪贴板，不向销售发测试消息）。

## 发布

推送至 `main` 会触发 [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) 自动构建 `out/` 并部署至 [正式网站](https://www.gateremotesource.com/en)。提交、推送与部署需所有者授权；当前待办与资料阻塞项见 [WEBSITE_IMPROVEMENT_PLAN.md](WEBSITE_IMPROVEMENT_PLAN.md)。

## 目录说明

- `src/app/`：Next.js App Router 路由、元数据与纯静态自定义 `not-found.tsx`（品牌导航与 WhatsApp/邮箱挽回入口）。
- `src/components/`：页面、导航、询盘弹窗、博客提问框与兼容性检索组件。
- `src/i18n/`：六语词典，以 `en.ts` 为键结构基准。
- `src/data/`：站点配置（`site.ts`）、品牌参考（`brandReferences.ts`）、兼容性与六语排查要点（`compatibility.ts`、`brandFieldNotes.ts`）、博客元数据/正文/五语译文（`blog.ts`、`blog-content.ts`、`blog-translations/`）、媒体配置（`visuals.ts`、`generated-visuals.ts`）。
- `public/`：静态图片与视频（溯源记录见 `public/images/video/README.md`、`public/images/generated/README.md`、`public/images/generated/prompts.json`、`public/images/blog/reviewed-visuals.json`）。
- `scripts/`：静态重定向、六语 sitemap/robots 生成、全量导出守卫与媒体处理脚本（`extract-video-photos.mjs`、`prepare-generated-images.mjs`）。
- `.agents/skills/publish-blog-post/`：新博客发布工作流与自动审计脚本。

## 询盘、分析与内容边界

- **纯静态询盘**：弹窗（`LeadModal`）与博客文末提问框（`BlogCommentBox`）均支持打开 WhatsApp、本机邮件草稿或复制内容，不在网站内接收表单数据或附件。WhatsApp 不强制填邮箱，打开外部应用不声称已送达。
- **分析埋点**：已接入 GA4（`G-MRJ1QXP0MK`，见 `src/lib/analytics.ts`），追踪 `inquiry_modal_open`、`inquiry_whatsapp_click`、`inquiry_email_click`、`inquiry_copy_click`（覆盖弹窗、页头、页脚与博客提问框）。
- **事实红线**：不编造公司工厂关系、SKU、MOQ、认证、交期、客户案例或实拍场景；真实图片到位前不恢复“工厂证据”图库；42 个原系统品牌参考（正文与页脚中 6 个有指南页的品牌直连详情页，其余 36 个预填询盘）须保留独立售后、非原装及样品核对声明。

## SEO 维护

- **多语言文章策略**：4 篇核心采购指南已发布六语正文并纳入 sitemap 与双向 `hreflang`；其余英文文章在非英文入口显示本地化原文提示条，并保持 `noindex,follow` + canonical 指向 `/en/`。
- **日期规则**：`src/lib/seo.ts` 的 `pageUpdatedAt` 按页面路径显式记录实质修改日，构建不自动刷新。文章输出 `BlogPosting.datePublished` 与 `article:published_time`，不写入文章 `lastmod`、`dateModified` 或 `article:modified_time`。
- **Search Console**：提交根 `https://www.gateremotesource.com/sitemap.xml` 即可（六语 sitemap 与根文件一致，作为兼容入口保留）。
