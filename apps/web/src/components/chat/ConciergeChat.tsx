import type { FormEvent } from 'react';
import { useState } from 'react';
import { useChat } from '../../hooks/useChat';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Textarea } from '../ui/textarea';
import { MessageBubble } from './MessageBubble';

export function ConciergeChat() {
  const { abort, messages, send, streaming } = useChat();
  const [draft, setDraft] = useState('');

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    const next = draft;
    setDraft('');
    await send(next);
  }

  return (
    <Card className="flex h-full flex-col">
      <div className="mb-5">
        <p className="text-sm uppercase tracking-[0.2em] text-ink/50">AI concierge</p>
        <h3 className="mt-2 font-display text-2xl">Ask for smarter sequencing, neighbourhood picks, or backup plans.</h3>
      </div>

      <div className="mb-4 flex-1 space-y-3 overflow-y-auto pr-1">
        {messages.map((message, index) => (
          <MessageBubble key={`${message.role}-${index}`} role={message.role} content={message.content} />
        ))}
      </div>

      <form className="space-y-3" onSubmit={onSubmit}>
        <Textarea rows={3} value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="How should I rebalance day two if it rains?" />
        <div className="flex gap-3">
          <Button type="submit" disabled={streaming}>
            {streaming ? 'Streaming...' : 'Send'}
          </Button>
          {streaming ? (
            <Button type="button" variant="secondary" onClick={abort}>
              Stop
            </Button>
          ) : null}
        </div>
      </form>
    </Card>
  );
}
