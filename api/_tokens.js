const crypto = require('crypto');

function getSecret() {
  const secret = process.env.DOWNLOAD_TOKEN_SECRET || '';
  if (!secret) {
    const error = new Error('Download token secret is not configured.');
    error.statusCode = 503;
    throw error;
  }
  return secret;
}

function signDownloadToken(payload) {
  const body = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const signature = crypto
    .createHmac('sha256', getSecret())
    .update(body)
    .digest('base64url');
  return `${body}.${signature}`;
}

function verifyDownloadToken(token) {
  if (!token || typeof token !== 'string' || !token.includes('.')) {
    return null;
  }

  const [body, signature] = token.split('.');
  const expected = crypto
    .createHmac('sha256', getSecret())
    .update(body)
    .digest('base64url');

  const actualBuffer = Buffer.from(signature);
  const expectedBuffer = Buffer.from(expected);
  if (actualBuffer.length !== expectedBuffer.length) return null;
  if (!crypto.timingSafeEqual(actualBuffer, expectedBuffer)) return null;

  try {
    const payload = JSON.parse(Buffer.from(body, 'base64url').toString('utf8'));
    if (!payload.exp || Date.now() > payload.exp) return null;
    return payload;
  } catch (error) {
    return null;
  }
}

module.exports = {
  signDownloadToken,
  verifyDownloadToken
};
