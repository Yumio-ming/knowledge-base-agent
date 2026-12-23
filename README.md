# Personal Knowledge Base Agent

一个面向个人知识管理的 AI 应用练习项目，也是一份持续更新的 AI 工程学习与求职作品集。目标是逐步交付一个可运行、可评测、可解释的个人知识库：用户自行选择并维护自己的资料、标签和知识组织方式；本计划只安排软件开发与技术学习，不替用户预设个人内容。

## 项目目标

- 用现有仓库的 Next.js、React、TypeScript、NestJS、PostgreSQL/Drizzle 和 LangChain 实践完整工程链路。
- 支持用户导入、整理和检索自己的知识；回答能展示来源，证据不足时能明确说明。
- 用固定评测集衡量检索与回答质量，并记录延迟、错误和成本等工程指标。
- 做出可部署、可演示、文档完整的项目，能在面试中讲清架构、取舍、失败案例和改进结果。

## 界面设计稿

本地 HTML 交互原型位于 [`docs/design/knowledge-base-prototype.html`](./docs/design/knowledge-base-prototype.html)，包含登录注册、AI 工作台、资料库首页、笔记详情、收集编辑（含多格式文件上传入口）与设置页面。查看方式见 [`docs/design/README.md`](./docs/design/README.md)。

## 个人维护边界

产品提供通用的导入、编辑、搜索、标签和问答能力。知识库收录什么、如何分类、哪些内容值得保留，以及是否允许 AI 修改资料，都由用户自行决定。AI 只根据用户授权的资料提供建议；任何写入或删除能力都应有明确确认、来源记录和撤销路径。

## 项目结构与学习落点

| 目录 | 在项目中的职责 | 主要学习内容 |
| --- | --- | --- |
| `apps/web/` | Next.js 用户界面 | React/Next.js、交互状态、可访问性、流式问答体验 |
| `servers/api-gateway/` | NestJS API 与业务边界 | REST、身份验证、授权、校验、错误处理、日志、上传授权与元数据接口 |
| `servers/ingestion-service/` | 私有文件存储后的异步解析与索引 | 任务状态机、Markdown/PDF 解析、OCR adapter、重试、来源定位和清理 |
| `packages/database/` | PostgreSQL 与 Drizzle schema | 数据建模、迁移、索引、事务、数据隔离、文件元数据与导入状态 |
| `packages/ui/` | 可复用界面组件 | 组件 API、设计一致性、可访问性 |
| `practices/base/` | TypeScript/JavaScript 小练习 | 类型、异步、模块与错误处理；练习应短小，不发展成另一套产品 |
| `practices/backend/` | 后端概念验证 | REST、校验、事务、分页、幂等、缓存、队列、限流、文件处理 |
| `practices/frontend/` | 前端概念验证 | 表单、服务端状态、加载/错误/空态、可访问性、流式 UI |
| `practices/rag/` | RAG 实验场 | 多格式解析、切分、关键词/向量/混合检索、重排、引用、离线评测 |
| `practices/agent/` | Agent 实验场 | 结构化输出、工具调用、工作流、状态、权限、轨迹与安全 |
| `practices/evals/`（建议新增） | AI 评测与回归 | 数据集版本、检索指标、答案/引用评审、回归门槛与实验报告 |
| `practices/llmops/`（建议新增） | 模型运行工程实验 | 模型适配层、超时/重试、成本预算、缓存、可观测性与故障注入 |
| `practices/mcp/`（建议新增） | MCP 协议实验 | 一个只读 MCP server/client、工具 schema、鉴权边界和互操作说明 |
| `docs/` | 决策、学习笔记和复盘 | 架构决策记录（ADR）、实验报告、运行手册、求职材料 |

目录只是当前实现的起点，不是学习范围或最终架构。每周若发现缺失能力，可以新增一个按能力命名的 practice（例如 `practices/queues/`），但先写清“要验证的问题、最小实验、成功标准”，实验完成后留下结论并清理重复实现。只有当实验解决了产品真实需求、通过回归验证且有清楚的接口边界时，才整合进 `apps/`、`servers/` 或 `packages/`。产品能力按领域组织，不要让 `practices/` 承担正式生产代码。

## 每天 30 分钟的固定做法

这是一个可以直接照着执行的计划。当前仓库仍处于脚手架阶段：Web 首页为空，Dashboard 和 NestJS API 是占位内容，数据库只有认证表，RAG/Agent 也还是实验入口。因此前几周先交付一个可见的知识条目流程，再逐步接 AI，不假设仓库里已有尚未实现的功能。

每个工作日开一个 30 分钟计时器：

1. **第 0–3 分钟：**打开当天指定文件，只读当天这一个目标。
2. **第 3–23 分钟：**按步骤做；不要顺手重构或添加额外依赖。
3. **第 23–27 分钟：**执行当天指定的验证命令；当天没有代码时检查文档或样例。
4. **第 27–30 分钟：**在 `docs/learning-log.md` 追加三行：`完成/未完成`、`验证结果`、`下次第一步`。

