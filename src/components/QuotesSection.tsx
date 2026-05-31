import type { Quote } from "@/types/book";

export default function QuotesSection({ quotes }: { quotes: Quote[] }) {
  return (
    <section>
      <h2 className="mb-4 text-xl font-bold text-[#2c1810]">
        책 글귀
        <span className="ml-2 text-sm font-normal text-[#6b5b4b]">
          {quotes.length}개
        </span>
      </h2>
      <div className="space-y-3">
        {quotes.map((quote) => (
          <blockquote
            key={quote.id}
            className="rounded-r-xl border-l-4 border-[#8b4513] bg-[#fdfaf4] py-3.5 pl-4 pr-5"
          >
            <p className="text-sm italic leading-7 text-[#2c1810]">
              &ldquo;{quote.text}&rdquo;
            </p>
            {(quote.chapter || quote.page) && (
              <footer className="mt-2 text-xs text-[#8b7b6b]">
                {quote.chapter && <span>{quote.chapter}</span>}
                {quote.chapter && quote.page && <span> &middot; </span>}
                {quote.page && <span>p.{quote.page}</span>}
              </footer>
            )}
          </blockquote>
        ))}
      </div>
    </section>
  );
}
