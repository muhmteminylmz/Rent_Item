import React, { useState, useEffect } from "react";

interface ErrorAlertProps {
    message?: string;
    duration?: number; // kaç ms sonra otomatik kaybolsun (opsiyonel)
}

export default function ErrorAlert({ message, duration = 5000 }: ErrorAlertProps) {
    const [visible, setVisible] = useState(!!message);

    useEffect(() => {
        setVisible(!!message);

        if (message && duration > 0) {
            const timer = setTimeout(() => {
                setVisible(false);
            }, duration);

            return () => clearTimeout(timer);
        }
    }, [message, duration]);

    if (!visible || !message) return null;

    return (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">
            <strong className="font-bold">Hata! </strong>
            <span className="block sm:inline">{message}</span>
            <button
                type="button"
                onClick={() => setVisible(false)}
                className="absolute top-0 bottom-0 right-0 px-4 py-3"
                aria-label="Kapat"
            >
                <svg className="fill-current h-6 w-6 text-red-700" role="button" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                    <title>Kapat</title>
                    <path d="M14.348 5.652a.5.5 0 00-.707 0L10 9.293 6.36 5.652a.5.5 0 10-.707.707L9.293 10l-3.64 3.64a.5.5 0 00.707.707L10 10.707l3.64 3.64a.5.5 0 00.707-.707L10.707 10l3.64-3.64a.5.5 0 000-.708z" />
                </svg>
            </button>
        </div>
    );
}
