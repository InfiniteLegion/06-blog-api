import "./post.css";
import placeholder from "../../../assets/placehoder.png";
import { Link, useParams } from "react-router";
import { useEffect, useState } from "react";
import axios from "axios";
import { getPostById } from "../../../api/postsAPI.js";
import CommentsSection from "../../Comments/CommentsSection/CommentsSection.jsx";

const Post = () => {
  const { id } = useParams();
  const [isLoading, setIsLoading] = useState(true);
  const [errors, setErrors] = useState(null);
  const [post, setPost] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    const fetchData = async () => {
      setIsLoading(true);
      setErrors(null);

      try {
        const result = await getPostById(id, controller.signal);

        setPost(result);
      } catch (error) {
        if (axios.isCancel(error)) return;

        setErrors(error.response?.data?.message || error.message);
        console.error(error.response?.data?.message || error.message);
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    fetchData();

    return () => controller.abort();
  }, []);

  if (isLoading) {
    return (
      <main>
        <p>Loading...</p>
      </main>
    );
  }

  if (errors) {
    return (
      <main>
        <p>Error: {errors}</p>
      </main>
    );
  }

  return (
    <main>
      <div className="post-wrapper">
        <h1 className="post-title">{post.title}</h1>

        <p className="post-extra">
          Author: {post.user.username} &bull; Published{" "}
          {new Date(post.publishedAt).toLocaleDateString()}
        </p>

        <img src={placeholder} alt="Post image" className="post-image" />

        <div className="post-categories">
          {post.categories.map((category) => (
            <Link className="post-category" to={""}>
              {category.name}
            </Link>
          ))}
        </div>

        {/*<p className="post-text">{post.text}</p>*/}

        <div
          className="post-content post-text"
          dangerouslySetInnerHTML={{ __html: post.text }}
        />

        <hr />

        <CommentsSection postId={post.id} />
      </div>
    </main>
  );
};

export default Post;
