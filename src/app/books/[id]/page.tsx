import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getBooks, getBook } from "@/lib/data";
import ReviewSection from "@/components/ReviewSection";
import QuotesSection from "@/components/QuotesSection";
import ExternalReviewsSection from "@/components/ExternalReviewsSection";

const COVER_COLORS = [
  "#8B4513", "#6B5B4B", "#5A6B5B", "#4B5B6B",
  "#7B4B5B", "#6B5B7B", "#4B6B7B", "#7B6B4B",
];

function coverColor(title: string): string {
  let sum = 0;
  for (let i = 0; i < title.length; i++) sum += title.charCodeAt(i);
  return COVER_COLORS[sum % COVER_COLORS.length];
}

export const dynamicParams = false;

export function generateStaticParams() {
  return getBooks().map((book) => ({ id: book.id }));
}

export default function BookDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const book = getBook(params.id);
  if (!book) notFound();

  const hasContent =
    book.review || book.quotes.length > 0 || book.externalReviews.length > 0;

  return (
    <div className="space-y-10">
      {/* 뒤로 */}
      <Link
        href="/"
        className="inline-flex items-center gap-1 text-sm text-[#6b5b4b] transition-opacity hover:opacity-70"
      >
        ← 서재로 돌아가기
      </Link>

      {/* 책 헤더 */}
      <div className="flex gap-6">
        <div className="relative h-36 w-24 shrink-0 overflow-hidden rounded-lg shadow-lg">
          {book.coverUrl ? (
            <Image
              src={book.coverUrl}
              alt={book.title}
              fill
              sizes="96px"
              className="object-cover"
            />
          ) : (
            <div
              className="flex h-full w-full items-center justify-center"
              style={{ backgroundColor: coverColor(book.title) }}
            >
              <span className="text-4xl font-bold text-white/90">
                {book.title.trim().charAt(0) || "?"}
              </span>
            </div>
          )}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-1.5 bg-gradient-to-r from-black/25 to-transparent" />
        </div>

        <div className="flex flex-col justify-center">
          <h1 className="text-2xl font-bold text-[#2c1810]">{book.title}</h1>
          <p className="mt-1 text-[#6b5b4b]">{book.author}</p>
          {book.publisher && (
            <p className="mt-0.5 text-sm text-[#8b7b6b]">{book.publisher}</p>
          )}
        </div>
      </div>

      {/* 콘텐츠 없음 안내 */}
      {!hasContent && (
        <div className="rounded-xl border border-dashed border-[#d4c4b0] bg-[#fdfaf4] px-6 py-10 text-center">
          <p className="text-sm text-[#6b5b4b]">
            아직 기록된 내용이 없어요. Claude에게 독후감·글귀·외부 리뷰를
            추가해달라고 말해보세요!
          </p>
        </div>
      )}

      {/* 독후감 */}
      {book.review && <ReviewSection review={book.review} />}

      {/* 책 글귀 */}
      {book.quotes.length > 0 && <QuotesSection quotes={book.quotes} />}

      {/* 외부 리뷰 */}
      {book.externalReviews.length > 0 && (
        <ExternalReviewsSection reviews={book.externalReviews} />
      )}
    </div>
  );
}
