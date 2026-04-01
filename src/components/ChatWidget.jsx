import { useEffect, useRef, useState } from "react";
import { chatbotSystemPrompt } from "../chat/systemPrompt";
import { getChatResponse } from "../chat/getChatResponse";

const initialMessages = [
  {
    id: "welcome",
    role: "assistant",
    content:
      "Bienvenue chez TimeTravel Agency. Je peux vous orienter vers l'epoque la plus juste selon votre style de voyage, votre budget ou l'ambiance recherchee.",
  },
];

export function ChatWidget({ destinations }) {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [messages, setMessages] = useState(initialMessages);
  const [isTyping, setIsTyping] = useState(false);
  const bodyRef = useRef(null);

  useEffect(() => {
    if (!bodyRef.current) {
      return;
    }

    bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [messages, isTyping]);

  const handleSubmit = async (event) => {
    event.preventDefault();

    const trimmedValue = inputValue.trim();

    if (!trimmedValue || isTyping) {
      return;
    }

    const userMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: trimmedValue,
    };

    setMessages((currentMessages) => [...currentMessages, userMessage]);
    setInputValue("");
    setIsTyping(true);

    const assistantResponse = await getChatResponse({
      message: trimmedValue,
      destinations,
      systemPrompt: chatbotSystemPrompt,
    });

    setMessages((currentMessages) => [
      ...currentMessages,
      {
        id: `assistant-${Date.now()}`,
        role: "assistant",
        content: assistantResponse,
      },
    ]);
    setIsTyping(false);
  };

  return (
    <div className="fixed inset-x-4 bottom-4 z-40 flex flex-col items-stretch gap-3 sm:inset-x-auto sm:bottom-6 sm:right-6 sm:items-end">
      {isOpen ? (
        <section className="w-full max-w-sm overflow-hidden rounded-[1.75rem] border border-white/10 bg-[rgba(8,10,18,0.96)] shadow-[0_25px_80px_rgba(0,0,0,0.55)] sm:w-[24rem]">
          <div className="flex items-start justify-between gap-3 border-b border-white/10 px-4 py-4 sm:px-5">
            <div className="min-w-0">
              <p className="font-display text-lg text-[var(--color-champagne)] sm:text-xl">
                Assistant IA
              </p>
              <p className="text-xs uppercase tracking-[0.22em] text-white/45">
                TimeTravel Agency
              </p>
            </div>
            <button
              type="button"
              className="shrink-0 rounded-full border border-white/10 px-3 py-2 text-xs text-white/60 transition hover:border-[var(--color-gold)]/35 hover:text-white"
              onClick={() => setIsOpen(false)}
            >
              Fermer
            </button>
          </div>

          <div
            ref={bodyRef}
            className="max-h-[18rem] space-y-4 overflow-y-auto px-4 py-4 sm:max-h-[22rem] sm:px-5"
          >
            {messages.map((message) => (
              <article
                key={message.id}
                className={`max-w-[92%] rounded-[1.25rem] px-4 py-3 text-sm leading-6 sm:max-w-[88%] ${
                  message.role === "assistant"
                    ? "border border-white/10 bg-white/6 text-white/78"
                    : "ml-auto bg-[var(--color-gold)]/18 text-[var(--color-champagne)]"
                }`}
              >
                {message.content}
              </article>
            ))}

            {isTyping ? (
              <div className="inline-flex rounded-[1.25rem] border border-white/10 bg-white/6 px-4 py-3 text-sm text-white/60">
                L'assistant prepare une recommandation...
              </div>
            ) : null}
          </div>

          <form
            onSubmit={handleSubmit}
            className="border-t border-white/10 p-4"
          >
            <label className="sr-only" htmlFor="chat-input">
              Message
            </label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                id="chat-input"
                type="text"
                value={inputValue}
                onChange={(event) => setInputValue(event.target.value)}
                placeholder="Ex: quelle destination pour un amateur d'art ?"
                className="min-w-0 flex-1 rounded-full border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/32 focus:border-[var(--color-gold)]/40"
              />
              <button
                type="submit"
                className="cta-primary w-full shrink-0 px-4 py-3 text-sm sm:w-auto"
              >
                Envoyer
              </button>
            </div>
          </form>
        </section>
      ) : null}

      {!isOpen ? (
        <button
          type="button"
          className="chat-trigger w-full sm:w-auto"
          onClick={() => setIsOpen(true)}
        >
          Ouvrir le chat
        </button>
      ) : null}
    </div>
  );
}
