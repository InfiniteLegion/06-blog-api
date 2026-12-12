import "./postCard.css";
import placeholder from "../../../assets/placehoder.png";
import { useNavigate } from "react-router";

const PostCard = ({ id, title, author, date }) => {
  const navigate = useNavigate();

  const handleOpenPost = () => {
    navigate(`/posts/${id}`);
  };

  return (
    <div className="card" onClick={handleOpenPost}>
      <div className="card-img">
        <img src={placeholder} alt="post image" />
      </div>

      <div className="card-body">
        <div className="card-title">
          <span className="card-text">{title}</span>
        </div>

        <div className="card-extra">
          <div className="card-date">
            <span className="card-text">{new Date(date).toLocaleString()}</span>
          </div>

          <div className="card-author">
            <span className="card-text">by {author}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostCard;
