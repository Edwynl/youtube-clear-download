const { captureOrder } = require('./_paypal');
const { signDownloadToken } = require('./_tokens');

function readBody(request) {
  if (request.body && typeof request.body === 'object') return request.body;
  if (typeof request.body === 'string') return JSON.parse(request.body || '{}');
  return {};
}

function isCompleted(capture) {
  if (capture.status === 'COMPLETED') return true;
  return capture.purchase_units?.some((unit) =>
    unit.payments?.captures?.some((payment) => payment.status === 'COMPLETED')
  );
}

module.exports = async function handler(request, response) {
  if (request.method !== 'POST') {
    response.setHeader('Allow', 'POST');
    response.status(405).json({ error: 'Method not allowed' });
    return;
  }

  try {
    const body = readBody(request);
    const orderId = body.orderID;
    const capture = await captureOrder(orderId);

    if (!isCompleted(capture)) {
      response.status(402).json({ error: 'Payment was not completed.' });
      return;
    }

    const token = signDownloadToken({
      orderId,
      exp: Date.now() + 15 * 60 * 1000
    });

    response.status(200).json({
      status: 'COMPLETED',
      downloadUrl: `/api/download?token=${encodeURIComponent(token)}`
    });
  } catch (error) {
    response.status(error.statusCode || 500).json({ error: error.message });
  }
};
