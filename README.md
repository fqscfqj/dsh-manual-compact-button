# DSH 手动压缩上下文

[![Release](https://img.shields.io/github/v/release/fqscfqj/dsh-manual-compact-button)](https://github.com/fqscfqj/dsh-manual-compact-button/releases)
[![Checks](https://github.com/fqscfqj/dsh-manual-compact-button/actions/workflows/check.yml/badge.svg)](https://github.com/fqscfqj/dsh-manual-compact-button/actions/workflows/check.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

为 [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) 的上下文用量浮窗增加
Copilot 风格的 **压缩对话** 按钮。**纯插件，无需修改安装包或重新构建 DSH。**

点击输入框下方的上下文百分比，打开浮窗后即可手动压缩；功能直接复用官方 `/compact`。

## 功能

- **原生风格**：沿用当前 DSH 的浮窗宽度、内边距、圆角、菜单材质、阴影、字体、色条和定位规则。
- **官方压缩**：执行 `/compact`，不实现另一套摘要算法，不添加自动压缩策略。
- **草稿不变**：不提交普通消息、不清空输入内容或附件。
- **执行反馈**：显示进度并防止重复点击；关闭浮窗后仍保留进行中状态。压缩结果和错误由主界面会话呈现，浮窗不再重复显示。
- **可访问性**：键盘打开可进入按钮，Escape 关闭并返回触发器；有常驻读屏状态提示及减少动态效果支持。
- **中英界面**：插件按钮和提示有中文、英文文案，使用 DSH 主题变量适配亮暗主题。

## 安装

### 从 npm 安装（推荐）

正式版 `2.0.1` 已在 npm 上线，`latest` 指向该版本。`0.0.0-stage` 只是首次发布时由 npm 创建的占位包，请勿安装。
DSH `0.3.x` 用户请继续使用 `1.1.x`；`2.0.0` 起适配并声明支持 DSH `0.4.x`，`2.0.1` 修复 DSH `0.4.1` 的会话快照兼容并继续兼容 `0.4.0`。

在 DSH **插件 → 添加插件** 中，使用 npm 包名安装：

```text
dsh-manual-compact-button@2.0.1
```

填写以上固定版本，或使用 `dsh-manual-compact-button` 获取最新版，然后启用 **手动压缩上下文**。
包页面：[npm](https://www.npmjs.com/package/dsh-manual-compact-button)。不要只在任意目录执行
`npm install`：插件必须通过 DSH 的插件管理器安装到当前配置中。

### 下载 Release

1. 打开 [Releases](https://github.com/fqscfqj/dsh-manual-compact-button/releases/latest)，下载 `dsh-manual-compact-button-2.0.1.zip`。
2. 解压到固定目录，确认该目录包含 `package.json`、`client.js` 和 `cordis.patch.yml`。
3. 在 DSH 中打开 **插件 → 添加插件**，选择解压后的插件目录，启用 **手动压缩上下文**。
4. 回到会话，点击输入框下方的上下文百分比。

本插件不需要运行 `npm install`。本地目录安装会链接该目录，请不要安装后删除或移动它。

### 从 GitHub 克隆

```sh
git clone https://github.com/fqscfqj/dsh-manual-compact-button.git
```

然后在 DSH 的 **插件 → 添加插件** 中选择克隆目录。

### 更新与卸载

- npm 安装：通过 DSH 插件管理器更新到所需版本，再重新启用插件。
- Git 安装：在插件目录运行 `git pull --ff-only`，然后在 DSH 插件页重新启用插件，以触发重新加载。
- ZIP 安装：下载新版本并解压到新目录，移除旧插件后安装新目录；保留原目录，直到旧插件移除完成。
- 禁用或移除插件后，原生上下文读数及浮窗自动恢复，不需要还原 DSH 安装文件。
- 如果当前页面仍显示旧版本，刷新页面或重启 DSH；**不需要重新构建 DSH**。

## 使用

1. 打开已有会话，等待智能体停止运行。
2. 点击上下文百分比，查看系统提示词、工具定义、对话消息的用量。
3. 点击浮窗底部 **压缩对话**。
4. 等待官方压缩完成，结果和错误在主界面会话中查看。压缩中关闭浮窗不会撤销操作，百分比旁的小圆点仍提示正在压缩。

| 状态 | 行为 |
| --- | --- |
| 会话空闲且可写 | 可点击按钮 |
| 智能体运行中或有待发送请求 | 按钮不可执行，显示“会话空闲时可压缩” |
| 压缩执行中 | 显示进度，阻止重复提交 |
| 会话未就绪、已移除、子智能体或只读 | 不允许执行 |
| 没有可压缩历史 | 不改动上下文，由主界面显示官方结果 |
| 命令缺失、传输或压缩失败 | 不改动上下文，由主界面显示官方错误 |

官方 `/compact` 会摘要并替换适合压缩的较早历史，保留近期内容。摘要可能调用当前模型并产生费用；
它不是删除整个会话，也不保证每次都能降低 token 用量。浮窗不展示官方返回的结果文本，
压缩数量、结果和错误都以主界面会话消息为准。

## 兼容性与实现

- 包声明兼容范围：`>=0.4.0-0 <0.5.0-0`，按 DSH 的语义化版本判定覆盖整个 `0.4.x` 系列，包括 `0.4.0` 的 alpha、beta、rc 以及后续 0.4 补丁版本的预发布和正式版；不包含 `0.3.x` 或 `0.5.x`。
- 兼容 DSH `0.4.1` 的会话快照：优先读取 `inbox.hasUnsettled`；在 `0.4.0` 上回退读取旧的 `pendingSubmissions`。
- 当前实际核对版本：**DSH `0.4.1-alpha.1`**（同时保留对 `0.4.0` 的兼容读取）。范围声明不等于对尚未发布版本做过实机测试。
- 适用于 DSH 桌面版和提供相同 Client 插槽、投影、菜单主题与 CSS 锚点定位支持的 Web GUI。
- 依赖会话中的官方 `/compact` 命令；插件不会擅自启用其他压缩后端。

发行版原生上下文浮窗没有按钮子插槽，因此插件在官方 `conversation.composer.dock` 扩展位
呈现同样式浮窗。数据读取同源 `contextPressure`、`contextBreakdown` 投影，不重新估算 token。
仅当插件读数存在时，一条局部 CSS 规则隐藏原生重复读数；禁用后该规则随插件卸载。
浮窗采用 DSH 0.4 原生上下文浮窗的 `position-area: top span-right`、`flip-block` 及窗口、高容器、视口回退规则。

不替换输入框，不通过 DOM 扫描或写入来拼接宿主面板，不修改 DSH 源码、安装包或会话日志格式。
实际压缩使用：

```js
ctx.remote.commands.execute(sessionId, '/compact', [])
```

### 已知限制

- 隐藏重复读数的 CSS 仍依赖 `data-composer-dock` 与末尾原生 `span` 结构；该结构已在 0.4.1-alpha.1 源码中核对，但未发布的新 0.4.x 若改变接口或 DOM，仍可能需要后续适配。
- 触发器悬停提示采用系统 `title`，不是原生 DSH Tooltip；主体浮窗使用相同菜单样式。
- 关闭浮窗后的操作状态在当前页面内保留；刷新页面会清空插件的临时状态，实际命令历史仍由 DSH 管理。
- `0.4.1-alpha.1` 已确认插件通过兼容性检查、Client 槽位活跃，上下文浮窗正常显示“压缩对话”按钮；真实压缩完成路径、暗色实显及读屏行为尚未完整动态验收。
- 本插件不是 DeepSeek 或 Microsoft 官方产品；Copilot 仅用于描述按钮设计参考。

## 常见问题

**重启后没有按钮？**

检查插件是否启用、安装目录是否仍存在，以及是否使用最新 Release。此版本不依赖任何源码补丁或新插槽。
按钮需要模型已报告上下文容量；尚无上下文读数的新会话不会显示浮窗。

**为什么按钮一直灰色？**

先等待智能体停止和待发送请求结束，查看按钮下的说明。插件不会抢占正在进行的模型请求。

**出现两个百分比、样式异常或升级后无法打开？**

先禁用插件恢复原生浮窗，再提交 Issue，附上 DSH 版本、插件版本和已脱敏截图。不要上传令牌、完整会话日志或个人信息。

## 开发与验证

Node.js 22 或更新版本即可。运行时无第三方依赖及构建步骤；测试使用 `semver` 开发依赖：

```sh
npm ci
npm run check
npm test
npm pack --dry-run
```

目前有 10 项静态契约测试，覆盖官方接口、0.4 注入键、0.4.1 会话快照兼容、原生样式与定位参数、资源、主题、键盘/状态标记、结果文案约束、清理约束，以及整个 0.4.x 系列的兼容范围。
这些测试不等同于真实浏览器交互测试。GitHub Actions 在推送、拉取请求和版本标签时执行检查。

| 文件 | 用途 |
| --- | --- |
| `client.js` | Client 插槽、原生风格浮窗和压缩按钮 |
| `index.js` | 无额外业务逻辑的 Host 入口 |
| `cordis.patch.yml` | 插件注册补丁 |
| `locale/` | 插件管理页中英文元数据 |
| `test/` | 静态契约测试 |

欢迎通过 [Issues](https://github.com/fqscfqj/dsh-manual-compact-button/issues) 报告问题，或提交 Pull Request。
版本变化见 [CHANGELOG](CHANGELOG.md)。

## 许可证与致谢

[MIT](LICENSE)。原生 ContextMeter 的样式与呈现逻辑参考自 DeepSeek Harness（Copyright © 2026 DeepSeek），
其 MIT 版权声明随本项目保留。插件图标为本项目原创。详见 [NOTICE](NOTICE)。

---

## English summary

A plugin-only manual context compaction button for DeepSeek Harness. It matches the current context usage popover
and adds a Copilot-style **Compact conversation** action. No DSH rebuild or installation-file patch is required.

Install `dsh-manual-compact-button@2.0.1` (or `dsh-manual-compact-button` for latest) through the DSH plugin manager.
Version `2.0.1` is live; `0.0.0-stage` is only npm's initial placeholder and should not be installed.
DSH `0.3.x` users should stay on `1.1.x`. Version `2.0.1` fixes DSH `0.4.1` snapshot compatibility and keeps `0.4.0` working.
The package is available on [npm](https://www.npmjs.com/package/dsh-manual-compact-button).
Alternatively, download the ZIP from [Releases](https://github.com/fqscfqj/dsh-manual-compact-button/releases/latest), extract it to a
permanent directory, and select that directory in **Plugins → Add plugin**. Keep the directory after installation.
Open a conversation, wait until it is idle, click the context percentage, then click **Compact conversation**.

The action calls the official `/compact` command, preserves the draft, shows progress while running, and does not add
automatic compaction. The popover keeps no result text; outcomes and errors stay in the main conversation. Verified
against DSH `0.4.1-alpha.1`, where the popover and compact button are visible. Version `2.0.1` reads the new
`inbox.hasUnsettled` snapshot field with a `pendingSubmissions` fallback for `0.4.0`. Its `engines.dsh` range covers every `0.4.x` prerelease and stable release and excludes
`0.3.x` and `0.5.x`. Static tests and live plugin registration on the light theme have been checked; complete UI
interaction, dynamic compaction and dark-theme audits remain pending.
