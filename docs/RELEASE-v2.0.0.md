# v2.0.0 · 适配 DSH 0.4.x

本版将手动压缩按钮适配到 DeepSeek Harness **0.4.x**，同步新版本的 Cordis 注入约定和原生浮窗定位方式。
仍是纯插件安装，不需要重新构建 DSH，也不修改安装包。

## 安装

在 DSH **插件 → 添加插件** 中使用 npm 包：

```text
dsh-manual-compact-button@2.0.0
```

包页面：[npm](https://www.npmjs.com/package/dsh-manual-compact-button)。
DSH `0.3.x` 用户请继续使用插件 `1.1.x`，不要升级到本版。

也可下载 Release 中的 `dsh-manual-compact-button-2.0.0.zip`，解压到固定目录后，
在 **插件 → 添加插件** 中选择包含 `package.json` 的目录并启用。
`.tgz` 包可解压后选择其中的 `package` 目录。本地安装链接该目录，请保留它。

## 本版变更

- **适配整个 0.4.x**：`engines.dsh` 为 `>=0.4.0-0 <0.5.0-0`，接受 0.4.0 的各预发布与正式版、
  后续 0.4.x 补丁版本的预发布与正式版，并排除 0.5.x；不再声明支持 0.3.x。
- **迁移 Cordis 服务键**：Client 注入由 `remote.commands` 改为 `remote:commands`；
  调用仍使用 `ctx.remote.commands.execute(sessionId, '/compact', [])`，不增加参数或替代压缩实现。
- **同步原生浮窗定位**：采用 DSH 0.4 的 `position-area: top span-right`、`flip-block`
  和窗口、高容器、视口回退规则，沿用菜单材质、圆角、阴影、主题色与无障碍交互。
- **保留既有功能**：官方 `/compact`、上下文同源读数、草稿不变、进度与重复提交保护、关闭浮窗后保留忙状态、
  中英界面、键盘操作、读屏状态和减少动态效果支持。

## 兼容性与验证

- 声明范围：`>=0.4.0-0 <0.5.0-0`；使用 DSH 相同的
  `semver.satisfies(..., { includePrerelease: true })` 语义核对各预发布、正式版与 0.5.x 边界。
- 实机运行：DSH 桌面版 `0.4.0-alpha.1`，插件兼容性检查通过，Client HMR 重载后插槽注册活跃。
- 自动检查：JavaScript 语法检查、9 项静态契约测试与打包清单检查通过。
- 尚未验证：尚未发布的未来 0.4.x 版本、真实压缩完成路径、暗色实显及读屏动态验收。

## 已知条件

- 压缩按钮依赖配置中启用官方 `/compact` 命令及其压缩后端。若当前配置未启用它们，
  按钮仍只调用官方接口，不会在后台偷偷启用压缩功能。
- 隐藏原生重复读数依赖当前 composer dock 结构。若后续 0.4.x 改了该结构，需要再适配。
- 本插件不是 DeepSeek 或 Microsoft 官方产品；Copilot 仅用于描述设计参考。

许可证为 MIT，第三方版权说明与校验文件随发行包提供。
