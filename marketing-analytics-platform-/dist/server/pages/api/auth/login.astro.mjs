import fs from 'fs';
export { renderers } from '../../../renderers.mjs';

async function GET({ url }) {
  fs.appendFileSync('debug.log', `[Login API] URL: ${url.toString()} | searchParams: ${url.searchParams.toString()}\n`);
  const provider = url.searchParams.get('provider');
  const shop = url.searchParams.get('shop');

  if (!provider) {
    return new Response('Missing provider parameter', { status: 400 });
  }

  const host = url.origin;

  if (provider === 'hubspot') {
    const clientId = process.env.HUBSPOT_CLIENT_ID;
    const redirectUri = process.env.HUBSPOT_REDIRECT_URI || `${host}/api/auth/callback?provider=hubspot`;

    if (clientId) {
      const hubspotAuthUrl = `https://app.hubspot.com/oauth/authorize?client_id=${encodeURIComponent(clientId)}&redirect_uri=${encodeURIComponent(redirectUri)}&scope=crm.objects.contacts.read%20crm.objects.contacts.write`;
      return Response.redirect(hubspotAuthUrl, 302);
    } else {
      console.log('No HUBSPOT_CLIENT_ID in env. Simulating callback.');
      return Response.redirect(`${host}/api/auth/callback?provider=hubspot&code=mock_hubspot_code_abc123`, 302);
    }
  }

  if (provider === 'meta') {
    const clientId = process.env.META_CLIENT_ID;
    const redirectUri = process.env.META_REDIRECT_URI || `${host}/api/auth/callback?provider=meta`;

    if (clientId) {
      const metaAuthUrl = `https://www.facebook.com/v20.0/dialog/oauth?client_id=${encodeURIComponent(clientId)}&redirect_uri=${encodeURIComponent(redirectUri)}&scope=ads_read,ads_management`;
      return Response.redirect(metaAuthUrl, 302);
    } else {
      console.log('No META_CLIENT_ID in env. Simulating callback.');
      return Response.redirect(`${host}/api/auth/callback?provider=meta&code=mock_meta_code_abc123`, 302);
    }
  }

  if (provider === 'shopify') {
    const clientId = process.env.SHOPIFY_CLIENT_ID;
    const redirectUri = process.env.SHOPIFY_REDIRECT_URI || `${host}/api/auth/callback?provider=shopify`;
    const cleanShop = shop ? shop.replace('.myshopify.com', '').trim() : 'mock-store';

    if (clientId && shop) {
      const shopifyAuthUrl = `https://${cleanShop}.myshopify.com/admin/oauth/authorize?client_id=${encodeURIComponent(clientId)}&scope=read_orders,read_customers&redirect_uri=${encodeURIComponent(redirectUri)}`;
      return Response.redirect(shopifyAuthUrl, 302);
    } else {
      console.log('No SHOPIFY_CLIENT_ID or shop parameter. Simulating callback.');
      return Response.redirect(`${host}/api/auth/callback?provider=shopify&code=mock_shopify_code_abc123&shop=${cleanShop}`, 302);
    }
  }

  return new Response(`Unknown provider: ${provider}`, { status: 400 });
}

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  GET
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
