import type { ToolDefinition, ToolSource } from '@tensorpass/aiconnect';

// Dummy data for the demo: no real catalog, orders, addresses or customer names.
const PRODUCTS = [
  { name: 'Trailhead Daypack', price: 78, blurb: 'A 20 litre pack for day walks, with a padded laptop sleeve.' },
  { name: 'Camp Kettle', price: 34, blurb: 'A 900 ml hard-anodised kettle that nests with a two-cup pot.' },
  { name: 'Wool Blanket', price: 96, blurb: 'A machine-washable lambswool blanket, 130 by 180 cm.' },
  { name: 'Enamel Mug', price: 16, blurb: 'A 350 ml enamel mug for coffee at the camp or the desk.' },
];

const ORDERS: Record<string, { status: string; item: string; eta: string }> = {
  'HS-1042': { status: 'shipped', item: 'Wool Blanket', eta: '2 January 2027' },
  'HS-1043': { status: 'packing', item: 'Camp Kettle, Enamel Mug', eta: '31 December 2026' },
  'HS-1044': { status: 'delivered', item: 'Trailhead Daypack', eta: 'Delivered 26 December 2026' },
};

const DEFINITIONS: ToolDefinition[] = [
  {
    name: 'search_products',
    description: 'Find products in the Harbor Supply catalog by words and maximum price in US dollars.',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'Words to look for in a product name or description' },
        maxPrice: { type: 'number', description: 'Highest price in US dollars' },
      },
    },
  },
  {
    name: 'get_order_status',
    description: 'Look up one Harbor Supply order by its order number, such as HS-1042.',
    inputSchema: {
      type: 'object',
      properties: {
        orderId: { type: 'string', description: 'The order number, such as HS-1042' },
      },
      required: ['orderId'],
    },
  },
];

export const demoTools: ToolSource = {
  listTools: async () => DEFINITIONS,
  async callTool(name, args) {
    if (name === 'search_products') {
      const query = typeof args.query === 'string' ? args.query.toLowerCase() : null;
      const maxPrice = typeof args.maxPrice === 'number' ? args.maxPrice : Infinity;
      const matches = PRODUCTS.filter(
        (product) => product.price <= maxPrice
          && (!query || `${product.name} ${product.blurb}`.toLowerCase().includes(query)),
      );
      return JSON.stringify(matches);
    }
    if (name === 'get_order_status') {
      const orderId = typeof args.orderId === 'string' ? args.orderId.toUpperCase() : '';
      const order = ORDERS[orderId];
      return JSON.stringify(order ? { orderId, ...order } : { orderId, found: false });
    }
    throw new Error(`Unknown tool ${name}`);
  },
};
