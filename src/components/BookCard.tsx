import Link from "next/link";
import Image from "next/image";
import type { Book } from "@/types/book";

const COVER_COLORS = [
  "#8B4513", "#6B5B4B", "#5A6B5B", "#4B5B6B",
  "#7B4B5B", "#6B5B7B", "#4B6B7B", "#7B6B4B",
];

function coverColor(title: string): string {
  let sum = 0;
  for (let i = 0; i < title.length; i++) sum += title.charCodeAt(i);
  return COVER_COLORS[sum % COVER_COLORS.length];
}

function formatDate(iso: string): string {
  const d = new Date(iso);
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, "0")}.${String(d.getDate()).padStart(2, "0")}`;
}

export default function BookCard({
  book,
  index,
}: {
  book: Book;
  index: number;
}) {
  const hasReview = !!book.review;
  const hasQuotes = book.quotes.length > 0;
  const hasExternal = book.externalReviews.length > 0;

  return (
    <Link
      href={`/books/${book.id}`}
      className="group flex items-center gap-4 rounded-xl border border-[#e7ded2] bg-[#fdfaf4] px-4 py-3.5 transition-all hover:border-[#8b4513]/30 hover:shadow-sm"
    >
      {/* 번호 */}
      <span className="w-6 shrink-0 text-right text-xs font-semibold text-[#c4a882]">
        {String(index).padStart(2, "0")}
      </span>

      {/* 표지 */}
      <div className="relative h-16 w-11 shrink-0 overflow-hidden rounded shadow-sm">
        {book.coverUrl ? (
          <Image
            src={book.coverUrl}
            alt={book.title}
            fill
            sizes="44px"
            className="object-cover"
          />
        ) : (
          <div
            className="flex h-full w-full items-center justify-center"
            style={{ backgroundColor: coverColor(book.title) }}
          >
            <span className="text-lg font-bold text-white/90">
              {book.title.trim().charAt(0) || "?"}
            </span>
          </div>
        )}
        {/* 책등 효과 */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-1 bg-gradient-to-r from-black/25 to-transparent" />
      </div>

      {/* 텍스트 */}
      <div className="min-w-0 flex-1">
        <h2 className="truncate text-sm font-semibold text-[#2c1810] group-hover:text-[#8b4513]">
          {book.title}
        </h2>
        <p className="truncate text-xs text-[#6b5b4b]">{book.author}</p>

        {/* 기록 뱃지 */}
        {(hasReview || hasQuotes || hasExternal) && (
          <div className="mt-1.5 flex gap-1.5">
            {hasReview && (
              <span className="rounded bg-[#8b4513]/10 px-1.5 py-0.5 text-[10px] font-medium text-[#8b4513]">
                독후감
              </span>
            )}
            {hasQuotes && (
              <span className="rounded bg-[#5a6b5b]/10 px-1.5 py-0.5 text-[10px] font-medium text-[#5a6b5b]">
                글귀 {book.quotes.length}
              </span>
            )}
            {hasExternal && (
              <span className="rounded bg-[#4b5b6b]/10 px-1.5 py-0.5 text-[10px] font-medium text-[#4b5b6b]">
                외부 리뷰 {book.externalReviews.length}
              </span>
            )}
          </div>
        )}
      </div>

      {/* 날짜 + 화살표 */}
      <div className="flex shrink-0 flex-col items-end gap-1">
        <span className="text-xs text-[#8b7b6b]">{formatDate(book.addedAt)}</span>
        <span className="text-[#c4a882] transition-transform group-hover:translate-x-0.5">
          →
        </span>
      </div>
    </Link>
  );
}
