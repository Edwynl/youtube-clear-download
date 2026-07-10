const { getConfig } = require('./_paypal');

module.exports = function handler(request, response) {
  const config = getConfig();
  response.setHeader('Cache-Control', 'no-store');
  response.status(200).json({
    paypalEnabled: Boolean(
      config.clientId &&
      config.clientSecret &&
      process.env.DOWNLOAD_URL &&
      process.env.DOWNLOAD_TOKEN_SECRET
    ),
    paypalClientId: config.clientId,
    currency: config.currency,
    amount: config.amount
  });
};
