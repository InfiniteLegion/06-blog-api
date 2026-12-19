import "./commentForm.css";
import { useState } from "react";
import { useSelector } from "react-redux";
import userLoggedIn from "../../Navbar/ProfileDropdown/UserLoggedIn.jsx";
import { selectIsAuth } from "../../../redux/authSlice.js";
import { Link } from "react-router";
import axios from "axios";
import { sendComment } from "../../../api/commentsAPI.js";

const CommentForm = ({ postId, onSendComment }) => {
  const [form, setForm] = useState({
    text: "",
  });
  const [errors, setErrors] = useState(null);
  const isLoggedIn = useSelector(selectIsAuth);

  const handleChangeComment = (e) => {
    const { name, value } = e.target;

    setErrors(null);
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.text.trim().length < 1) {
      setErrors("Comment must not be empty!");
      return;
    }

    const controller = new AbortController();

    try {
      await sendComment(postId, form, controller.signal);
      onSendComment();
    } catch (error) {
      if (axios.isCancel(error)) return;

      setErrors(error.response?.data?.message || error.message);
    }
  };

  return isLoggedIn ? (
    <div className="comments-form">
      <form onSubmit={handleSubmit}>
        <div className="input-block">
          <label htmlFor="text">Your comment</label>

          <textarea
            name="text"
            id="text"
            rows="5"
            value={form.text}
            onChange={handleChangeComment}
          ></textarea>
        </div>

        <p className={errors ? "error" : "hidden error"}>{errors}</p>

        <button className="comment-submit" type="submit">
          Send
        </button>
      </form>
    </div>
  ) : (
    <div className="comments-not-logged-in">
      <h1>You are not logged in</h1>

      <button type="button">
        <Link to="/auth/sign-in">Sign in</Link>
      </button>
    </div>
  );
};

export default CommentForm;
