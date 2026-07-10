const { createOrder } = require('./_paypal');

module.exports = async function handler(request, response) {
  if (request.method !== 'POST') {
    response.setHeader('Allow', 'POST');
    response.status(405).json({ error: 'Method not allowed' });
    return;
  }

  try {
    const order = await createOrder();
    response.status(200).json({ id: order.id });
  } catch (error) {
    response.status(error.statusCode || 500).json({ error: error.message });
  }
};
