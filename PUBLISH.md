# YouTube Clear 下载站发布步骤

这个文件夹是一个静态网站，当前正式托管在 Vercel。

安装包不放在静态网站里，统一放到 GitHub Release 或对象存储。网站下载按钮只链接到公开下载地址。

iPhone / iPad 的 Scriptable 脚本放在 `ios/` 目录，会随静态网站公开发布，用户可以在网页里打开或复制代码。

网站支持中文 / English 切换。Windows 安装包下载由 PayPal Checkout 解锁，不要把 PayPal Secret 或任何 API 密钥写进前端。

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

## 配置 PayPal 付款后下载

在 PayPal Developer 创建 App，然后把下面环境变量加到 Vercel 项目 `youtube-clear-download`：

```text
PAYPAL_ENV=sandbox
PAYPAL_CLIENT_ID=你的 PayPal Client ID
PAYPAL_CLIENT_SECRET=你的 PayPal Client Secret
PAYPAL_CURRENCY=AUD
PAYPAL_AMOUNT=5.00
PAYPAL_ITEM_NAME=YouTube Clear Windows Installer
DOWNLOAD_URL=https://github.com/Edwynl/youtube-clear-download/releases/download/v2.3.0/YouTube.Clear-Setup-2.3.0.exe
DOWNLOAD_TOKEN_SECRET=生成一串至少 32 位的随机字符串
```

测试通过后，把 `PAYPAL_ENV` 改成：

```text
PAYPAL_ENV=live
```

`PAYPAL_CLIENT_SECRET`、`DOWNLOAD_TOKEN_SECRET` 只能放在 Vercel 环境变量里，不能写进 `app.js`、HTML 或公开仓库。

当前 `DOWNLOAD_URL` 仍然指向公开 GitHub Release。这样可以实现“网站按钮付款后解锁”，但懂技术的人仍可能绕过网页直接访问 Release 链接。若要强保护，应把安装包放到私有对象存储，并让 `/api/download` 返回短期签名链接。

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
