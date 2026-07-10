const release = {
  version: '2.3.0',
  fileName: 'YouTube.Clear-Setup-2.3.0.exe',
  downloadUrl: 'https://github.com/Edwynl/youtube-clear-download/releases/download/v2.3.0/YouTube.Clear-Setup-2.3.0.exe',
  fileSize: '96.9 MB',
  sha256: '4C1D4AA2E3FC17FD95FC1A89243BD1AE182E4B4EA979782D8BCD5A2D98EEE57B',
  // Replace this with your real PayPal.me or PayPal hosted button URL.
  // Example: 'https://www.paypal.com/paypalme/yourname/5AUD'
  paypalSupportUrl: 'https://paypal.me/edwynluo'
};

const translations = {
  zh: {
    title: 'YouTube Clear 下载',
    navDownload: '下载',
    navSupport: '支持',
    navInstall: '安装',
    navVerify: '校验',
    heroEyebrow: 'Windows 桌面版',
    heroText: 'Windows 桌面版和 iPhone Scriptable 版集中下载，支持登录账号、页面清理和播放体验优化。',
    downloadWindows: '下载 Windows 安装包',
    iphoneInstall: 'iPhone 安装',
    supportDeveloper: '支持开发者',
    factVersion: '版本',
    factPlatform: '平台',
    factSize: '大小',
    featureLoginTitle: '可登录',
    featureLoginText: '使用你自己的 YouTube 账号，保留订阅、推荐和播放记录。',
    featureCleanTitle: '三层清理',
    featureCleanText: '网络请求拦截、页面广告隐藏、播放器广告兜底跳过。',
    featureInstallTitle: '独立安装',
    featureInstallText: '用户不需要安装 Node.js，也不需要接触源码或命令行。',
    iosTitle: '手机端使用 Scriptable 安装',
    iosIntro: 'iOS 版不是 App Store 应用，而是在 Scriptable 里运行的脚本。先安装 Scriptable，再复制下面的脚本代码。',
    youtubeScriptTitle: '视频版脚本',
    youtubeScriptText: '打开移动版 YouTube，适合看视频和登录账号使用。',
    musicScriptTitle: '音乐版脚本',
    musicScriptText: '打开 YouTube Music 网页版，适合音乐播放和锁屏播放场景。',
    openCode: '打开代码',
    copyCode: '复制代码',
    copied: '已复制',
    manualCopy: '请打开代码复制',
    iosStepsTitle: '安装步骤',
    iosStep1: '在 App Store 安装 <strong>Scriptable</strong>。',
    iosStep2: '在本页面点需要的脚本，选择“复制代码”。',
    iosStep3: '打开 Scriptable，点右上角 <strong>+</strong> 新建脚本。',
    iosStep4: '粘贴代码，给脚本命名，例如 <strong>YouTube Clear</strong>。',
    iosStep5: '点运行按钮，首次运行时允许在 Scriptable App 内打开 WebView。',
    iosStep6: '想放到桌面：打开快捷指令，添加 Scriptable 的 <strong>Run Script</strong> 动作，选择脚本，并打开 <strong>Run In App</strong>。',
    iosNote: '<strong>重要：</strong>不要用快捷指令的小窗口运行，必须启用 Scriptable 的 Run In App，否则脚本无法完整注入 WebView。',
    supportTitle: '支持开发者',
    supportText: '如果这个工具帮到了你，可以通过 PayPal 支持后续维护。下载仍然开放，支持完全自愿。',
    supportAmount: '建议支持：A$5 或任意金额',
    paypalButton: '使用 PayPal 支持',
    paypalNotConfigured: 'PayPal 收款链接尚未配置。请在 app.js 里填写你的 PayPal.me 或 PayPal hosted button 链接。',
    paypalReady: '将打开 PayPal 安全付款页面。谢谢你的支持。',
    installEyebrow: '安装步骤',
    installTitle: '下载后这样安装',
    installStep1: '关闭旧版 YouTube Clear。',
    installStep2: '双击 <strong>YouTube.Clear-Setup-2.3.0.exe</strong>。',
    installStep3: 'Windows 如果提示未知发布者，请确认文件来自此下载页。',
    installStep4: '安装完成后，从桌面快捷方式或开始菜单打开。',
    verifyEyebrow: '防篡改校验',
    verifyTitle: '下载后核对 SHA256',
    verifyText: '如果别人转发安装包，先核对下面的 SHA256。只要文件被改过，校验值就会不一样。',
    copy: '复制',
    manualCopyHash: '手动复制',
    updateTitle: '更新方式',
    updateText: '以后有新版时，下载新的安装包并覆盖安装即可。通常不需要卸载旧版，也不需要重新登录。',
    footerTrust: '仅从可信链接下载，避免运行未知来源安装包。'
  },
  en: {
    title: 'YouTube Clear Download',
    navDownload: 'Download',
    navSupport: 'Support',
    navInstall: 'Install',
    navVerify: 'Verify',
    heroEyebrow: 'Windows desktop',
    heroText: 'Download the Windows desktop app and iPhone Scriptable version in one place, with account login, page cleanup, and playback improvements.',
    downloadWindows: 'Download Windows Installer',
    iphoneInstall: 'iPhone Setup',
    supportDeveloper: 'Support Developer',
    factVersion: 'Version',
    factPlatform: 'Platform',
    factSize: 'Size',
    featureLoginTitle: 'Sign in',
    featureLoginText: 'Use your own YouTube account and keep subscriptions, recommendations, and watch history.',
    featureCleanTitle: 'Three-layer cleanup',
    featureCleanText: 'Network blocking, page ad hiding, and player-level fallback skipping.',
    featureInstallTitle: 'Standalone install',
    featureInstallText: 'No Node.js, source files, or command line steps are required for users.',
    iosTitle: 'Install on iPhone with Scriptable',
    iosIntro: 'The iOS version is not an App Store app. It runs inside Scriptable. Install Scriptable first, then copy the script below.',
    youtubeScriptTitle: 'YouTube script',
    youtubeScriptText: 'Opens mobile YouTube. Best for videos and signed-in account usage.',
    musicScriptTitle: 'Music script',
    musicScriptText: 'Opens YouTube Music web. Best for music playback and lock-screen scenarios.',
    openCode: 'Open code',
    copyCode: 'Copy code',
    copied: 'Copied',
    manualCopy: 'Open code to copy',
    iosStepsTitle: 'Setup steps',
    iosStep1: 'Install <strong>Scriptable</strong> from the App Store.',
    iosStep2: 'Choose the script you need on this page and tap “Copy code”.',
    iosStep3: 'Open Scriptable and tap <strong>+</strong> in the top-right corner.',
    iosStep4: 'Paste the code and name the script, for example <strong>YouTube Clear</strong>.',
    iosStep5: 'Tap Run. On first run, allow Scriptable to open the WebView in the app.',
    iosStep6: 'To add it to the Home Screen, create a Shortcut with Scriptable <strong>Run Script</strong>, choose the script, and enable <strong>Run In App</strong>.',
    iosNote: '<strong>Important:</strong> Do not run it in the small Shortcuts window. Enable Scriptable Run In App so the WebView injection works correctly.',
    supportTitle: 'Support the Developer',
    supportText: 'If this tool helps you, you can support future maintenance through PayPal. Downloads remain open, and support is completely optional.',
    supportAmount: 'Suggested support: A$5 or any amount',
    paypalButton: 'Support with PayPal',
    paypalNotConfigured: 'PayPal payment link is not configured yet. Add your PayPal.me or PayPal hosted button URL in app.js.',
    paypalReady: 'This opens PayPal secure checkout. Thank you for the support.',
    installEyebrow: 'Install steps',
    installTitle: 'Install after download',
    installStep1: 'Close the old YouTube Clear app.',
    installStep2: 'Double-click <strong>YouTube.Clear-Setup-2.3.0.exe</strong>.',
    installStep3: 'If Windows warns about an unknown publisher, confirm the file came from this download page.',
    installStep4: 'After installation, open it from the desktop shortcut or Start menu.',
    verifyEyebrow: 'Integrity check',
    verifyTitle: 'Verify SHA256 after download',
    verifyText: 'If someone forwards the installer to you, compare this SHA256 first. If the file was modified, the hash will be different.',
    copy: 'Copy',
    manualCopyHash: 'Copy manually',
    updateTitle: 'Updating',
    updateText: 'When a new version is available, download the new installer and install over the old one. You usually do not need to uninstall or sign in again.',
    footerTrust: 'Download only from trusted links and avoid unknown installers.'
  }
};

