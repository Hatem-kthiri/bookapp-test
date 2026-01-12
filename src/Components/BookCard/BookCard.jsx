import React from "react";
import { Button, Card } from "react-bootstrap";

const BookCard = ({
  bookName,
  bookDescription,
  bookImage,
  bookRate,
  bookPrice,
}) => {
  return (
    <Card style={{ width: "18rem" }}>
      <Card.Img variant="top" src={bookImage} />
      <Card.Body>
        <Card.Title>{bookName}</Card.Title>
        <Card.Text>{bookDescription}</Card.Text>
        <Card.Text>{bookRate}</Card.Text>
        <Card.Text>{bookPrice}</Card.Text>

        {/* <Button variant="primary">Go somewhere</Button> */}
      </Card.Body>
    </Card>
  );
};

export default BookCard;
