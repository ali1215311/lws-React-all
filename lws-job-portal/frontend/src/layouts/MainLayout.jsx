import { Outlet } from "react-router";
import Footer from "../components/Footer";
import Header from "../components/Header/Header";

const MainLayout = () => {
  return (
    <>
      <Header />
      <main className="container mx-auto px-4 py-8">
        <Outlet />
      </main>
      <Footer />
    </>
  );
};
export default MainLayout;
