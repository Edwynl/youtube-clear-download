# YouTube Clear 下载站发布步骤

这个文件夹是一个静态网站，当前正式托管在 Vercel。

安装包不放在静态网站里，统一放到 GitHub Release 或对象存储。网站下载按钮只链接到公开下载地址。

iPhone / iPad 的 Scriptable 脚本放在 `ios/` 目录，会随静态网站公开发布，用户可以在网页里打开或复制代码。

网站支持中文 / English 切换。PayPal 支持按钮在 `app.js` 里配置，不要把 PayPal Secret 或任何 API 密钥写进前端。

当前公开下载页：

```text
https://youtube-clear-download.vercel.app/
```

## 本地预览

直接双击打开：

```text
download-site/index.html
```

或者在项目根目录运行：

```powershell
python -m http.server 8080 -d download-site
```

然后打开：

```text
http://localhost:8080
```

## 发布新版

1. 修改项目代码。
2. 更新 `package.json` 里的 `version`。
3. 运行：

```bash
npm run build
```

4. 创建 GitHub Release，并上传新版安装包。
5. 复制 GitHub Release 里的安装包公开下载地址。
6. 修改 `download-site/app.js` 里的 `version`、`fileName`、`downloadUrl`、`fileSize` 和 `sha256`。
7. 修改 `download-site/index.html` 里出现的安装包文件名、版本号和 PowerShell 校验命令。
8. 如果 iOS 脚本有更新，同步 `download-site/ios/` 里的脚本文件。
9. 上传整个 `download-site` 文件夹。

## 配置 PayPal 支持按钮

在 `download-site/app.js` 里修改：

```js
paypalSupportUrl: ''
```

填入你的公开 PayPal 收款链接，例如：

```js
paypalSupportUrl: 'https://www.paypal.com/paypalme/yourname/5AUD'
```

只填写公开付款链接。不要填写 PayPal Client Secret、API Secret、账户密码或任何私密 Token。

## 部署到 Vercel

公开下载仓库：

```text
https://github.com/Edwynl/youtube-clear-download
```

Vercel 项目：

```text
youtube-clear-download
```

生产部署：

```powershell
vercel deploy --prod --scope luoedwyn-3922s-projects
```

部署完成后的稳定地址：

```text
https://youtube-clear-download.vercel.app/
```

## 创建 GitHub Release

```powershell
gh release create v2.3.1 ".\release\YouTube Clear-Setup-2.3.1.exe" --repo Edwynl/youtube-clear-download --title "YouTube Clear v2.3.1" --notes "Windows 安装包发布。"
```

创建完成后查看公开下载地址：

```powershell
gh release view v2.3.1 --repo Edwynl/youtube-clear-download --json assets,url
```

## 生成 SHA256

```powershell
Get-FileHash ".\release\YouTube Clear-Setup-2.3.0.exe" -Algorithm SHA256
```

把输出的 `Hash` 填进 `download-site/app.js`。

## 当前 v2.3.0 下载地址

```text
https://github.com/Edwynl/youtube-clear-download/releases/download/v2.3.0/YouTube.Clear-Setup-2.3.0.exe
```
