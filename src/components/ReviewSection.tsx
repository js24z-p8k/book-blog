export default function ReviewSection({ review }: { review: string }) {
  return (
    <section>
      <h2 className="mb-4 text-xl font-bold text-[#2c1810]">독후감</h2>
      <div className="rounded-xl border border-[#e7ded2] bg-[#fdfaf4] p-5">
        <p className="whitespace-pre-wrap text-sm leading-7 text-[#2c1810]">
          {review}
        </p>
      </div>
    </section>
  );
}
