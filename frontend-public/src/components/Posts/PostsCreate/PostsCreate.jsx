import "./postsCreate.css";
import { Editor } from "@tinymce/tinymce-react";
import { useEffect, useState } from "react";
import { getAllCategories } from "../../../api/categoriesAPI.js";
import axios from "axios";
import { useNavigate } from "react-router";
import { createPost } from "../../../api/postsAPI.js";

const PostsCreate = () => {
  const [errors, setErrors] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const statuses = ["DRAFT", "PUBLISHED"];
  const [form, setForm] = useState({
    title: "",
    categories: [],
    text: "",
    status: "DRAFT",
  });

  useEffect(() => {
    const controller = new AbortController();

    const fetchCategories = async () => {
      try {
        setIsLoading(true);
        setErrors(null);

        const result = await getAllCategories(controller.signal);
        setCategories(result);
      } catch (error) {
        if (axios.isCancel(error)) return;

        setErrors(error.response?.data?.message || error.message);
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    fetchCategories();

    return () => controller.abort();
  }, []);

  const handleTitleChange = (e) => {
    setForm((prev) => ({ ...prev, title: e.target.value }));
  };

  const handleTextChange = (html) => {
    setForm((prev) => ({ ...prev, text: html }));
  };

  const handleCategoriesChange = (e) => {
    const id = Number(e.target.value);

    setForm((prev) => ({
      ...prev,
      categories: prev.categories.includes(id)
        ? prev.categories.filter((x) => x !== id)
        : [...prev.categories, id],
    }));
  };

  const handleStatusChange = (e) => {
    const status = e.target.value;
    setForm((prev) => ({ ...prev, status: status }));
  };

  const handleSubmit = async () => {
    if (form.title.trim().length < 1) {
      setErrors("Title required");
      return;
    }

    if (form.categories.length < 1) {
      setErrors("Select at least 1 category");
      return;
    }

    if (form.text.trim().length < 1) {
      setErrors("Post text required");
      return;
    }

    const controller = new AbortController();

    try {
      await createPost(form, controller.signal);
      navigate("/posts");
    } catch (error) {
      if (axios.isCancel(error)) return;

      setErrors(error.response?.data?.message || error.message);
    }
  };

  return (
    <main>
      <div className="form-wrapper">
        <h1 className="form-header">Create new post</h1>

        <div className="input-block">
          <label htmlFor="title" className="form-label">
            Title
          </label>

          <input
            type="text"
            className="input-field"
            id="title"
            name="title"
            onChange={handleTitleChange}
          />
        </div>

        <div className="input-block">
          <label htmlFor="categories" className="form-label">
            Categories
          </label>

          <div id="categories" className="categories-wrapper">
            {categories.map((category) => (
              <div className="input-block-check" key={category.id}>
                <input
                  type="checkbox"
                  name="categories"
                  value={category.id}
                  onChange={handleCategoriesChange}
                  id={`category-${category.id}`}
                  checked={form.categories.includes(category.id)}
                />

                <label htmlFor={`category-${category.id}`}>
                  {category.name}
                </label>
              </div>
            ))}
          </div>
        </div>

        <div className="input-block">
          <label htmlFor="text" className="form-label">
            Text
          </label>

          <Editor
            apiKey={import.meta.env.VITE_TINY_CLOUD_API_KEY}
            value={form.text}
            onEditorChange={handleTextChange}
            init={{
              height: 420,
              resize: false,
              menubar: false,
              plugins: "lists link code",
              toolbar:
                "undo redo | blocks | bold italic underline | bullist numlist | blockquote link code | removeformat",
              block_formats: "Paragraph=p; Header 2=h2; Header 3=h3",
              paste_data_images: false,
            }}
          />
        </div>

        <div className="input-block">
          <label htmlFor="statuses" className="form-label">
            Save as
          </label>

          <div id="statuses" className="categories-wrapper">
            {statuses.map((status) => (
              <div className="input-block-check">
                <input
                  type="radio"
                  name="status"
                  value={status}
                  checked={form.status === status}
                  id={`status-${status}`}
                  onChange={handleStatusChange}
                />

                <label htmlFor={`status-${status}`}>{status}</label>
              </div>
            ))}
          </div>
        </div>

        <p className={errors ? "error" : "hidden error"}>{errors}</p>

        <button
          type="button"
          className="create-post-button"
          onClick={handleSubmit}
        >
          Save
        </button>
      </div>
    </main>
  );
};

export default PostsCreate;
