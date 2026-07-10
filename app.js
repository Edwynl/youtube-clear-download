const release = {
  version: '2.3.0',
  fileName: 'YouTube.Clear-Setup-2.3.0.exe',
  downloadUrl: 'https://github.com/Edwynl/youtube-clear-download/releases/download/v2.3.0/YouTube.Clear-Setup-2.3.0.exe',
  fileSize: '96.9 MB',
  sha256: '4C1D4AA2E3FC17FD95FC1A89243BD1AE182E4B4EA979782D8BCD5A2D98EEE57B'
};

const downloadLink = document.getElementById('download-link');
const versionLabel = document.getElementById('version-label');
const sizeLabel = document.getElementById('size-label');
const hashValue = document.getElementById('hash-value');
const copyHashButton = document.getElementById('copy-hash');

downloadLink.href = release.downloadUrl;
versionLabel.textContent = release.version;
sizeLabel.textContent = release.fileSize;
hashValue.textContent = release.sha256;

copyHashButton.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(release.sha256);
    copyHashButton.textContent = '已复制';
    setTimeout(() => {
      copyHashButton.textContent = '复制';
    }, 1400);
  } catch (error) {
    copyHashButton.textContent = '手动复制';
  }
});