const downloadLink = document.getElementById('download-link');
const versionLabel = document.getElementById('version-label');
const sizeLabel = document.getElementById('size-label');
const hashValue = document.getElementById('hash-value');
const copyHashButton = document.getElementById('copy-hash');
const copyScriptButtons = document.querySelectorAll('.copy-script');
const languageButtons = document.querySelectorAll('[data-lang]');
const paypalLink = document.getElementById('paypal-link');
const paypalNote = document.getElementById('paypal-note');

const savedLanguage = localStorage.getItem('ytclear-language');
let currentLanguage = savedLanguage || ((navigator.language || '').toLowerCase().startsWith('zh') ? 'zh' : 'en');
if (!translations[currentLanguage]) currentLanguage = 'zh';

function t(key) {
  return translations[currentLanguage][key] || translations.zh[key] || key;
}

function applyLanguage(language) {
  currentLanguage = translations[language] ? language : 'zh';
  localStorage.setItem('ytclear-language', currentLanguage);
  document.documentElement.lang = currentLanguage === 'zh' ? 'zh-CN' : 'en';
  document.title = t('title');

  document.querySelectorAll('[data-i18n]').forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });
  document.querySelectorAll('[data-i18n-html]').forEach((element) => {
    element.innerHTML = t(element.dataset.i18nHtml);
  });
  languageButtons.forEach((button) => {
    button.classList.toggle('active', button.dataset.lang === currentLanguage);
  });
  configurePayPal();
}

