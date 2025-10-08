"use client";

import React, { useEffect, useState } from "react";
import { getProducts } from "@/services/product.service";

function ProductCard() {
    const [produtos, setProdutos] = useState<any[]>([]);

    useEffect(() => {
        async function fetchProducts() {
            const products = await getProducts();
            setProdutos(products);
        }   
        fetchProducts();
    }, []);

    return (
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4  ">
            {produtos.map((product) => (
                <div key={product.id} className="bg-gray-400">
                    <img src={product.image} alt={product.title} className="" />
                    <h3 className="text-lg font-300 mt-2">{product.title}</h3>
                    <p className="text-gray-600">${product.price}</p>
                   
                </div>
            ))}
        </div>
    );
}

export default ProductCard;