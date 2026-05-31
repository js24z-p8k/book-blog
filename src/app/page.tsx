import { getBooks } from "@/lib/data";
import BookList from "@/components/BookList";

export default function HomePage() {
  const books = getBooks();

  return (
    <div className="space-y-10">
      <header>
        <h1 className="text-3xl font-bold text-[#2c1810]">내 독서 기록</h1>
        <p className="mt-1.5 text-sm text-[#6b5b4b]">총 {books.length}권</p>
      </header>

      <BookList books={books} />
    </div>
  );
}
