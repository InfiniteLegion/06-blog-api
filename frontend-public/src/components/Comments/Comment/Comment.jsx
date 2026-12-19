import "./comment.css";

const Comment = ({ text, author, date }) => {
  return (
    <div className="comment">
      <div className="comment-info">
        <p className="comment-author">{author || "author"}</p>

        <p className="comment-date">{date || "date"}</p>
      </div>

      <div className="comment-text">
        <p className="comment-text">{text}</p>
      </div>
    </div>
  );
};

export default Comment;