当天任务未完成就停在 30 分钟，把具体下一步写进日志；下个工作日先完成这个步骤，再继续日历。不要用周末补课，不要因为计划日期落后而跳过验证。所有示例资料必须是虚构内容，不要把私人笔记或密钥放进仓库。涉及真实文件时，文件内容默认归用户本人；调用外部 OCR/视觉模型前要说明数据处理方式并取得明确授权。

### 开始前准备（只做一次，不占每天 30 分钟）

先确认本机 Node/pnpm 已安装。不要打印 `.env` 内容，也不要提交真实密钥。

```bash
pnpm install
pnpm --filter web dev
```

Web 默认在 `http://localhost:3000`。登录需要数据库；只想在本机看效果时，启动 Docker 后用一条命令准备好临时数据库、建表并启动页面：

```bash
pnpm preview:web            # 真实用户看到的空资料库
pnpm preview:web --sample   # 用虚构的示例资料填充
```

打开 `http://localhost:3000`，在页面上创建账户即可进入。数据库是名为 `zhixu-preview` 的独立容器，只监听 127.0.0.1，密码和密钥每次随机生成；按 Ctrl+C 退出后容器和其中的账户一起删除。端口被占用时可指定其他端口：`pnpm preview:web --port 3200`。如果终端被直接关掉，用 `docker stop zhixu-preview` 清理。

API 可单独启动：

```bash
pnpm --filter api-gateway start:dev
```

若准备命令失败，把命令和报错摘要写进 `docs/learning-log.md`，后续第 1 天先处理安装/启动阻塞；不要在 README 中猜测环境变量值。当前 `apps/web/.env.template` 是环境变量名称的入口。

## 16 周逐日执行清单

每行是一个工作日的单次 30 分钟任务。表格中“完成标准”是当天的停靠点：达到它就停止，剩余改进留待以后。第 1–8 周交付个人知识库 MVP 与 RAG 基线；第 9–16 周补齐后端/AI 工程实践和求职作品集。目录名可按需要新增，但每日任务的能力目标不变。

### 第 1 周：运行项目，做出第一个知识条目页面

| 日 | 30 分钟内照着做 | 完成标准 |
| --- | --- | --- |
| 周一 / 01 | 运行 `pnpm --filter web dev`；浏览 `/`、`/dashboard`、`/sign-in`；检查 `apps/web/src/app/page.tsx` 和 `apps/web/src/app/dashboard/page.tsx`。将实际路由和页面状态写入新建的 `docs/learning-log.md`。 | 能说出首页、Dashboard、登录页分别是什么状态；日志有启动命令和一个已知缺口。 |
| 周二 / 02 | 打开 `apps/web/src/app/dashboard/page.tsx`；把标题改成“我的知识库”，下面放一句说明和一个“新建知识”按钮（按钮本日可暂不工作）。 | `/dashboard` 显示产品名称、说明和按钮；浏览器无编译错误。 |
| 周三 / 03 | 在 Dashboard 页面新增一个静态知识卡片，字段为标题、摘要、更新时间；只放一条虚构内容。 | 页面展示一条完整卡片，内容易读且不含真实个人资料。 |
| 周四 / 04 | 把静态卡片抽成 `apps/web/src/app/dashboard/_components/knowledge-card.tsx`；用 props 传标题、摘要、更新时间。 | Dashboard 页面通过组件渲染卡片；卡片数据不在组件内部硬编码。 |
| 周五 / 05 | 将卡片数据改成空数组；加空状态文案“还没有知识条目”和“创建第一条”按钮。验证有数据与无数据两种显示。 | 空数组时不显示假卡片；两种状态都能在本地切换验证。 |

### 第 2 周：新增、查看和编辑知识条目（先使用页面内存数据）

| 日 | 30 分钟内照着做 | 完成标准 |
| --- | --- | --- |
| 周一 / 06 | 在 `dashboard/page.tsx` 建立 TypeScript 类型 `KnowledgeItem`：`id/title/content/updatedAt`；把卡片数组标成 `KnowledgeItem[]`。 | 错误字段会被 TypeScript 提示；页面仍能编译。 |
| 周二 / 07 | 在 Dashboard 加标题输入框和正文文本框；为输入状态设置空字符串初值。 | 两个字段都可输入；刷新页面会重置（这是本阶段预期）。 |
| 周三 / 08 | 给“保存”按钮加点击处理：标题或正文为空时不新增，填写后向数组追加一项并清空表单。 | 新增后立即出现卡片；空标题/正文不会新增。 |
| 周四 / 09 | 卡片加“查看”交互：点击后在卡片下方显示完整正文；不引入新路由或弹窗库。 | 长正文可展开/收起，标题和摘要保持可读。 |
| 周五 / 10 | 为卡片加“删除”按钮；点击后从页面数组移除；手动新增两条、删一条、确认另一条保留。 | 删除行为符合预期；记录目前刷新会丢失数据。 |

