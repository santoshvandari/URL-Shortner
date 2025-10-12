"use client";

import { useRouter } from "next/navigation";
export default function NotFound() {
    const router = useRouter();

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white text-center px-6">
            <h1 className="text-6xl font-extrabold tracking-tight mb-3 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
                404
            </h1>

            <h2 className="text-2xl font-semibold mb-2">
                Oops! Page not found.
            </h2>

            <p className="text-gray-400 max-w-md mb-8">
                The link you followed may be broken, or the page may have been removed.
            </p>

            <button
                onClick={() => router.push("/")}
                className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-xl shadow-lg transition-transform transform hover:scale-105"
            >
                Go Home
            </button>
        </div>
    );
}
