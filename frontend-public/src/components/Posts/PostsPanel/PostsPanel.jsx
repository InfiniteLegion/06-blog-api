import "./postsPanel.css";
import { useSelector } from "react-redux";
import { selectIsAuth } from "../../../redux/authSlice.js";
import { Link } from "react-router";

const PostsPanel = () => {
  const isLoggedIn = useSelector(selectIsAuth);

  return (
    <div className="posts-panel">
      {isLoggedIn && (
        <button className="posts-panel-button posts-panel-button-add">
          <Link to="/posts/create">New post</Link>
        </button>
      )}

      <select>
        <option value="3">3</option>
        <option value="5">5</option>
        <option value="10">10</option>
      </select>
    </div>
  );
};

export default PostsPanel;
