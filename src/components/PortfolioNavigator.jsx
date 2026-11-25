import { useEffect, useRef, useState } from "react";

import { answerPortfolioQuestion } from "../data/portfolioNavigator";
import { navigatorQuestions } from "../data/portfolio";

const PortfolioNavigator = ({ open, onClose }) => {
  const [messages, setMessages] = useState([]);
  const [question, setQuestion] = useState("");
  const inputRef = useRef(null);
  const panelRef = useRef(null);
  const messagesEndRef = useRef(null);
  const messageSequence = useRef(0);

  useEffect(() => {
    if (!open) return undefined;

    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    inputRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab" || !panelRef.current) return;
      const focusable = panelRef.current.querySelectorAll(
        'button:not([disabled]), input:not([disabled]), a[href]'
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, [open, onClose]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages]);

  const ask = (value) => {
    const cleanQuestion = value.trim();
    if (!cleanQuestion) return;
    const answer = answerPortfolioQuestion(cleanQuestion);
    messageSequence.current += 1;
    const messageId = messageSequence.current;
    setMessages((current) => [
      ...current,
      { id: `${messageId}-question`, role: "visitor", text: cleanQuestion },
      { id: `${messageId}-answer`, role: "navigator", ...answer },
    ]);
    setQuestion("");
  };

  const reset = () => setMessages([]);

  if (!open) return null;

  return (
    <div className="navigator-layer">
      <button
        className="navigator-backdrop"
        type="button"
        aria-label="Close Engineering Navigator"
        onClick={onClose}
      />
      <section
        className="navigator-panel"
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="navigator-title"
      >
        <div className="navigator-header">
          <div>
            <p className="eyebrow">Portfolio guide · local answers</p>
            <h2 id="navigator-title">Engineering Navigator</h2>
          </div>
          <button className="icon-button" type="button" onClick={onClose} aria-label="Close navigator">
            ×
          </button>
        </div>

        <div className="navigator-transcript" aria-live="polite" aria-relevant="additions text">
          {messages.length === 0 ? (
            <div className="navigator-welcome">
              <span className="navigator-orbit" aria-hidden="true">↗</span>
              <p className="navigator-greeting">Explore the work, the systems, and the thinking behind them.</p>
              <p className="navigator-disclaimer">
                Answers are drawn from the information on this portfolio. This demo does not use a live AI service.
              </p>
              <div className="question-list">
                {navigatorQuestions.map((prompt) => (
                  <button type="button" key={prompt} onClick={() => ask(prompt)}>
                    {prompt}<span aria-hidden="true">↗</span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="message-list">
              {messages.map((message) => (
                <article className={`chat-message message-${message.role}`} key={message.id}>
                  <p className="message-label">{message.role === "visitor" ? "You asked" : "Navigator"}</p>
                  <p>{message.text}</p>
                  {message.links?.length > 0 && (
                    <div className="message-links">
                      {message.links.map((link) => (
                        <a
                          href={link.href}
                          key={link.href}
                          target={link.external ? "_blank" : undefined}
                          rel={link.external ? "noopener noreferrer" : undefined}
                          onClick={!link.external ? onClose : undefined}
                        >
                          {link.label} <span aria-hidden="true">↗</span>
                        </a>
                      ))}
                    </div>
                  )}
                </article>
              ))}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        <form
          className="navigator-form"
          onSubmit={(event) => { event.preventDefault(); ask(question); }}
        >
          <label className="visually-hidden" htmlFor="navigator-question">Ask about this portfolio</label>
          <input
            id="navigator-question"
            ref={inputRef}
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            maxLength={300}
            placeholder="Ask about projects, tools, or approach…"
          />
          {messages.length > 0 && (
            <button type="button" className="clear-chat" onClick={reset}>Clear</button>
          )}
          <button className="send-question" type="submit" disabled={!question.trim()} aria-label="Send question">
            ↑
          </button>
        </form>
        <p className="navigator-footnote">Grounded in portfolio content · No external AI calls</p>
      </section>
    </div>
  );
};

export default PortfolioNavigator;
