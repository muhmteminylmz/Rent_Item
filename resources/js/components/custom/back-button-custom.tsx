import React from "react";
import { router } from "@inertiajs/react";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";

interface BackButtonProps {
    fallbackRoute?: string; // fallback olarak yönlendirilecek route
    label?: string; // buton üzerindeki yazı, default "Geri"
}

export default function BackButtonCustom({ fallbackRoute = "dashboard", label = "Geri" }: BackButtonProps) {
    const handleBack = () => {
        // Geçerli sayfa history'de ilk sayfa mı diye kontrol etmek için
        // referrer kullanılabilir. Eğer referrer yoksa, doğrudan fallback'e yönlendir.
        if (document.referrer === "" || document.referrer === window.location.href) {
            router.visit(route(fallbackRoute));
        } else {
            window.history.back();
        }
    };

    return (
        <button
            type="button"
            onClick={handleBack}
            className="flex items-center gap-2 px-4 py-2 bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-800 dark:text-white rounded-lg transition shadow-sm"
        >
            <ArrowLeftIcon className="h-5 w-5" />
            {label}
        </button>
    );
}
