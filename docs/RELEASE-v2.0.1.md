# v2.0.1 · 适配 DSH 0.4.1 会话快照

本版修复手动压缩按钮在 DeepSeek Harness **0.4.1** 上失效的问题，继续兼容 DSH 0.4.0 与 0.4.x 全系列。
仍是纯插件安装，不需要重新构建 DSH，也不修改安装包。

## 安装

在 DSH **插件 → 添加插件** 中使用 npm 包：

```text
dsh-manual-compact-button@2.0.1
```

包页面：[npm](https://www.npmjs.com/package/dsh-manual-compact-button)。
DSH `0.3.x` 用户请继续使用插件 `1.1.x`，不要升级到本版。

也可下载 Release 中的 `dsh-manual-compact-button-2.0.1.zip`，解压到固定目录后，
在 **插件 → 添加插件** 中选择包含 `package.json` 的目录并启用。
`.tgz` 包可解压后选择其中的 `package` 目录。本地安装链接该目录，请保留它。

## 本版变更

- **修复 0.4.1 上浮窗与按钮消失**：DSH 0.4.1 的 `SessionSnapshot` 用对账后的
  `inbox.hasUnsettled` 取代 `pendingSubmissions`。插件改为优先读取 `inbox.hasUnsettled`，
  并保留 `pendingSubmissions` 回退，使 0.4.0 与 0.4.1 都能正常显示。
- **核对原生接口**：确认 0.4.1-alpha.1 的原生上下文浮窗样式、`conversation.composer.dock` 插槽与 `/compact` 调用没有其他破坏性变化。
- **测试**：新增第 10 项静态契约测试，约束新的快照读取方式，并防止再次直接访问已移除的 `pendingSubmissions.length`。
- **保留既有功能**：官方 `/compact`、上下文同源读数、草稿不变、进度与重复提交保护、关闭浮窗后保留忙状态、
  中英界面、键盘操作、读屏状态和减少动态效果支持。

## 兼容性与验证

- 声明范围：`>=0.4.0-0 <0.5.0-0`；使用 DSH 相同的 `semver.satisfies(..., { includePrerelease: true })` 语义核对各预发布、正式版与 0.5.x 边界。
- 实机运行：DSH 桌面版 `0.4.1-alpha.1`，通过插件管理器加载 `2.0.1` 后 Client `conversation.composer.dock` 槽位活跃，
  上下文浮窗正常显示“压缩对话”按钮及会话运行中的“会话空闲时可压缩”提示。
- 自动检查：JavaScript 语法检查、10 项静态契约测试与打包清单检查通过。
- 尚未验证：真实压缩完成路径（需要空闲会话）、暗色实显及读屏动态验收。

## 已知条件

- 压缩按钮依赖配置中启用官方 `/compact` 命令及其压缩后端。若当前配置未启用它们，
  按钮仍只调用官方接口，不会在后台偷偷启用压缩功能。
- 隐藏原生重复读数依赖当前 composer dock 结构。若后续 0.4.x 改了该结构，需要再适配。
- 本插件不是 DeepSeek 或 Microsoft 官方产品；Copilot 仅用于描述设计参考。

许可证为 MIT，第三方版权说明与校验文件随发行包提供。
