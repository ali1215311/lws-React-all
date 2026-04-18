import { useState } from "react";
import BookmarkForm from "./bookmarkForm/BookmarkForm";
import BookmarkTable from "./bookmarks/BookmarkTable";

const BookMark = () => {
  const [bookmarks, setBookmarks] = useState([]);
  const [formData, setFormData] = useState({
    id: crypto.randomUUID(),
    url: "",
    color: "#ffffff",
    category: "",
    userName: "",
    password: "",
  });

  const handleChange = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    const newData = { ...formData };

    newData[name] = value;
    setFormData(newData);
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    setBookmarks([...bookmarks, formData]);
    setFormData({
      id: crypto.randomUUID(),
      url: "",
      color: "#ffffff",
      category: "",
      userName: "",
      password: "",
    });
  };

  const handleFormClear = () => {
    setFormData({
      id: crypto.randomUUID(),
      url: "",
      color: "#ffffff",
      category: "",
      userName: "",
      password: "",
    });
  };
  return (
    <>
      <BookmarkForm
        onFormDataChange={handleChange}
        onClear={handleFormClear}
        onSubmit={handleSubmit}
        formData={formData}
      />
      <main className="p-8">
        <BookmarkTable bookmarks={bookmarks} />
      </main>
    </>
  );
};
export default BookMark;
