import type { Book } from "@/types/book";
import BookCard from "./BookCard";

export default function BookList({ books }: { books: Book[] }) {
  if (books.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#d4c4b0] bg-[#fdfaf4] px-6 py-24 text-center">
        <div className="mb-3 text-5xl">📚</div>
        <p className="text-base font-medium text-[#2c1810]">
          아직 기록된 책이 없어요.
        </p>
        <p className="mt-1 text-sm text-[#6b5b4b]">
          Claude에게 책을 추가해달라고 말해보세요!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {books.map((book, index) => (
        <BookCard key={book.id} book={book} index={books.length - index} />
      ))}
    </div>
  );
}
