import "./commentsSection.css";
import CommentForm from "../CommentForm/CommentForm.jsx";
import Comment from "../Comment/Comment.jsx";
import { useEffect, useState } from "react";
import axios from "axios";
import { getCommentsByPostId } from "../../../api/commentsAPI.js";

const CommentsSection = ({ postId }) => {
  const [errors, setErrors] = useState(null);
  const [isLoading, setIdLoading] = useState(false);
  const [comments, setComments] = useState([]);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    const fetchData = async () => {
      setIdLoading(true);
      setErrors(null);

      try {
        const result = await getCommentsByPostId(postId, controller.signal);

        const formatted = result.map((comment) => ({
          ...comment,
          createdAt: new Date(comment.createdAt).toLocaleString(),
        }));

        setComments(formatted);
      } catch (error) {
        if (axios.isCancel(error)) return;

        setErrors(error.response?.data?.message || error.message);
        console.error(error.response?.data?.message || error.message);
      } finally {
        if (!controller.signal.aborted) {
          setIdLoading(false);
        }
      }
    };

    fetchData();

    return () => controller.abort();
  }, [refreshKey]);

  const handleRefreshKey = () => {
    setRefreshKey((prev) => prev + 1);
  };

  if (isLoading && comments.length === 0) {
    return (
      <main>
        <p>Loading...</p>
      </main>
    );
  }

  if (errors) {
    return (
      <main>
        <p>{errors}</p>
      </main>
    );
  }

  return (
    <div className="comment-section">
      <h1>Comments ({comments?.length})</h1>

      <CommentForm postId={postId} onSendComment={handleRefreshKey} />

      <div className="comments-wrapper">
        {comments.map((comment) => (
          <Comment
            text={comment.text}
            author={comment.user?.username}
            date={comment?.createdAt}
          />
        ))}
      </div>
    </div>
  );
};

export default CommentsSection;