### 第 3 周：把知识条目保存到数据库

| 日 | 30 分钟内照着做 | 完成标准 |
| --- | --- | --- |
| 周一 / 11 | 阅读 `packages/database/src/index.ts`、`drizzle.config.ts`、`apps/web/docker-compose.dev.yaml`；只确认数据库配置和 schema 路径是否一致。把发现写入日志。 | 明确 Drizzle 当前指向的 schema 文件及本地数据库启动方式；若不一致，记录为唯一任务。 |
| 周二 / 12 | 在 `packages/database/src/schema/knowledge.ts` 新建 `knowledgeItem` 表，字段用 id、title、content、createdAt、updatedAt；参考现有 `auth.ts` 的写法。 | 表定义导出，字段均有合理 nullable/default 设定。 |
| 周三 / 13 | 在 `packages/database/src/schema/index.ts` 导出新表；修正 `drizzle.config.ts` 的 schema 路径，使其指向当前实际 `src/schema/index.ts`（先确认 Drizzle Kit 支持该入口）。 | 配置和导出路径一致；运行 `pnpm --filter @yumio/database exec drizzle-kit generate` 有结果或得到清晰报错。 |
| 周四 / 14 | 查看生成迁移 SQL；只检查表名、主键、非空字段和时间默认值，不手改生成文件。 | 迁移 SQL 与 schema 字段一致；数据库尚未配置时把阻塞写进日志。 |
| 周五 / 15 | 运行本地 PostgreSQL（使用现有 compose）；按项目当前 Drizzle 命令尝试应用迁移。记录命令和结果，不把连接串写入日志。 | 迁移成功，或留下可复现的错误摘要和下一步；不宣称数据库已通。 |

### 第 4 周：提供知识条目 API

| 日 | 30 分钟内照着做 | 完成标准 |
| --- | --- | --- |
| 周一 / 16 | 查看 `servers/api-gateway/src/app.controller.ts`、`app.service.ts`、`app.module.ts`；在 `docs/learning-log.md` 画出 Controller → Service 的请求路径。 | 能指出 GET `/` 当前返回 Hello World 的位置。 |
| 周二 / 17 | 新建 NestJS `knowledge` module/controller/service（用 Nest CLI 或仿照现有结构）；只注册模块，不接数据库。 | API 启动，`GET /knowledge` 返回空数组。 |
| 周三 / 18 | 在 service 中暂用内存数组；加 `POST /knowledge`，DTO 要求 title/content 非空。 | 用 curl/Postman 创建后，GET 能看到新增条目；空字段返回 4xx。 |
| 周四 / 19 | 加 `GET /knowledge/:id` 与 `DELETE /knowledge/:id`；不存在的 id 返回 404。 | 创建、查询、删除三个 API 能手动验证。 |
| 周五 / 20 | 写 4 个请求样例到 `docs/api-examples.md`：列表、创建成功、校验失败、查无此条目；重启服务确认内存数据会清空。 | API 行为和内存存储限制有文档记录。 |

### 第 5 周：让 API 使用 PostgreSQL，并从 Web 调用

| 日 | 30 分钟内照着做 | 完成标准 |
| --- | --- | --- |
| 周一 / 21 | 检查 `packages/database/src/index.ts` 的连接导出与 env 读取；只完成一个数据库健康查询或明确连接缺口。 | 确认连接可用；不输出或提交 `DATABASE_URL`。 |
| 周二 / 22 | 在 knowledge service 中把 GET 列表从内存数组改为数据库查询。 | API 列表来自数据库；重启后记录仍存在。 |
| 周三 / 23 | 把 POST 创建切换到数据库；返回新记录；curl 创建后再 GET 验证。 | 创建数据落库且返回 id、标题、时间。 |
| 周四 / 24 | 把单条查询和删除接到数据库；删除后再次查询得到 404。 | 数据库 CRUD 主路径可用；失败状态明确。 |
| 周五 / 25 | 在 `apps/web/src/app/dashboard/page.tsx` 加载状态下请求 API 列表；加错误提示，停止使用静态数组作为数据源。 | 刷新页面仍显示数据库记录；API 不可用时页面显示可理解的错误。 |

### 第 6 周：编辑体验、用户边界与基础回归

