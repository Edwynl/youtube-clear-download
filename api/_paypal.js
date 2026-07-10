const PAYPAL_BASE =
  (process.env.PAYPAL_ENV || 'sandbox').toLowerCase() === 'live'
    ? 'https://api-m.paypal.com'
    : 'https://api-m.sandbox.paypal.com';

function getConfig() {
  return {
    clientId: process.env.PAYPAL_CLIENT_ID || '',
    clientSecret: process.env.PAYPAL_CLIENT_SECRET || '',
    currency: process.env.PAYPAL_CURRENCY || 'AUD',
    amount: process.env.PAYPAL_AMOUNT || '5.00',
    itemName: process.env.PAYPAL_ITEM_NAME || 'YouTube Clear Windows Installer'
  };
}

function assertConfigured() {
  const config = getConfig();
  if (!config.clientId || !config.clientSecret) {
    const error = new Error('PayPal credentials are not configured.');
    error.statusCode = 503;
    throw error;
  }
  return config;
}

async function getAccessToken() {
  const config = assertConfigured();
  const credentials = Buffer.from(`${config.clientId}:${config.clientSecret}`).toString('base64');
  const response = await fetch(`${PAYPAL_BASE}/v1/oauth2/token`, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${credentials}`,
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: 'grant_type=client_credentials'
  });

  if (!response.ok) {
    throw new Error(`PayPal token request failed: ${response.status}`);
  }

  const data = await response.json();
  return data.access_token;
}

async function createOrder() {
  const config = assertConfigured();
  const accessToken = await getAccessToken();
  const response = await fetch(`${PAYPAL_BASE}/v2/checkout/orders`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      intent: 'CAPTURE',
      purchase_units: [
        {
          description: config.itemName,
          amount: {
            currency_code: config.currency,
            value: config.amount
          }
        }
      ],
      application_context: {
        shipping_preference: 'NO_SHIPPING'
      }
    })
  });

  if (!response.ok) {
    throw new Error(`PayPal create order failed: ${response.status}`);
  }

  return response.json();
}

async function captureOrder(orderId) {
  if (!orderId || typeof orderId !== 'string') {
    const error = new Error('Missing PayPal order ID.');
    error.statusCode = 400;
    throw error;
  }

  const accessToken = await getAccessToken();
  const response = await fetch(`${PAYPAL_BASE}/v2/checkout/orders/${encodeURIComponent(orderId)}/capture`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    }
  });

  if (!response.ok) {
    throw new Error(`PayPal capture order failed: ${response.status}`);
  }

  return response.json();
}

module.exports = {
  captureOrder,
  createOrder,
  getConfig
};
