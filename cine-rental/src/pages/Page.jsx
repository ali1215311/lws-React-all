import { useContext } from "react";
import MovieList from "../cine/MovieList";
import Footer from "../components/Footer";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import { ThemeContext } from "../context";

const Page = () => {
  const { darkTheme } = useContext(ThemeContext);
  return (
    <>
      <div className={`${darkTheme ? "dark" : ""}`}>
        <Header />
        <main>
          <div className="container grid lg:grid-cols-[218px_1fr] gap-14">
            <Sidebar />
            <MovieList />
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
};
export default Page;
