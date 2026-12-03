import { useEffect, useState } from "react";

import { getProduct, getSector } from "./data";

export type PageName =
  | "home"
  | "shop"
  | "category"
  | "product"
  | "sectors"
  | "sector"
  | "custom"
  | "about"
  | "reviews"
  | "contact"
  | "cart"
  | "checkout"
  | "order"
  | "notfound";

export type Route = {
  name: PageName;
  path: string;
  slug?: string;
};

export const href = (path: string) => `#${path}`;

export const parsePath = (rawHash: string): Route => {
  const raw = rawHash.replace(/^#\/?/, "").replace(/\/+$/, "");
  if (!raw) return { name: "home", path: "/" };

  const parts = raw.split("/");
  const [first, second] = parts;

  if (first === "shop") return { name: "shop", path: "/shop" };
  if (["telescopes", "binoculars", "rifle-scopes", "accessories"].includes(first)) {
    return { name: "category", path: `/${first}`, slug: first };
  }
  if (first === "product" && second && getProduct(second)) {
    return { name: "product", path: `/product/${second}`, slug: second };
  }
  if (first === "sectors") {
    if (!second) return { name: "sectors", path: "/sectors" };
    if (getSector(second)) {
      return { name: "sector", path: `/sectors/${second}`, slug: second };
    }
    return { name: "notfound", path: rawHash };
  }
  if (first === "custom-solutions") return { name: "custom", path: "/custom-solutions" };
  if (first === "about") return { name: "about", path: "/about" };
  if (first === "reviews") return { name: "reviews", path: "/reviews" };
  if (first === "contact") return { name: "contact", path: "/contact" };
  if (first === "cart") return { name: "cart", path: "/cart" };
  if (first === "checkout") {
    if (second === "success") return { name: "order", path: "/checkout/success" };
    return { name: "checkout", path: "/checkout" };
  }

  return { name: "notfound", path: rawHash };
};

export const useRoute = (): Route => {
  const [route, setRoute] = useState<Route>(() => parsePath(window.location.hash));

  useEffect(() => {
    const onHashChange = () => setRoute(parsePath(window.location.hash));
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  return route;
};

export const isNavActive = (itemPath: string, route: Route): boolean => {
  if (itemPath === "/") return route.path === "/";
  return route.path === itemPath || route.path.startsWith(`${itemPath}/`);
};