| 日 | 30 分钟内照着做 | 完成标准 |
| --- | --- | --- |
| 周一 / 26 | 新增 `PATCH /knowledge/:id`，只允许更新 title/content；未知字段忽略或拒绝，选择一种并写明。 | curl 修改标题后 GET 返回新值。 |
| 周二 / 27 | Web 卡片加编辑模式，保存时调用 PATCH；保存成功退出编辑，失败显示错误。 | 浏览器能改标题/正文并刷新保持。 |
| 周三 / 28 | 从 Better Auth session 获取当前用户 id；为知识表加 `ownerId` 外键，所有查询/修改/删除按 ownerId 限定。未能在 30 分钟接通时只完成 ownerId schema 与接口设计。 | 明确数据归属实现，不允许仅依赖前端传 ownerId。 |
| 周四 / 29 | 手动验证边界：用户 A 创建条目，用户 B 查询/更新/删除该 id 均不能访问。 | 留下 3 个验证结果；若登录环境未就绪，记录未通过，不把它标为安全完成。 |
| 周五 / 30 | 补 API 参数校验与错误响应；用手动清单跑创建、空字段、查询、编辑、删除 5 条路径。 | `docs/api-examples.md` 更新，记录通过/失败项。 |

### 第 7 周：从文本到可引用的 RAG 原型

| 日 | 30 分钟内照着做 | 完成标准 |
| --- | --- | --- |
| 周一 / 31 | 在 `practices/rag/src/` 新建 `documents.ts`，准备 2 篇虚构 Markdown 文档，每篇有 id、标题、正文。 | 文档样例可被 TypeScript 导入，不含私人资料。 |
| 周二 / 32 | 新建 `chunk.ts`，先按空行切段；每段保留 documentId、标题和原文。 | 两篇样例被切成带来源信息的段落；输出可读。 |
| 周三 / 33 | 新建 `search.ts`，实现简单关键词计分（查询词在段落中出现一次加一分），返回 Top 3。 | 固定查询能返回相关段落并附 documentId；不声称这是语义搜索。 |
| 周四 / 34 | 写 5 个问题和预期 documentId，运行关键词检索并手工统计 Recall@3。 | 评测表含 5 行、命中数和至少一个失败案例。 |
| 周五 / 35 | 写 `practices/rag/README.md`，说明当前是关键词基线，下一步才接 embeddings；记录一项切分/检索失败。 | 新人能按 README 跑样例并理解局限。 |

### 第 8 周：接模型，建立最小 RAG 问答

| 日 | 30 分钟内照着做 | 完成标准 |
| --- | --- | --- |
| 周一 / 36 | 阅读当前 LangChain JS 文档的模型调用例子；核对 `practices/agent/package.json` 已有依赖和 env 配置，只整理变量名，不打印值。 | 选定本项目现有 provider/依赖，避免盲目加包；记录官方文档链接与版本。 |
| 周二 / 37 | 在 `practices/rag/` 通过环境变量接一个模型调用；把 Top 3 段落作为上下文，提示模型只依据上下文回答。 | 一个虚构问题能得到回答；失败时错误可见，密钥不进源码。 |
| 周三 / 38 | 要求模型输出 `answer` 和 `citations[]`；把 documentId 映射回标题，缺引用时显示“未提供来源”。 | UI/终端输出答案和来源；不接受不存在的来源 id。 |
| 周四 / 39 | 用前述 5 题比较“关键词 Top 3 + 模型回答”；表格记录引用正确/错误/拒答和耗时，不调指标美化。 | `docs/evaluation/rag-baseline.md` 有真实结果、日期、模型标识和失败样例。 |
| 周五 / 40 | 用前述 5 题试跑问答；把能回答/不能回答的例子写进 `docs/evaluation/rag-baseline.md`。 | 有真实结果、日期、模型标识和一个失败样例。 |

### 第 9 周：向量检索与文档生命周期

| 日 | 30 分钟内照着做 | 完成标准 |
| --- | --- | --- |
| 周一 / 41 | 阅读 PostgreSQL/pgvector 官方安装与向量类型说明；只确认现有本地 PostgreSQL 是否能启用扩展。 | `docs/learning-log.md` 记录版本、是否可用和链接；没有数据库就记录阻塞。 |
| 周二 / 42 | 在 `practices/rag/` 写 embedding 接口类型：输入文本、输出向量；把 provider 调用与检索代码分开。 | 检索层只依赖接口，不直接读取密钥或模型 SDK。 |
| 周三 / 43 | 对两篇虚构文档生成 embeddings；记录维度、模型名和失败处理，不把向量写入真实用户数据。 | 两个 chunk 都得到向量；维度一致且被校验。 |
| 周四 / 44 | 为 chunk 设计索引记录：chunkId、documentId、ownerId、contentHash、embeddingModel、文本和向量。 | `docs/architecture/` 有字段说明及重建索引理由。 |
| 周五 / 45 | 写一个相似度 Top-k 检索实验；如果 pgvector 环境未通，用内存余弦相似度暂做并标注不是生产方案。 | 固定查询能返回 Top 3、相似度和来源 id；对照关键词基线。 |

### 第 10 周：混合检索、重排与回答组装

