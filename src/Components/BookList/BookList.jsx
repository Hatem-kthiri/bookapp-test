import React, { useState } from "react";
import BookCard from "../BookCard/BookCard";
import "./style.css";
const BookList = () => {
  const [books, setBooks] = useState([
    {
      id: 1,
      bookName: "The Midnight Library",
      bookDescription:
        "A dazzling novel about all the choices that go into a life well lived.",
      bookImage: "https://covers.openlibrary.org/b/isbn/9780525559474-L.jpg",
      bookRate: 4.5,
      bookPrice: 18.99,
    },
    {
      id: 2,
      bookName: "Project Hail Mary",
      bookDescription:
        "A lone astronaut must save the earth from an interstellar threat.",
      bookImage: "https://covers.openlibrary.org/b/isbn/9780593135204-L.jpg",
      bookRate: 4.8,
      bookPrice: 22.5,
    },
    {
      id: 3,
      bookName: "Atomic Habits",
      bookDescription:
        "An easy and proven way to build good habits and break bad ones.",
      bookImage: "https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg",
      bookRate: 4.9,
      bookPrice: 15.0,
    },
    {
      id: 4,
      bookName: "The Silent Patient",
      bookDescription:
        "A shocking psychological thriller about a woman’s act of violence against her husband.",
      bookImage: "https://covers.openlibrary.org/b/isbn/9781250301697-L.jpg",
      bookRate: 4.2,
      bookPrice: 12.99,
    },
    {
      id: 5,
      bookName: "Circe",
      bookDescription:
        "A bold and subversive retelling of the goddess's story.",
      bookImage: "https://covers.openlibrary.org/b/isbn/9780316556347-L.jpg",
      bookRate: 4.6,
      bookPrice: 14.25,
    },
    {
      id: 6,
      bookName: "Where the Crawdads Sing",
      bookDescription:
        "A painful coming-of-age story and a surprising murder investigation.",
      bookImage: "https://covers.openlibrary.org/b/isbn/9780735219099-L.jpg",
      bookRate: 4.7,
      bookPrice: 11.8,
    },
    {
      id: 7,
      bookName: "Dune",
      bookDescription:
        "The epic masterpiece of planetary adventure and environmental mysticism.",
      bookImage: "https://covers.openlibrary.org/b/isbn/9780441172719-L.jpg",
      bookRate: 4.4,
      bookPrice: 19.99,
    },
    {
      id: 8,
      bookName: "The Seven Husbands of Evelyn Hugo",
      bookDescription:
        "A reclusive Hollywood icon is ready to tell the truth about her glamorous life.",
      bookImage: "https://covers.openlibrary.org/b/isbn/9781501161933-L.jpg",
      bookRate: 4.8,
      bookPrice: 16.4,
    },
    {
      id: 9,
      bookName: "The Alchemist",
      bookDescription: "A fable about following your dream.",
      bookImage: "https://covers.openlibrary.org/b/isbn/9780062315007-L.jpg",
      bookRate: 4.3,
      bookPrice: 10.5,
    },
    {
      id: 10,
      bookName: "Lessons in Chemistry",
      bookDescription:
        "A gifted research chemist the 1960s becomes the unlikely star of a cooking show.",
      bookImage: "https://covers.openlibrary.org/b/isbn/9780385547345-L.jpg",
      bookRate: 4.6,
      bookPrice: 21.0,
    },
  ]);
  return (
    <div className="books">
      {books.map((book) => {
        return <BookCard {...book} />;
      })}
    </div>
  );
};

export default BookList;
