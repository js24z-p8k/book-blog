import fs from "fs";
import path from "path";
import type { Book } from "@/types/book";

const DATA_FILE = path.join(process.cwd(), "data", "books.json");

export function getBooks(): Book[] {
  if (!fs.existsSync(DATA_FILE)) return [];
  const raw = fs.readFileSync(DATA_FILE, "utf-8");
  const books = JSON.parse(raw) as Book[];
  return [...books].sort(
    (a, b) => new Date(b.addedAt).getTime() - new Date(a.addedAt).getTime()
  );
}

export function getBook(id: string): Book | null {
  return getBooks().find((b) => b.id === id) ?? null;
}
