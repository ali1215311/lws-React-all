import { useState } from "react";
import BookmarkList from "./BookmarkList";
import CreateBookmark from "./CreateBookmark";

const Bookmark = () => {
  const [bookmark, setBookmark] = useState({
    id: "",
    url: "",
    color: "#ffffff",
    category: "",
    username: "",
    password: "",
    title: "",
    initials: "",
  });
  const [bookmarkList, setBookmarkList] = useState([]);
  const [inputErrors, setInputErrors] = useState({
    url: "",
    category: "",
    password: "",
    username: "",
  });

  const [searchText, setSearchText] = useState("");

  const filteredBookmarks = bookmarkList.filter((bookmark) =>
    bookmark.title.toLowerCase().includes(searchText.toLowerCase())
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    let updatedBookmark = {
      ...bookmark,
      id: crypto.randomUUID(),
      [name]: value,
    };

    if (name === "url") {
      const [title, initials] = extractInfo(value);
      updatedBookmark.title = title;
      updatedBookmark.initials = initials;
    }

    setBookmark(updatedBookmark);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {
      url: "",
      category: "",
      password: "",
      username: "",
    };

    try {
      new URL(bookmark.url);
    } catch {
      newErrors.url = "Please enter a valid URL.";
    }

    if (bookmark.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters.";
    }

    if (!bookmark.category) {
      newErrors.category = "Please select a category.";
    }

    if (!bookmark.username) {
      newErrors.username = "Please enter a username.";
    }

    if (newErrors.url || newErrors.password || newErrors.category) {
      setInputErrors(newErrors);
      return;
    }

    setBookmarkList([...bookmarkList, bookmark]);
    setBookmark({
      id: "",
      url: "",
      color: "#ffffff",
      category: "",
      username: "",
      password: "",
      title: "",
      initials: "",
    });
    setInputErrors({
      url: "",
      category: "",
      password: "",
      username: "",
    });
  };

  const handleClear = () => {
    setBookmark({
      id: "",
      url: "",
      color: "#ffffff",
      category: "",
      username: "",
      password: "",
      title: "",
      initials: "",
    });
    setInputErrors({
      url: "",
      category: "",
      password: "",
      username: "",
    });
  };

  const handleSort = (e) => {
    const value = e.target.value;
    const sorted = [...bookmarkList].sort((a, b) =>
      value === "ascending"
        ? a.title.localeCompare(b.title, undefined, { sensitivity: "base" })
        : b.title.localeCompare(a.title, undefined, { sensitivity: "base" })
    );

    setBookmarkList(sorted);
  };

  return (
    <>
      <CreateBookmark
        bookmark={bookmark}
        onChange={handleChange}
        onSubmit={handleSubmit}
        inputErrors={inputErrors}
        onClear={handleClear}
      />
      <main className="p-8">
        <BookmarkList
          bookmarkList={filteredBookmarks}
          onSearch={(e) => setSearchText(e.target.value.trim())}
          onSort={handleSort}
        />
      </main>
    </>
  );
};
export default Bookmark;

const extractInfo = (url) => {
  url = url.replace("https://", "").replace("http://", "");
  url = url.replace("www.", "");

  const siteName = url.split(".")[0];
  const title = siteName.charAt(0).toUpperCase() + siteName.slice(1);
  const initials = siteName.slice(0, 2).toUpperCase();

  return [title, initials];
};