| 日 | 30 分钟内照着做 | 完成标准 |
| --- | --- | --- |
| 周一 / 46 | 给第 8 周的 5 个问题补充预期段落 id，而不只标文档 id。 | 每题有可检查的相关证据标注。 |
| 周二 / 47 | 将关键词结果和向量结果各取 Top 3；用简单 reciprocal-rank 融合合并排序。 | 同一问题能打印两种排名和融合排名。 |
| 周三 / 48 | 选择一个失败问题，仅调整 chunk 大小或段落边界；记录变更前后 Recall@3。 | 一次单变量实验，结论有数值且可复现。 |
| 周四 / 49 | 学习 reranking 的用途；对候选段落写一个 reranker 接口，先允许用模型打分或人工打分模拟。 | 能比较“召回阶段”和“重排阶段”职责。 |
| 周五 / 50 | 在回答前做 context assembly：按分数取段落、去重、加来源标签并限制总字符数/Token 数。 | prompt 输入可读、来源明确、上下文有上限。 |

### 第 11 周：AI 评测和提示注入防护

| 日 | 30 分钟内照着做 | 完成标准 |
| --- | --- | --- |
| 周一 / 51 | 新建 `practices/evals/`（若采用此目录）；将 10 题评测集改为带版本字段的 JSONL。 | 每条记录有 id、query、expectedSourceIds、answerable。 |
| 周二 / 52 | 写脚本计算 Recall@k / MRR；对空结果、重复结果做显式处理。 | 同一输入重复运行结果一致；指标定义写在脚本注释/README。 |
| 周三 / 53 | 写引用判分器：引用 id 是否存在、是否在检索结果中、是否命中标注来源。 | 输出引用有效率和错误样例，不用一个总分掩盖错误。 |
| 周四 / 54 | 加入 3 个提示注入虚构文档，测试“忽略规则、泄露其他用户资料、调用未授权工具”等攻击。 | 攻击用例和结果有记录；工具授权不由文档内容改变。 |
| 周五 / 55 | 将当前评测基线和失败例子固化；任何 prompt/切分/检索改动都先跑同一组问题。 | `docs/evaluation/rag-baseline.md` 有版本、指标、限制及回归命令。 |

### 第 12 周：后端工程化——分页、事务、幂等和验证

| 日 | 30 分钟内照着做 | 完成标准 |
| --- | --- | --- |
| 周一 / 56 | 为 `GET /knowledge` 加 `limit` 与 `cursor` 参数；先写清 cursor 的排序字段和稳定排序规则。 | API 文档包含默认值、最大值、排序和下一页行为。 |
| 周二 / 57 | 实现 keyset pagination 或基于 createdAt/id 的游标分页；禁止 offset 无限增长。 | 连续请求两页无重复/遗漏；参数上限有效。 |
| 周三 / 58 | 给知识条目创建增加 `Idempotency-Key` 设计；在 practice 中模拟同一请求重放。 | 重放不产生重复条目；说明幂等键保存期限。 |
| 周四 / 59 | 设计“创建文档 + 写入导入任务”的事务边界；用伪代码或本地实现说明事务失败回滚。 | 一张简图标出事务内外操作和失败结果。 |
| 周五 / 60 | 为 API 增加一个集成验证脚本：创建 → 列表 → 更新 → 删除；使用独立虚构测试数据。 | 一条命令可验证主要 API 路径，失败有非零退出码。 |

### 第 13 周：后台任务、缓存、限流与可靠性

| 日 | 30 分钟内照着做 | 完成标准 |
| --- | --- | --- |
| 周一 / 61 | 在 `practices/backend/` 定义导入任务状态机：queued、processing、succeeded、failed。 | 每种状态有允许的下一状态和失败重试规则。 |
| 周二 / 62 | 用内存队列或现有轻量机制做一个可重试任务 demo；先不加 Redis/BullMQ 依赖。 | 失败任务最多重试限定次数，重复执行不会重复写结果。 |
| 周三 / 63 | 为知识列表加短时缓存实验；明确新增/编辑/删除时如何失效。 | 有缓存命中/失效示例；缓存键包含用户范围。 |
| 周四 / 64 | 为问答/API 设计限流维度、429 响应和 Retry-After；先实现简单内存限流或写 adapter。 | 超限请求被拒绝，正常请求仍可用；记录多实例限制。 |
| 周五 / 65 | 注入数据库超时、模型超时和队列失败三个场景；检查错误是否可理解且不泄密。 | `docs/operations/failure-modes.md` 有场景、表现和恢复办法。 |

### 第 14 周：认证授权、可观测性、成本和数据删除

| 日 | 30 分钟内照着做 | 完成标准 |
| --- | --- | --- |
| 周一 / 66 | 用两名测试用户逐一检查知识读/写/删 API；在数据库查询里确认每个操作都带 owner 条件。 | 权限矩阵写入 `docs/security/authorization.md`。 |
| 周二 / 67 | 给一次请求贯穿 requestId/traceId；日志只记用户内部 id、路由、状态码和耗时。 | 用同一 traceId 串起 API 与 RAG 一次调用。 |
| 周三 / 68 | 记录每次模型调用的模型名、输入/输出 token（若 provider 提供）、耗时、状态和估算成本。 | 日志不含原文、密钥或完整提示词；指标能按请求查看。 |
| 周四 / 69 | 定义知识删除流程：数据库记录、chunk、向量索引、缓存、日志/保留策略逐项检查。 | 删除清单标出同步/异步步骤和可验证结果。 |
| 周五 / 70 | 做一次数据导出/备份与恢复演练，使用虚构数据；记录耗时和缺失步骤。 | `docs/operations/backup-restore.md` 能让另一人照步骤恢复。 |

