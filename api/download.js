const { verifyDownloadToken } = require('./_tokens');

module.exports = async function handler(request, response) {
  const token = request.query?.token;

  try {
    const payload = verifyDownloadToken(token);
    if (!payload) {
      response.status(403).send('Invalid or expired download token.');
      return;
    }

    const downloadUrl = process.env.DOWNLOAD_URL;
    if (!downloadUrl) {
      response.status(503).send('Download URL is not configured.');
      return;
    }

    response.setHeader('Cache-Control', 'no-store');
    response.redirect(302, downloadUrl);
  } catch (error) {
    response.status(error.statusCode || 500).send(error.message);
  }
};
