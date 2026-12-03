import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { productService } from "../services/productService";

const FALLBACK_CATEGORIES = [
  "Gaming",
  "Home Office",
  "Periféricos",
  "Audio",
  "Monitores",
  "Accesorios",
];

const normalize = (str = "") =>
  str
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[-\s]+/g, " ")
    .trim();
const toSlug = (str = "") => normalize(str).replace(/ /g, "-");

const isTodos = (category) => !category || normalize(category) === "todos";

export const useProducts = (
  initialCategory = "Todos",
  { loadCategories = false } = {},
) => {
  const [categoryNames, setCategoryNames] = useState(
    loadCategories ? null : FALLBACK_CATEGORIES,
  );
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    if (!loadCategories) return;
    let cancelled = false;

    productService
      .getCategories()
      .then((list) => {
        if (cancelled) return;
        const names = list.map((c) => c?.name ?? c).filter(Boolean);
        setCategoryNames(names.length ? names : FALLBACK_CATEGORIES);
      })
      .catch((err) => {
        console.error(err);
        if (!cancelled) setCategoryNames(FALLBACK_CATEGORIES);
      });

    return () => {
      cancelled = true;
    };
  }, [loadCategories]);

  const selectedCategory = isTodos(initialCategory)
    ? "Todos"
    : categoryNames
      ? categoryNames.find((c) => normalize(c) === normalize(initialCategory)) ||
        initialCategory
      : null;

  useEffect(() => {
    if (selectedCategory === null) return;

    let cancelled = false;

    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);
        const list =
          selectedCategory === "Todos"
            ? await productService.getProducts()
            : await productService.getProductsByCategory(selectedCategory);
        if (!cancelled) setProducts(list);
      } catch (err) {
        if (!cancelled) {
          setProducts([]);
          setError(
            "No pudimos cargar los productos. Intentá de nuevo más tarde.",
          );
        }
        console.error(err);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchProducts();

    return () => {
      cancelled = true;
    };
  }, [selectedCategory]);

  const handleCategoryChange = (category) => {
    if (category === "Todos") {
      navigate("/categorias");
    } else {
      navigate(`/categorias/${toSlug(category)}`);
    }
  };

  return {
    products,
    categories: ["Todos", ...(categoryNames || FALLBACK_CATEGORIES)],
    selectedCategory: selectedCategory ?? "Todos",
    loading,
    error,
    handleCategoryChange,
  };

};