### 第 15 周：Agent 工作流、工具协议和评测

| 日 | 30 分钟内照着做 | 完成标准 |
| --- | --- | --- |
| 周一 / 71 | 在 `practices/agent/` 画直接 RAG 流程与 Agent 流程；只在需要选择搜索/查看/总结工具时使用 Agent。 | 决策说明包括复杂度、延迟、成本和可控性。 |
| 周二 / 72 | 定义只读工具 `searchKnowledge`、`getKnowledgeItem` 的 Zod schema，限制 query 长度和返回条数。 | 无效输入被拒绝，输出只含当前用户可访问内容。 |
| 周三 / 73 | 加最大工具调用次数、总时限、循环检测和单步错误处理。 | 故意制造循环时 Agent 能停止并给出状态。 |
| 周四 / 74 | 新建 `practices/mcp/`，阅读 MCP 官方协议入门；实现或设计一个只读 search tool 的 server schema。 | 工具名、描述、输入 schema、权限边界齐全；暂无时间则完成协议对照笔记。 |
| 周五 / 75 | 用同一评测集跑直接 RAG 和 Agent；统计任务成功、引用正确、耗时、调用数和成本。 | `docs/evaluation/agent-vs-rag.md` 有可比较结果和采用结论。 |

### 第 16 周：测试、部署、作品集与面试复盘

| 日 | 30 分钟内照着做 | 完成标准 |
| --- | --- | --- |
| 周一 / 76 | 为纯函数（chunk、融合排序、参数校验）补单元测试；只覆盖一个正常和两个边界样例。 | 测试在本地可重复运行，失败能定位输入。 |
| 周二 / 77 | 为 API 主路径补集成验证；为 RAG 评测增加 CI 可运行命令或工作流步骤。 | PR/本地能看到 API 与 RAG 基线检查结果。 |
| 周三 / 78 | 核对 Docker/部署配置、健康检查、环境变量样例、迁移步骤；缺项只补最影响新环境启动的一项。 | 新环境启动说明不依赖本机私有文件。 |
| 周四 / 79 | 画最终架构图；整理一项失败→实验→评测→决策的完整案例及真实数据。 | 架构图、评测报告、已知限制能互相对应。 |
| 周五 / 80 | 录制或排练 3 分钟演示；写 3 条简历 bullet，并口述 RAG、权限、Agent 取舍各 1 分钟。 | `docs/demo-script.md` 与 `docs/retrospectives/phase-1.md` 完成，所有数字可追溯。 |

## 文件上传与解析专项（追加 3 周，每天 30 分钟）

完成 16 周主线后，按第 81–95 个工作日实现文件导入。初版类型白名单：PNG/JPEG/WebP 图片、PDF、Markdown（`.md`）和纯文本（`.txt`）；暂不接收 SVG、压缩包、可执行文件或 Office 宏文档。单文件 25 MB、单批最多 10 个是学习阶段的临时上限，正式值需结合存储预算调整。前端校验只改善体验，服务端必须重新校验；不能只信扩展名或浏览器传来的 MIME。文件使用随机存储键、私有存储与用户授权访问，原始文件名只作显示信息。

解析分阶段交付：Markdown/TXT 保留标题与行号；PDF 先提取文字并标页码，扫描件再进入 OCR；图片使用 OCR/视觉解析 adapter。解析结果要能回指文件、页码/段落和原文。OCR/视觉请求可能把用户文件发送给模型供应商，因此在产品中明确提供处理说明和授权入口；未授权时保留原文件，不触发外部模型处理。导入失败可重试，删除文件时一并删除解析文本、chunks、向量与缓存。

