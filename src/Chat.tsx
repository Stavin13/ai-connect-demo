import { useState } from 'react';
import type { FormEvent } from 'react';
import { useAiChat } from '@tensorpass/aiconnect-react';
import { demoTools } from './demoTools.ts';

const SYSTEM =
  'You help visitors of Harbor Supply Co., a small outdoor store. Always call search_products before recommending a product, and call get_order_status before saying where an order is. Only state prices, stock and order details that a tool returned. If a tool finds nothing, say so plainly.';

export function Chat() {
  const { turns, send, busy, error, connected } = useAiChat({ system: SYSTEM, tools: demoTools });
  const [question, setQuestion] = useState('');

  const submit = (event: FormEvent) => {
    event.preventDefault();
    send(question);
    setQuestion('');
  };

  if (!connected) {
    return <p>Connect your AI, or use a free answer, to ask about a product or an order.</p>;
  }
  return (
    <section className="chat">
      {turns.map((turn, index) => (
        <article key={index}>
          <p className="question">{turn.question}</p>
          {turn.tools.map(({ call, result }) => (
            <pre key={call.id}>
              {call.name}({JSON.stringify(call.arguments)}) {result ?? '…'}
            </pre>
          ))}
          <p className="answer">{turn.answer}</p>
        </article>
      ))}
      {error ? <p role="alert">{error}</p> : null}
      <form onSubmit={submit}>
        <input
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          placeholder="A warm blanket under $100"
          aria-label="Ask the store assistant"
        />
        <button type="submit" disabled={busy}>Ask</button>
      </form>
    </section>
  );
}
