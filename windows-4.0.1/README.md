# GitHub Desktop 4.0.1 简体中文补丁 · Windows

本目录用于给已经安装的 Windows 官方版添加简体中文界面。译文来自 [zetaloop/desktop 的 l10n 分支](https://github.com/zetaloop/desktop/tree/d28f9aa61997d91f53fd85579b5e7bb18cdeffbe)，并补充了工作树、账号、Copilot 等 4.0.1 界面。保留原项目的 MIT 许可，见 LICENSE。此补丁未经 GitHub 官方发布或签名。

## 如何使用

1. 确认已安装 Node.js（测试版本 26.13.0）与 Windows 官方版 GitHub Desktop 4.0.1。下载本目录的所有文件，保持在同一个文件夹内。若下载的是压缩包，请先全部解压。
2. 退出 GitHub Desktop。双击 install.cmd 安装中文，或双击 restore.cmd 恢复英文。操作成功后重新打开客户端。
3. 也可以在此目录运行 `node patch.cjs check` 检查当前文件、版本及补丁。安装和还原分别使用 `node patch.cjs install` 和 `node patch.cjs restore`。

仅匹配固定版本与原文件 SHA-256。备份保存在 `%LOCALAPPDATA%\DesktopZhBackup\4.0.1`，还原前请保留。工具离线运行，只修改 `%LOCALAPPDATA%\GitHubDesktop\app-4.0.1\resources\app` 下的 main.js、renderer.js、crash.js，不改仓库、Git 配置或自动更新地址。不同构建、备份损坏或文件不匹配会停止。新版安装后界面可能恢复英文，切勿强行套用旧补丁。

## 分支

本 Fork 保留 l10n 为默认分支，与原作者的 l10n 对齐。可在 GitHub 上选择 l10n 后使用“同步复刻”。main 分支保存本目录的补丁，根目录的源码仍为上游社区版本。更新上游后请单独检查兼容性。

## 验证及限制

通过本机 4.0.1 自带的源映射定位界面字符串，按原始 JavaScript 字符位置应用增量替换。zh-CN.json 中每项包含起点、终点及替换文本。修改前后均进行哈希校验。可使用 Node.js 内置模块验证，无需安装第三方依赖。

已在副本验证安装、重复安装、还原后逐字节比对、版本错误及文件被修改时拒绝写入。已在 Windows 官方版验证启动、主菜单、仓库列表及首页入口。此补丁没有覆盖所有动态提示、时间格式、开发者工具、Git 原始报错和协议原文。涉及删除或强制推送时请核对具体目标和提示。