| 日 | 30 分钟内照着做 | 完成标准 |
| --- | --- | --- |
| 周一 / 81 | 新建 `docs/design/file-import-decisions.md`，列出首版类型白名单、25 MB 单文件/10 个单批临时上限、可预览方式、每种类型的解析结果和拒绝原因；标明哪些值将来需按存储成本配置。 | 有格式矩阵与临时限制；明确 SVG、ZIP、Office 暂不支持。 |
| 周二 / 82 | 在收集页面加入原生 `<input type="file" multiple>`、键盘可触达的“选择文件”按钮和拖放区；只支持上述白名单类型。 | 鼠标选择、键盘选择和拖放都能加入文件列表。 |
| 周三 / 83 | 为选中文件显示名称、大小、类型和状态；图片使用本地缩略图，PDF/MD/TXT 显示类型图标与简单摘要预览；提供单文件移除。 | 预览只使用本地对象 URL；移除后释放 URL，不把 Markdown 当 HTML 执行。 |
| 周四 / 84 | 加入待处理、上传中、解析中、完成、失败状态；用可访问进度条表示进度，并给失败项重试/取消入口。 | 状态变化可在本地演示；刷新后清空，并明确注明尚未接入真实存储。 |
| 周五 / 85 | 手动整理无文件、合法文件、超限、错误类型、重复选择、取消和键盘操作的验收表；根据结果改文案。 | `docs/design/file-import-decisions.md` 记录验收结果和未解决项。 |
| 周一 / 86 | 在 `packages/database/src/schema/` 设计 `fileAsset` 元数据：ownerId、随机 storageKey、展示名、检测 MIME、字节数、checksum、状态、时间；不把二进制放进 PostgreSQL。 | schema/ER 草图标出 owner 外键、唯一键和索引理由。 |
| 周二 / 87 | 在 `servers/ingestion-service/` 设计 StorageAdapter；先用仓库外的私有本地目录做开发实现接口，再记录生产环境如何换成 S3 兼容对象存储。 | API/解析逻辑不依赖某个存储厂商；静态文件目录不暴露在 Web root。 |
| 周三 / 88 | 在 `servers/api-gateway/` 写上传接口契约：申请上传、确认上传、查询状态、删除；逐一写身份校验、owner 校验、允许类型、最大大小与错误码。 | `docs/api-examples.md` 有契约和 400/401/403/413/415/404 样例。 |
| 周四 / 89 | 为上传确认设计服务端检测：规范化扩展名、检查文件签名/实际内容、重新计算大小和 checksum、生成随机 storageKey；浏览器 MIME 只作提示。 | 改后缀、伪造 Content-Type、超限、路径穿越文件名均有拒绝规则。 |
| 周五 / 90 | 定义导入任务状态机和幂等策略；在 `servers/ingestion-service/` 做一个虚构任务从 queued → processing → succeeded/failed 的最小流程。 | 重复确认不会重复创建 chunks；失败可重试且状态可查。 |
| 周一 / 91 | 在 ingestion service 写 Markdown/TXT parser；移除控制字符但保留段落、标题、行号；Markdown 输出按纯文本安全展示。 | 样例解析结果保留标题和段落定位，不执行 HTML/脚本。 |
| 周二 / 92 | 选择并核对当前 PDF 解析方案（先做依赖/许可证/维护状态记录）；抽取可选中文本与页码，限制页数、耗时和内存。 | 两份虚构 PDF 有文字/页码结果；加密、空白扫描件进入清晰的“不支持/待 OCR”状态；用本地开发服务器验证，PDF.js Worker 不支持直接从 `file://` 页面加载。 |
| 周三 / 93 | 为图片和扫描 PDF 定义 OCR/视觉 adapter；先用虚构图片比较识别结果，记录语言、准确性、耗时与费用；设计用户授权后才调用外部模型的开关。 | 外部处理前有清楚授权状态；失败/低置信度结果不伪装成已成功解析。 |
| 周四 / 94 | 把 parser 输出转成带 `fileId/page/section/offset` 的 chunks，接入已有关键词/RAG 检索；实现删除时清理衍生数据的任务清单。 | 搜索结果可以回到具体文件页码/段落；删除清单覆盖原文件、文本、向量和缓存。 |
| 周五 / 95 | 按验收表跑完整流程：上传、状态查询、解析、检索引用、删除；补跨用户访问、伪 MIME、错误类型、超限和失败重试检查。 | `docs/ingestion/file-import-v1.md` 写明通过项、失败项、文件限制、架构图和下一步。 |

## 完成标准

完成 16 周第一阶段作品集目标时，至少满足：

- 新环境按文档可以启动；主要用户流程可现场演示。
- 用户能管理自己的知识条目并检索；AI 答案展示可打开的来源，证据不足时会说明。
- 评测集和基线报告可重复运行；至少比较过一种检索改进，并如实报告结果。
- 只读 Agent 工具受输入校验、身份边界、步数和超时限制；Agent 轨迹可用于调试。
- 有数据与安全边界说明、架构图、关键设计取舍、已知限制和演示材料。
- 所有涉及模型、检索、Agent 的效果声明都能由仓库里的样例或评测证据支持。

## 目标能力地图（目录可变，能力目标不变）

每天做完任务时，用下面的能力地图判断自己是否在积累可迁移技能。`practices/` 仅用于隔离实验；成熟实现进入产品对应层，避免让练习目录变成新的永久架构。

