# WindChord Remote 网站改造与 SEO 现役计划

> 历史已完成批次（第一阶段 B00–B03/B06/B07/B10、第二阶段 C01–C03、全站更名、双业务文案、博客修订及性能优化）以 Git 历史为准，不再在此重复留档，也不要重新实施。本文件只维护**当前技术事实、未解除的所有者资料阻塞项、待执行批次与现役 SEO 待办**。

## 1. 当前状态与技术事实（2026-12-03）

- **最新已推送业务提交**：`bca1918`（此前 `4915d49`、`fdd965a`、`11-29` 批次均在 `origin/main`）。
- **架构与部署**：Next.js `16.4.6` App Router + `output: 'export'` 纯静态站点，通过 `.github/workflows/deploy.yml` 自动部署至 GitHub Pages，无服务端 API / Server Action / 站内上传。配有纯 Server Component 定制 `src/app/not-found.tsx`。
- **多语言与词典**：`en` / `es` / `fr` / `it` / `pt` / `ru` 六语同构，以 `src/i18n/en.ts` 为键结构基准；六语 36 个主要页面 `title` ≤ 65 字符、`description` ≤ 160 字符（六语 `/blog` 摘要 140–155 字符）；博客目录与正文 UI 全量本地化。
- **双业务入口与兼容性**：首屏、业务卡与结尾分别提供定制项目（`oem`）和品牌替代（`compatibility`）直接询盘。公开内容包含 6 类产品、12 类应用、4 条首页型号示例、6 个品牌详情页（含六语 `src/data/brandFieldNotes.ts` 排查要点与关联指南），以及 42 个原系统品牌参考（正文目录与页脚中 6 个指南品牌直连详情页，其余 36 个预填询盘；兼容总页支持 `CompatibilityDirectorySearch` 品牌/型号实时检索）。
- **询盘与埋点**：弹窗（`LeadModal`）与博客提问框（`BlogCommentBox`）均支持 WhatsApp、`mailto:` 与复制草稿；已接入 GA4（`G-MRJ1QXP0MK`）追踪 `inquiry_modal_open`、`inquiry_whatsapp_click`、`inquiry_email_click`、`inquiry_copy_click` 并已在 GA4 开启 Key events。
- **博客与静态导出校验**：29 篇英文文章 + 4 篇核心采购指南五语译文（共 121 条 sitemap URL，含 72 个主要页面）；未翻译文章的非英文入口带本地化原文提示条并保持 `noindex,follow` + canonical 至 `/en/`。`npm run build` 自动生成 286 条尾斜杠重定向、67 条旧 404 重定向与六语 sitemap/robots，并由 `scripts/verify-export.mjs`（单源读取 `translatedBlogSlugs`）校验 293 个静态页、221 项媒体、168 条 FAQ、`BlogPosting.datePublished`、六语发布日期与定制 `404.html`。
- **配图规则**：首页视频与生产/质量场景使用原视频帧（`src/data/visuals.ts`），产品/应用/服务页/博客使用摄影风格示意图（`src/data/generated-visuals.ts`），面向客户页面不展示 AI 标注，不作为工厂归属或检测证明。

## 2. 待站点所有者提供的资料或决策（未提供前不得编造）

| 编号 | 事项 | 需要明确的内容 |
|---|---|---|
| **D1** | 公司身份 | 公司名已确认为东莞市风弦电子科技有限公司／Dongguan Fengxian Electronics Technology Co., Ltd.。仍需确认：与工厂的真实关系（自有/控股/合作/贸易）、可公开完整地址、成立年份、联系人职位与工作语言、第三方背书链接（LinkedIn / Alibaba / Made-in-China 等）。 |
| **D2** | 可验证商业数据 | 可公开 SKU 规模、各类产品真实 MOQ、打样与大货交期、付款/质保/售后原则、可公开认证或合规支持范围。 |
| **D3** | 询盘后端与附件 | 保留 GitHub Pages 接外部审核表单服务，还是迁至支持服务端函数的平台（如 Cloudflare Workers + R2）；收件邮箱/CRM、附件类型与保留策略、防垃圾方案。 |
| **D4** | 真实产品资料 | 先提供 3–5 个资料完整的真实主推系列（再扩至 12–20 个）：内部编号、频率、编码/协议、按键与电池、MOQ、OEM 范围、适用市场及验证状态。 |
| **D5** | 法律文本 | 隐私政策与使用条款责任主体、数据处理说明、经专业审核的正文；目标市场商标/品牌引用及学习码产品合规边界审查。 |
| **D6** | 真实实拍素材 | 主推产品白底实拍、频谱仪/频率计测试台、老化架、产线与中性包装箱原图及真实场景说明（设备/测试标签需人工核实）。 |

