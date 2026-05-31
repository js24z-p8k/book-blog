import type { ExternalReview } from "@/types/book";

export default function ExternalReviewsSection({
  reviews,
}: {
  reviews: ExternalReview[];
}) {
  return (
    <section>
      <h2 className="mb-4 text-xl font-bold text-[#2c1810]">
        외부 리뷰
        <span className="ml-2 text-sm font-normal text-[#6b5b4b]">
          {reviews.length}개
        </span>
      </h2>
      <div className="space-y-4">
        {reviews.map((review) => (
          <div
            key={review.id}
            className="rounded-xl border border-[#e7ded2] bg-[#fdfaf4] p-4"
          >
            <div className="mb-3 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="rounded-md bg-[#8b4513]/10 px-2 py-0.5 text-xs font-semibold text-[#8b4513]">
                  {review.source}
                </span>
                {review.author && (
                  <span className="text-xs text-[#6b5b4b]">{review.author}</span>
                )}
              </div>
              {review.url && (
                <a
                  href={review.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 text-xs text-[#8b4513] transition-opacity hover:opacity-70"
                >
                  원문 보기 →
                </a>
              )}
            </div>
            <p className="text-sm leading-7 text-[#2c1810]">{review.content}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
