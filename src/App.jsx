import Header from "./components/Header";
import Footer from "./components/Footer";
import WhatsApp from "./components/WhatsApp";
import Home from "./pages/Home";
import About from "./pages/About";
import Products, { ProductDetail } from "./pages/Products";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";
import { products } from "./data/siteData";
import { GlobalSpecialty, Functionality } from "./pages/InfoPages";
import Chairman from "./pages/Chairman";

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  const slug = path.startsWith("/products/") ? path.split("/")[2] : null;
  const product = products.find((p) => p.slug === slug);
  const pages = {
    "/": <Home />,
    "/about": <About />,
     "/chairman": <Chairman />,
    "/products": <Products />,
    // "/gallery": <Gallery />,
    "/contact": <Contact />,
    "/global-specialty": <GlobalSpecialty />,
    "/functionality": <Functionality />,
  };
  const page = slug ? (
    product ? (
      <ProductDetail product={product} />
    ) : (
      <Products />
    )
  ) : (
    pages[path] || <Home />
  );
  return (
    <>
      <div id="top" />
      <Header />
      <main className="main-content">{page}</main>
      <Footer />
      <WhatsApp />
    </>
  );
}