## 3. 未完成改造批次（等待对应资料解除阻塞）

- **B04：公司身份、About、Contact 与法律页（等待 D1 / D5）**
  - 新增统一主体数据 `src/data/company.ts` 与 `/[locale]/{about,contact,privacy,terms}`；`Organization` JSON-LD 补齐地址与 `sameAs`；未经审核的法律文本不发布、不机翻建 `hreflang`。
- **B05：公开产品系列与详情页（等待 D4，商业转化最高优先级）**
  - 新增 `/[locale]/products` 与 `/[locale]/products/[slug]`，展示真实编号、频率、编码、按键/电池、MOQ、OEM 范围、目标市场与样品要求；产品数据与品牌参考分离；无公开价格时不编造 `Offer` JSON-LD；每个产品 CTA 自动带入型号与来源 URL。
- **B08：真实询盘后端与站内附件上传（等待 D3 / D5）**
  - 当 GA4 数据或销售反馈显示外部跳转造成明显漏单时推进；需服务端校验字段/MIME/大小、防垃圾、私有存储、失败保留表单、仅服务端确认后返回询盘编号并显示成功，保留 WhatsApp/Email 备用。
- **B09：真实产品与工厂图片替换（等待 D6）**
  - 按真实拍摄对象转为多档 WebP，更新 `src/data/visuals.ts` 与 `alt` 事实描述，照片到位后再恢复或增强质量/工厂证据区块；删除旧图前须列清单确认。
- **C04：销售记录与市场验证（持续观察）**
  - 记录实际收到的有效询盘（国家、买家角色、系列/型号、数量、进入样品与成交情况），以真实成交数据决定下一轮多语言投入（南美西/葡语、欧洲、中东/阿拉伯语评估）与内容优先级。

## 4. 现役 SEO 待办与发布后复核

| 优先级 | 事项 | 当前状态与下一步 |
|---|---|---|
| **P1** | GSC 索引与搜索表现跟进 | `11-29` 已补齐 67 条 404 重定向并接入 GA4；`12-03` 已推送 CTR 摘要优化（`fdd965a`）、消除非英文 `noindex` 抓取泄露与 6 品牌页扩充（`4915d49`），以及 `sitemap` `<lastmod>` 对齐、`BlogPosting.datePublished`、多语博客修复与定制 404（`bca1918`）。**待办**：确认 Actions 部署生效后，在 GSC 重提交根 `sitemap.xml`（121 条）并手动请求索引 3 篇 `11-29` 新博客；2 周后复盘收录率、404 验证、点击与 GA4 关键事件。 |
| **P1** | 增量博客内容 | 按本地 `BLOG_CONTENT_PLAN.md`（已忽略不入库）及 `.agents/skills/publish-blog-post/SKILL.md` 推进，优先写 **A2（各品牌门控遥控器频率与编码速查表）**、**C1/B4（DIY/低功耗导流向 `/en/oem-odm`）** 与 **D1–D6（品牌识别支撑品牌页收录）**。 |
| **P2** | 多语言文章扩充 | 4 篇核心指南已开放六语收录；其余 25 篇保留 `noindex,follow` + canonical 至英文，按 GSC 曝光与询盘价值择优翻译后再开放索引。 |
| **P2** | 线上性能与富媒体复测 | 部署后用 PageSpeed Insights 测移动端代表页性能与视频真机播放，并用 Google Rich Results Test 抽检含 `BlogPosting`（带 `datePublished`）与 `FAQPage` 的正式页。 |

### 发布后 GSC 核对步骤
1. 确认目标提交的 GitHub Actions `Deploy to GitHub Pages` 构建与部署均成功。
2. 抽查正式站 `/sitemap.xml`、`/robots.txt`、首页、品牌页、博客页及不存在路径（确认定制 404 生效）。
3. 在 GSC Sitemaps 检查或重提交 `https://www.gateremotesource.com/sitemap.xml`（语言 sitemap 无需单独提交），并用 URL Inspection 检查新发布或大幅改版的页面。

## 5. 发布前通用验收基线

每次代码改动提交前必须确认：
1. `npm run lint`（0 错误 0 警告）、`npm run build`（含 `verify-export.mjs` 全量断言通过）、`git diff --check`。
2. 涉及新路由、元数据或交互改动时，复核 390×844 与 1440×1000 视口无横向溢出、单一 H1、键盘焦点与询盘草稿正常。
3. 未经站点所有者明确授权，不自行提交、推送或部署。
