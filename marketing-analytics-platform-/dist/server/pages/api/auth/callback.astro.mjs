import { p as prisma } from '../../../chunks/db_DaqAQrkb.mjs';
export { renderers } from '../../../renderers.mjs';

async function GET({ url }) {
  const provider = url.searchParams.get('provider');
  const code = url.searchParams.get('code');
  const shop = url.searchParams.get('shop') || 'mock-store';

  if (!provider || !code) {
    return new Response('Missing provider or code parameter', { status: 400 });
  }

  const host = url.origin;

  let accessToken = '';
  let refreshToken = null;
  let expiresAt = null;

  try {
    if (provider === 'hubspot') {
      const clientId = process.env.HUBSPOT_CLIENT_ID;
      const clientSecret = process.env.HUBSPOT_CLIENT_SECRET;
      const redirectUri = process.env.HUBSPOT_REDIRECT_URI || `${host}/api/auth/callback?provider=hubspot`;

      if (clientId && clientSecret && !code.startsWith('mock_')) {
        const params = new URLSearchParams();
        params.append('grant_type', 'authorization_code');
        params.append('client_id', clientId);
        params.append('client_secret', clientSecret);
        params.append('redirect_uri', redirectUri);
        params.append('code', code);

        const response = await fetch('https://api.hubapi.com/oauth/v1/token', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: params
        });

        if (!response.ok) {
          const errorText = await response.text();
          throw new Error(`HubSpot token exchange failed: ${errorText}`);
        }

        const data = await response.json();
        accessToken = data.access_token;
        refreshToken = data.refresh_token;
        if (data.expires_in) {
          expiresAt = new Date(Date.now() + data.expires_in * 1000);
        }
      } else {
        accessToken = 'mock_hubspot_access_token_' + Math.random().toString(36).substring(2);
        refreshToken = 'mock_hubspot_refresh_token_xyz';
        expiresAt = new Date(Date.now() + 3600 * 1000);
      }
    }

    else if (provider === 'meta') {
      const clientId = process.env.META_CLIENT_ID;
      const clientSecret = process.env.META_CLIENT_SECRET;
      const redirectUri = process.env.META_REDIRECT_URI || `${host}/api/auth/callback?provider=meta`;

      if (clientId && clientSecret && !code.startsWith('mock_')) {
        const exchangeUrl = `https://graph.facebook.com/v20.0/oauth/access_token?client_id=${encodeURIComponent(clientId)}&redirect_uri=${encodeURIComponent(redirectUri)}&client_secret=${encodeURIComponent(clientSecret)}&code=${encodeURIComponent(code)}`;
        
        const response = await fetch(exchangeUrl);
        if (!response.ok) {
          const errorText = await response.text();
          throw new Error(`Meta token exchange failed: ${errorText}`);
        }

        const data = await response.json();
        accessToken = data.access_token;
        if (data.expires_in) {
          expiresAt = new Date(Date.now() + data.expires_in * 1000);
        }
      } else {
        accessToken = 'mock_meta_access_token_' + Math.random().toString(36).substring(2);
        expiresAt = new Date(Date.now() + 60 * 86400 * 1000);
      }
    }

    else if (provider === 'shopify') {
      const clientId = process.env.SHOPIFY_CLIENT_ID;
      const clientSecret = process.env.SHOPIFY_CLIENT_SECRET;

      if (clientId && clientSecret && !code.startsWith('mock_')) {
        const exchangeUrl = `https://${shop}.myshopify.com/admin/oauth/access_token`;
        const response = await fetch(exchangeUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            client_id: clientId,
            client_secret: clientSecret,
            code: code
          })
        });

        if (!response.ok) {
          const errorText = await response.text();
          throw new Error(`Shopify token exchange failed: ${errorText}`);
        }

        const data = await response.json();
        accessToken = data.access_token;
      } else {
        accessToken = 'mock_shopify_access_token_' + Math.random().toString(36).substring(2);
      }
    }

    await prisma.oAuthConnection.upsert({
      where: { provider },
      update: {
        accessToken,
        refreshToken,
        expiresAt
      },
      create: {
        provider,
        accessToken,
        refreshToken,
        expiresAt
      }
    });

    return Response.redirect(`${host}/?integration=${provider}&status=success`, 302);
  } catch (error) {
    console.error('OAuth Callback Error:', error);
    return Response.redirect(`${host}/?integration=${provider}&status=error&message=${encodeURIComponent(error.message)}`, 302);
  }
}

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  GET
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
