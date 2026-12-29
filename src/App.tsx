import { Chat } from './Chat.tsx';
import { ConnectButton } from './ConnectButton.tsx';

// Dummy catalog for the page. The chat's tools read the same data in demoTools.ts.
const PRODUCTS = [
  { name: 'Trailhead Daypack', price: 78, blurb: 'A 20 litre pack for day walks, with a padded laptop sleeve.' },
  { name: 'Camp Kettle', price: 34, blurb: 'A 900 ml hard-anodised kettle that nests with a two-cup pot.' },
  { name: 'Wool Blanket', price: 96, blurb: 'A machine-washable lambswool blanket, 130 by 180 cm.' },
  { name: 'Enamel Mug', price: 16, blurb: 'A 350 ml enamel mug for coffee at the camp or the desk.' },
];

export function App() {
  return (
    <main>
      <header className="top">
        <p className="brand">Harbor Supply Co.</p>
        <ConnectButton />
      </header>

      <section className="hero">
        <h1>Gear for the trail and the everyday</h1>
        <p className="lede">
          A small store and support desk. Ask the assistant about a product or where an order is — the answer
          runs on your own AI account, not on ours. Dummy store: every product and order here is made up.
        </p>
      </section>

      <section aria-labelledby="products-heading">
        <h2 id="products-heading">Catalog</h2>
        <ul className="products">
          {PRODUCTS.map((product) => (
            <li key={product.name} className="product">
              <h3>{product.name}</h3>
              <p className="price">${product.price}</p>
              <p>{product.blurb}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="chat-heading" className="support">
        <h2 id="chat-heading">Store assistant</h2>
        <p>
          Try “Do you have a warm blanket under $100?” or “Where is my order HS-1042?”.
        </p>
        <Chat />
      </section>

      <footer>
        <p>
          Demo project built with <a href="https://github.com/tensorpass/aiconnect">AI Connect</a>. Public-safe demo:
          placeholder key, dummy products and dummy orders only.
        </p>
      </footer>
    </main>
  );
}
