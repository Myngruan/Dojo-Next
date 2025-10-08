import Link from "next/link";
import React from "react";

function Header() {
    return (
        <header className="bg-white dark:bg-gray-800 shadow">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                <div className="flex items-center justify-between">
                    <Link href="/" className="flex items-center space-x-2">
                        <span className="text-2xl">🛍️</span>
                        <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
                            Fake Store
                        </h1>
                    </Link>
                    <nav className="flex items-center space-x-4">
                        <Link href="/produtos" className="flex items-center space-x-4">
                            <h1 className="text-1xl font text-gray-800 dark:text-white">
                                Produtos
                            </h1>
                        </Link>
                        <Link href="/Interfaces" className="flex items-center space-x-4">
                            <h1 className="text-1xl font text-gray-800 dark:text-white">
                                📚 Interfaces
                            </h1>

                        </Link>
                        <a
                            href="https://fakestoreapi.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-600 dark:text-gray-400 hover:underline"
                        >
                            API
                        </a>
                    </nav>
                </div>
            </div>
        </header>
    )
}

export default Header;