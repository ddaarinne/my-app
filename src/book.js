import React from "react";

const Image = ({ img, title }) => <img src={img} alt={title} />;
const Title = ({ title }) => <h2>{title}</h2>;
const Author = ({ author }) => {
  const inlineHeadingStyles = {
    color: "#617d98",
    fontSize: "0.75rem",
    marginTop: "0.25rem",
  };
  return <h4 style={inlineHeadingStyles}>{author}</h4>;
};

const Book = ({ img, title, author, number }) => {
  return (
    <article className="book">
      <Image img={img} title={title} />
      <Title title={title} />
      <Author author={author} />
      <span className="number"> № {number + 1}</span>
    </article>
  );
};

export default Book;
