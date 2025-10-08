import React from "react";
import ProductCard from "./components/ProductCard";

export default function Home() {
  
  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-grow">
        <div className="container mx-auto px-4 py-8">
          <h2 className="text-4xl font-bold mb-6 text-center">
            Catálogo de Produtos
          </h2>
          <p className="text-lg text-center mb-12 text-gray-600">
            Explore nossa seleção de produtos incríveis!
          </p>
          <div className="">
            <ProductCard/>
          </div>
        </div>
      </main>
    </div>
  );
}