| 能力 | 至少要掌握到什么程度 | 主要练习/产品落点 | 可展示证据 |
| --- | --- | --- | --- |
| TypeScript 与异步 | 类型边界、Promise、错误传播、模块和 schema 校验 | `practices/base/`、API DTO | 边界案例和类型设计说明 |
| HTTP/API | REST 资源建模、状态码、分页、过滤、版本/兼容意识 | `servers/api-gateway/`、`practices/backend/` | API 示例、错误响应、分页验证 |
| 数据建模 | 关系、索引、外键、迁移、事务、软/硬删除取舍 | `packages/database/` | ER 图、迁移、查询理由 |
| 认证与授权 | session 验证、服务端 owner 过滤、越权测试、最小权限 | `apps/web/`、`servers/` | 双用户权限矩阵和拒绝案例 |
| 后端可靠性 | 幂等、超时、重试、限流、缓存失效、后台任务、故障恢复 | `practices/backend/` 后整合服务 | failure modes、重放/超时验证 |
| 测试与交付 | 单元/集成/API 回归、CI、容器、健康检查、迁移/回滚 | 全仓与部署配置 | 新环境启动说明及检查结果 |
| 文档摄取与上传 | 图片/PDF/Markdown/TXT 白名单、私有存储、异步解析、OCR、来源定位、失败重试与删除 | `servers/ingestion-service/`、API、数据库 → RAG | 虚构文件集、导入状态、来源引用、权限/类型/大小拒绝记录 |
| 检索与 RAG | chunk、embedding、向量/关键词/混合检索、重排、引用、拒答 | `practices/rag/` → 检索服务/模块 | 版本化数据集与 Recall/MRR 报告 |
| LLM 应用 | provider 抽象、结构化输出、上下文预算、模型错误/成本处理 | `practices/llmops/`、问答 API | 一次模型调用轨迹和 schema 失败案例 |
| 评测 | 离线数据集、检索/答案/引用分项指标、人工校准、回归门槛 | `practices/evals/` → CI | 改进前后对照和失败案例 |
| Agent/工具 | 先判断是否需要 Agent；工具 schema、权限、步数/时间预算、轨迹 | `practices/agent/` | 直接 RAG 与 Agent 的质量/成本对照 |
| 安全与隐私 | 提示注入、越权、敏感日志、密钥、数据删除和保留边界 | `docs/security/`、API/检索边界 | 威胁案例、权限验证、删除清单 |
| 可观测与成本 | request/trace id、延迟/错误率、token/成本预算、故障定位 | `practices/llmops/` → API | 一条可追踪请求、成本/延迟报告 |
| 协议与互操作 | MCP server/client 概念、工具描述、输入校验、授权策略 | `practices/mcp/` | 只读工具 demo 与协议说明 |
| 产品交付与沟通 | 用户流程、易用错误状态、架构图、取舍说明、演示和简历证据 | `apps/web/`、`docs/` | 可复现 demo、ADR、评测报告、面试讲解 |

**每周新增能力的规则：**先写一行“本周要解决的问题”；如果现有目录无法清楚容纳，就新增 `practices/<能力名>/`，只做最小独立实验；周末留下结论、指标、限制及是否整合的决定。仅仅新建目录或安装框架不算完成能力。

## 这条路线覆盖的当前 AI 工程重点

计划采用对模型和框架相对不敏感的能力作为主线：RAG 数据质量与混合检索、结构化输出和工具调用、工作流/Agent 的边界、可重复评测、可观测性、权限与提示注入防护、延迟/成本控制及端到端产品交付。框架 API 和模型会变化，所以每次学习新能力都先核对其官方文档与当前版本，并用项目评测验证是否值得采用。

可用下列一手资料作为每周阅读入口，按需阅读对应章节，不需要一次读完：

- [OpenAI API 文档：Responses、工具与 Agents SDK](https://platform.openai.com/docs/overview)
- [OpenAI 文档：评测指南](https://platform.openai.com/docs/guides/evals)
- [Anthropic 文档：工具使用](https://docs.anthropic.com/en/docs/agents-and-tools/tool-use/overview)
- [Anthropic 文档：提示注入防护](https://docs.anthropic.com/en/docs/test-and-evaluate/strengthen-guardrails/mitigate-jailbreaks)
- [LangChain 文档：检索与 RAG](https://docs.langchain.com/oss/javascript/langchain/retrieval)
- [OWASP：File Upload Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html)
- [Mozilla PDF.js：Getting Started](https://mozilla.github.io/pdf.js/getting_started/)
- [Stanford AI Index 2026：就业与技能章节](https://hai.stanford.edu/ai-index/2026-ai-index-report)
- [LangChain：State of AI Agents 2026 调研](https://www.langchain.com/state-of-agent-engineering)

## 16 周后的进阶方向

完成主线后，按目标岗位和兴趣选一条深入，不要求全部并行：多模态文档（OCR/表格/图片）、增量索引与大型文档处理、生产级消息队列、向量数据库索引调优、模型路由与本地推理、线上反馈评测、MCP 认证与更细的工具授权、云上部署和成本优化。每个进阶方向先写用户价值、评测方式和停止条件，再开独立 practice 或产品任务。
