# 更新日志

## 2.0.1 - 2026-12-30

### 修正

- 修复 DSH `0.4.1` 上上下文浮窗与压缩按钮不显示的问题：`SessionSnapshot` 已用对账后的 `inbox.hasUnsettled` 取代 `pendingSubmissions`，插件改为优先读取 `inbox.hasUnsettled`，并保留 `pendingSubmissions` 回退以继续兼容 `0.4.0`。
- 新增第 10 项契约测试，约束新的会话快照读取方式，并禁止再次直接访问已移除的 `pendingSubmissions.length`。

### 验证范围

- DSH `0.4.1-alpha.1`：通过插件管理器加载 `2.0.1` 后，Client `conversation.composer.dock` 槽位处于活跃状态，上下文浮窗显示“压缩对话”按钮及会话运行中的“会话空闲时可压缩”提示。
- `npm run check`、10 项契约测试与 `npm pack --dry-run` 通过。

## 2.0.0 - 2026-12-24

### 变更

- 适配 DSH `0.4.x`：将 Cordis 关联子服务的注入键从 `remote.commands` 迁移为 `remote:commands`，继续通过 `ctx.remote.commands.execute(sessionId, '/compact', [])` 调用官方无参命令。
- 浮窗定位同步 DSH 0.4 原生上下文浮窗：使用 `position-area: top span-right`、`flip-block`，以及窗口、高容器、视口三组回退规则；继续沿用原生菜单材质、圆角和主题变量。
- `engines.dsh` 改为 `>=0.4.0-0 <0.5.0-0`，在 DSH 的 `includePrerelease` 判定下覆盖全部 0.4.x 预发布与正式版本，并拒绝 0.5.x。本版不再声明支持 0.3.x，0.3.x 用户请继续使用插件 1.1.x。
- 新增 0.4 注入键、定位规则和 SemVer 边界契约测试；测试使用 `semver` 开发依赖，CI 在检查前执行 `npm ci`。运行时仍无第三方依赖，也没有构建步骤。

### 验证范围

- DSH `0.4.0-alpha.1`：插件通过兼容性检查，Client HMR 重载后在 `conversation.composer.dock` 中处于活跃状态。
- `npm run check`、9 项契约测试与 `npm pack --dry-run` 通过。

## 1.1.1 - 2026-12-17

### 变更

- 压缩完成后浮窗不再显示结果文字：成功数量和错误都由主界面会话消息呈现，浮窗只保留进行中进度和不可执行原因。
- 新增第 7 项静态契约测试，约束浮窗不渲染命令结果文案。

## [1.1.0] - 2026-12-16

首次 GitHub 公开发布。

### 新增

- 纯插件方式呈现 DSH 原生风格的上下文用量浮窗，不需要重建 DSH。
- 浮窗底部的 Copilot 风格“压缩对话”按钮，直接执行官方 `/compact`。
- 与官方读数同源的上下文百分比、系统提示词、工具定义及对话消息明细。
- 压缩进度、关闭浮窗后的忙状态标记、结果提示和重复提交保护。
- 中文/英文 UI、键盘打开、Escape 返回、读屏状态区域和减少动态效果支持。
- 6 项静态契约测试、GitHub Actions、MIT 许可证及第三方版权说明。

### 修正

- 移除对未发布 `conversation.context.actions` 插槽和 DSH 源码补丁的依赖。
- 修正上下文标题重复百分号。
- 缩窄隐藏原生重复读数的 CSS 规则，禁用插件后恢复原生显示。

### 验证范围

- DSH `0.3.0-rc.3`：实时 Client 注册、亮色浮窗按钮显示及运行中不可执行提示已确认。
- JavaScript 语法检查和 6 项静态测试通过。
- 真实压缩完成路径、暗色实显和读屏动态验收仍待验证。

[1.1.0]: https://github.com/fqscfqj/dsh-manual-compact-button/releases/tag/v1.1.0
