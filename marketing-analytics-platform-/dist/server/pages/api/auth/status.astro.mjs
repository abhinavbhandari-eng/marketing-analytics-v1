import { p as prisma } from '../../../chunks/db_DaqAQrkb.mjs';
export { renderers } from '../../../renderers.mjs';

async function GET() {
  try {
    const connections = await prisma.oAuthConnection.findMany({
      select: {
        provider: true
      }
    });

    const status = {
      hubspot: false,
      meta: false,
      shopify: false,
      google_ads: false
    };

    connections.forEach(conn => {
      status[conn.provider] = true;
    });

    return new Response(JSON.stringify(status), {
      status: 200,
      headers: {
        'Content-Type': 'application/json'
      }
    });
  } catch (error) {
    console.error('Failed to fetch connection status:', error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json'
      }
    });
  }
}

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  GET
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
