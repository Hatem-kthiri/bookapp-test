import { useEffect, useRef, useState } from "react";
import "./App.css";
import Header from "./Components/Header/Header";
import BookList from "./Components/BookList/BookList";

function App() {
  return (
    <div>
      <Header />
      <BookList />
    </div>
  );
}

export default App;