function configureRelease() {
  downloadLink.href = release.downloadUrl;
  versionLabel.textContent = release.version;
  sizeLabel.textContent = release.fileSize;
  hashValue.textContent = release.sha256;
}

function configurePayPal() {
  const hasPayPalUrl = /^https:\/\/(www\.)?paypal\./i.test(release.paypalSupportUrl);
  paypalLink.textContent = t('paypalButton');

  if (hasPayPalUrl) {
    paypalLink.href = release.paypalSupportUrl;
    paypalLink.classList.remove('disabled');
    paypalLink.setAttribute('aria-disabled', 'false');
    paypalNote.textContent = t('paypalReady');
  } else {
    paypalLink.href = '#support';
    paypalLink.classList.add('disabled');
    paypalLink.setAttribute('aria-disabled', 'true');
    paypalNote.textContent = t('paypalNotConfigured');
  }
}

copyHashButton.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(release.sha256);
    copyHashButton.textContent = t('copied');
    setTimeout(() => {
      copyHashButton.textContent = t('copy');
    }, 1400);
  } catch (error) {
    copyHashButton.textContent = t('manualCopyHash');
  }
});

copyScriptButtons.forEach((button) => {
  button.addEventListener('click', async () => {
    const scriptUrl = button.dataset.scriptUrl;

    try {
      const response = await fetch(scriptUrl);
      if (!response.ok) throw new Error('Script file not available');
      const source = await response.text();
      await navigator.clipboard.writeText(source);
      button.textContent = t('copied');
      setTimeout(() => {
        button.textContent = t('copyCode');
      }, 1400);
    } catch (error) {
      button.textContent = t('manualCopy');
      setTimeout(() => {
        button.textContent = t('copyCode');
      }, 1800);
    }
  });
});

languageButtons.forEach((button) => {
  button.addEventListener('click', () => applyLanguage(button.dataset.lang));
});

paypalLink.addEventListener('click', (event) => {
  if (paypalLink.classList.contains('disabled')) {
    event.preventDefault();
  }
});

configureRelease();
applyLanguage(currentLanguage);
