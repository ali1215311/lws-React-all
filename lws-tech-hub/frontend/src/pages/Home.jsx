import Hero from "../components/Hero";
import ProductGrid from "../components/products/ProductGrid";
import Sidebar from "../components/products/Sidebar/Sidebar";

const Home = () => {
  return (
    <>
      <Hero />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Sidebar />
        <ProductGrid />
      </div>
    </>
  );
};
export default Home;
