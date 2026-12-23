# 萨克斯刻意练习

按《刻意练习》思路记录萨克斯练习的单页应用：每个练习项有当前速度和目标速度，连续吹 3 遍按干净的遍数自动提速 / 保持 / 退速。内置节拍器、录音，可以装到手机桌面。

## 部署到 GitHub Pages

1. 在 GitHub 新建一个公开仓库，例如 `Deliberate-Practice`
2. 点 “uploading an existing file”，把这个文件夹里的所有文件拖进去，Commit
3. 仓库 Settings → Pages → Build and deployment：Source 选 “Deploy from a branch”，Branch 选 `main` / `(root)`，Save
4. 一两分钟后打开 `https://你的用户名.github.io/Deliberate-Practice/`

## 数据存在哪

- 练习记录：存在当前设备的浏览器里；在「练习项」页连接 GitHub 令牌（只需 gist 权限）后，会同步到你账号下的一个私密 Gist，手机和电脑共用
- 录音：只存在录音的那台设备上，可以点「保存」导出成文件
- 这个仓库里只有程序和默认练习项，没有你的练习记录

## 音程听辨（`ear/`）

听两个音，判断上行音程，分通勤和在家两种模式。打开 `https://howardguan24.github.io/Deliberate-Practice/ear/`，打开过一次后离线也能练。

- 成绩存在当前设备；连接 GitHub 令牌后，同步到另一个私密 Gist，里面有 `ear-training.json` 和一份说明与进度，可以交给 AI 分析
- 令牌和「萨克斯练习」共用，同一个浏览器只用连一次
- 仓库里没有成绩，也没有令牌
