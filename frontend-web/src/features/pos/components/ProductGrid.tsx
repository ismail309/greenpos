import { useState } from "react";

import CategoryTabs from "./CategoryTabs";
import ProductCard from "./ProductCard";
import type { Product } from "../types";

type ProductGridProps = {
  onAdd: (product: Product) => void;
};

const products = [
  {
    id: 1,
    name: "Tomato",
    category: "Vegetables",
    localName: "ٹماٹر",
    price: 150,
    unit: "kg",
    quantityStep: 0.25,
    image: "/public/products/vegetables/tomato.jpg",
  },
  {
    id: 2,
    name: "Potato",
    category: "Vegetables",
    localName: "آلو",
    price: 120,
    unit: "kg",
    quantityStep: 0.25,
    image: "/public/products/vegetables/potato.jpg",
  },
  {
    id: 3,
    name: "Broccoli ",
    category: "Vegetables",
    localName: "بروکلی",
    price: 400,
    unit: "kg",
    quantityStep: 0.25,
    image: "/public/products/vegetables/broccoli.jpg",
  },
  {
    id: 4,
    name: "Carrot",
    category: "Vegetables",
    localName: "گاجر",
    price: 400,
    unit: "kg",
    quantityStep: 0.25,
    image: "/public/products/vegetables/carrot.jpg",
  },
  {
    id: 5,
    name: "Pumpkin",
    category: "Vegetables",
    localName: "کدو",
    price: 400,
    unit: "kg",
    quantityStep: 0.25,
    image: "/public/products/vegetables/pumpkin.jpg",
  },
  {
    id: 6,
    name: "Eggplant",
    category: "Vegetables",
    localName: "بینگن",
    price: 400,
    unit: "kg",
    quantityStep: 0.25,
    image: "/public/products/vegetables/eggplant.jpg",
  },
  {
    id: 7,
    name: "Garlic",
    category: "Vegetables",
    localName: "لہسن",
    price: 400,
    unit: "kg",
    quantityStep: 0.25,
    image: "/public/products/vegetables/garlic.jpg",
  },
  {
    id: 8,
    name: "Lemon",
    category: "Vegetables",
    localName: "لیموں",
    price: 400,
    unit: "kg",
    quantityStep: 0.25,
    image: "/public/products/vegetables/lemon.jpg",
  },

  {
    id: 9,
    name: "Apple",
    category: "Fruits",
    localName: "سیب",
    price: 300,
    unit: "kg",
    quantityStep: 0.25,
    image: "/public/products/fruits/apple.jpg",
  },
  {
    id: 10,
    name: "Banana",
    category: "Fruits",
    localName: "کیلا",
    price: 300,
    unit: "dz",
    quantityStep: 0.5,
    image: "/public/products/fruits/banana.jpg",
  },
  {
    id: 11,
    name: "Apricot",
    category: "Fruits",
    localName: "آڑو",
    price: 300,
    unit: "kg",
    quantityStep: 0.25,
    image: "/public/products/fruits/apricot.jpg",
  },
  {
    id: 12,
    name: "Grapes",
    category: "Fruits",
    localName: "انگور",
    price: 800,
    unit: "kg",
    quantityStep: 0.25,
    image: "/public/products/fruits/grapes.jpg",
  },
  {
    id: 13,
    name: "Orange dfg dfgdf dfgdf dfgdf fgdfg",
    category: "Fruits",
    localName: "مالٹا",
    price: 250,
    unit: "dz",
    quantityStep: 0.5,
    image: "/public/products/fruits/orange.jpg",
  },
];

function ProductGrid({ onAdd }: ProductGridProps) {
  const [category, setCategory] = useState("All");

  const [search, setSearch] = useState("");

  const filteredProducts = products.filter((product) => {
    const matchCategory = category === "All" || product.category === category;

    const searchText = search.toLowerCase();

    const matchSearch =
      !search ||
      product.name.toLowerCase().includes(searchText) ||
      product.localName?.includes(search);

    return matchCategory && matchSearch;
  });

  return (
    <div
      className="
        space-y-4
        "
    >
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search product..."
        className="
        w-full
        rounded-xl
        border
        bg-white
        px-4
        py-3
        outline-none
        focus:ring-2
        focus:ring-green-500
"
      />

      <CategoryTabs active={category} onChange={setCategory} />

      <div
        className="
        grid
        gap-4

        sm:grid-cols-2

        lg:grid-cols-3

        xl:grid-cols-4
"
      >
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            name={product.name}
            localName={product.localName}
            category={product.category}
            price={product.price}
            unit={product.unit}
            image={product.image}
            onAdd={() => onAdd(product)}
          />
        ))}
      </div>
    </div>
  );
}

export default ProductGrid;
