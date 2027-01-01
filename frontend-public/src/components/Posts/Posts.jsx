import { useEffect, useState } from "react";
import { getPostsPage } from "../../api/postsAPI.js";
import axios from "axios";
import "./posts.css";
import PaginationPanel from "../PaginationPanel/PaginationPanel.jsx";
import PostCard from "./PostCard/PostCard.jsx";
import PostsPanel from "./PostsPanel/PostsPanel.jsx";

const Posts = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [errors, setErrors] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [limit, setLimit] = useState(3);
  const [posts, setPosts] = useState(null);
  const [pagesTotal, setPagesTotal] = useState(1);

  useEffect(() => {
    const controller = new AbortController();

    const fetchData = async () => {
      setIsLoading(true);
      setErrors(null);

      try {
        const result = await getPostsPage(
          currentPage,
          limit,
          controller.signal,
        );

        setPosts(result.posts);
        setPagesTotal(result.pagesTotal);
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
  }, [currentPage]);

  if (isLoading)
    return (
      <main>
        <p>Loading...</p>
      </main>
    );
  if (errors)
    return (
      <main>
        <p>Error: {errors}</p>
      </main>
    );

  return (
    <main>
      <PostsPanel />

      <div className="posts-wrapper">
        {posts &&
          posts.map((post) => (
            <PostCard
              key={post.id}
              id={post.id}
              title={post.title}
              author={post.user.username}
              date={post.publishedAt}
            />
          ))}
      </div>

      <PaginationPanel
        min={1}
        max={pagesTotal}
        current={currentPage}
        click={setCurrentPage}
      />
    </main>
  );
};

export default Posts;
