import React from "react";
import Link from "next/link";

function URLNotFound() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-red-50 to-pink-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4">
            <div className="max-w-md w-full bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 text-center">
                <div className="mb-6">
                    <div className="text-6xl mb-4">🔗</div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                        URL Not Found
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400">
                        The shortened URL you&apos;re looking for doesn&apos;t exist or has expired.
                    </p>
                </div>

                <Link
                    href="/"
                    className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
                >
                    Create New Short URL
                </Link>
            </div>
        </div>
    );
}

export default URLNotFound;
