export const TELEGRAM_CHANNEL_URL = "https://t.me/tuai_school";

const author = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://jfeldman777.github.io/books/#author",
  name: "Яков Фельдман",
  alternateName: ["Yakov Feldman", "Jacob Feldman"],
  description:
    "Философ, создатель Теории уровней абстрактного интеллекта (ТУАИ), автор Telegram-канала «Инженер-философия».",
  url: "https://jfeldman777.github.io/books/",
  sameAs: [
    TELEGRAM_CHANNEL_URL,
    "https://aromatic-keyboard-369.notion.site/22522db3cb0880f1a1fffd512d49ceba",
    "https://www.patreon.com/cw/jacobfeldman",
    "https://sponsr.ru/jfeldman/",
    "https://stihi.ru/avtor/yf",
    "https://www.youtube.com/c/JacobFeldman",
    "https://www.facebook.com/jacob.feldman",
    "https://vk.com/jfeldman777",
    "https://github.com/jfeldman777",
  ],
};

export function TelegramChannel() {
  return (
    <>
      <script
        type="application/ld+json"
        data-tg-author=""
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(author).replace(/</g, "\\u003c"),
        }}
      />
      <aside
        lang="ru"
        aria-label="Telegram-канал автора"
        className="tg-channel mx-auto mb-8 mt-4 w-[min(42rem,calc(100%-2rem))] rounded-lg border border-[var(--line)] bg-[var(--surface)] px-5 py-4 text-sm leading-relaxed text-[var(--ink-muted)]"
      >
        <p className="mb-1 text-[15px] text-[var(--ink)]">
          <strong>Инженер-философия | Яков Фельдман</strong>
        </p>
        <p>
          Инструменты для понимания и точных решений. Диалог, воспитание, выбор,
          стратегия.
        </p>
        <p className="mt-3">
          <a
            href={TELEGRAM_CHANNEL_URL}
            target="_blank"
            rel="me noopener"
            className="block rounded-md bg-[var(--accent)] px-4 py-2 text-center font-semibold text-[var(--accent-fg)] transition hover:brightness-110 sm:inline-block"
          >
            Подписаться на Telegram-канал
          </a>
        </p>
      </aside>
    </>
  );
}
