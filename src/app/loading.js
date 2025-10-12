import Loader from "@/src/components/Loader/Loader";

export default function Loading() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4">
            <div className="text-center">
                <Loader
                    message="Loading URL Shortener..."
                    size="large"
                    className="mb-4"
                />
                <p className="text-gray-500 dark:text-gray-400 mt-2">
                    Please wait while we prepare your experience
                </p>
            </div>
        </div>
    );
}