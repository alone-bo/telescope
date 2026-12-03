import { useEffect } from "react";

import { Footer, Header } from "./components/Layout";
import { Icon } from "./components/ui";
import { getProduct, getSector, type CategorySlug } from "./data";
import AboutPage from "./pages/AboutPage";
import CartPage from "./pages/CartPage";
import CategoryPage from "./pages/CategoryPage";
import CheckoutPage from "./pages/CheckoutPage";
import ContactPage from "./pages/ContactPage";
import CustomSolutionsPage from "./pages/CustomSolutionsPage";
import Home from "./pages/Home";
import OrderSuccessPage from "./pages/OrderSuccessPage";
import ProductPage from "./pages/ProductPage";
import ReviewsPage from "./pages/ReviewsPage";
import SectorPage from "./pages/SectorPage";
import SectorsPage from "./pages/SectorsPage";
import { href, useRoute } from "./router";

const titleFor = (name: string, slug?: string) => {
  if (name === "home") return "Precision Optics";
  if (name === "shop") return "Shop All";
  if (name === "category" && slug) {
    return slug
      .split("-")
      .map((word) => word[0].toUpperCase() + word.slice(1))
      .join(" ");
  }
  if (name === "product" && slug) return getProduct(slug)?.name ?? "Product";
  if (name === "sector" && slug) return getSector(slug)?.name ?? "Sector";
  if (name === "sectors") return "Procurement Sectors";
  if (name === "custom") return "Custom Solutions";
  if (name === "about") return "About Us";
  if (name === "reviews") return "Customer Reviews";
  if (name === "contact") return "Contact";
  if (name === "cart") return "Shopping Cart";
  if (name === "checkout") return "Checkout";
  if (name === "order") return "Order Confirmed";
  return "Page Not Found";
};

export default function App() {
  const route = useRoute();

  useEffect(() => {
    const root = document.documentElement;
    const previous = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    window.scrollTo(0, 0);
    root.style.scrollBehavior = previous;
  }, [route.path]);

  useEffect(() => {
    document.title = `${titleFor(route.name, route.slug)} | XINVYU Precision Optics`;
  }, [route.name, route.slug]);

  let page: React.ReactNode;

  switch (route.name) {
    case "home":
      page = <Home />;
      break;
    case "shop":
      page = <CategoryPage slug="all" />;
      break;
    case "category":
      page = <CategoryPage slug={(route.slug ?? "telescopes") as CategorySlug} />;
      break;
    case "product":
      page = <ProductPage slug={route.slug ?? ""} />;
      break;
    case "sectors":
      page = <SectorsPage />;
      break;
    case "sector":
      page = <SectorPage slug={route.slug ?? ""} />;
      break;
    case "custom":
      page = <CustomSolutionsPage />;
      break;
    case "about":
      page = <AboutPage />;
      break;
    case "reviews":
      page = <ReviewsPage />;
      break;
    case "contact":
      page = <ContactPage />;
      break;
    case "cart":
      page = <CartPage />;
      break;
    case "checkout":
      page = <CheckoutPage />;
      break;
    case "order":
      page = <OrderSuccessPage />;
      break;
    default:
      page = (
        <section className="section not-found">
          <div className="container">
            <span className="eyebrow">404 / PAGE NOT FOUND</span>
            <h1>THIS PAGE IS OUT OF VIEW.</h1>
            <p>The page you are looking for may have moved or never existed.</p>
            <div className="button-row">
              <a className="btn btn-primary" href={href("/")}>
                <span>Return Home</span>
                <Icon name="arrow" size={17} />
              </a>
              <a className="btn btn-outline" href={href("/shop")}>
                <span>Shop All Products</span>
                <Icon name="arrow" size={17} />
              </a>
            </div>
          </div>
        </section>
      );
  }

  return (
    <>
      <Header route={route} />
      <main key={route.path}>{page}</main>
      <Footer />
    </>
  );
}
