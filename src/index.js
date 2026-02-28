import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import { books } from "./books";
import Book from "./book";

function Booklist() {
  return (
    <>
      <h1>Best Sellers in Books</h1>
      <section className="booklist">
        {books.map((book, index) => (
          <Book key={book.id} {...book} number={index} />
        ))}
      </section>
    </>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<Booklist />);

//https://www.amazon.com/Best-Sellers-Books/zgbs/books
