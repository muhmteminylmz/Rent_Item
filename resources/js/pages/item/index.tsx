import React from "react";
import { usePage, Link } from "@inertiajs/react";
import BackButtonCustom from '@/components/custom/back-button-custom';

interface Item {
    id: number;
    title: string;
    description?: string;
    status: string;
    user_id: number;
}

interface User {
    id: number;
    name: string;
    email: string;
}

interface PageProps extends Record<string, unknown> {
    items: Item[];
    auth: {
        user: User;
    }
    message?: string;
}

export default function Index() {
    const { items, auth: { user } , message } = usePage<PageProps>().props;

    function isOwner(item: Item): boolean {
        return item.user_id === user.id;
    }

    return (
        <div className="p-8 max-w-6xl mx-auto text-gray-900 dark:text-white">
            <div className="flex justify-between items-center mb-6">
                <BackButtonCustom label="Geri" fallbackRoute="dashboard" />
                <h1 className="text-2xl font-bold text-gray-800 dark:text-white">📦 Item Listesi</h1>
                <Link
                    href={route("item.create")}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg shadow transition"
                >
                    + Yeni Item
                </Link>
            </div>

            {message && (
                <div className="mb-6 p-4 bg-green-100 dark:bg-green-800 text-green-700 dark:text-green-200 rounded-lg border border-green-300 dark:border-green-600">
                    {message}
                </div>
            )}

            <div className="overflow-x-auto bg-white dark:bg-gray-900 shadow-md rounded-lg border border-gray-200 dark:border-gray-700">
                <table className="w-full text-sm text-left text-gray-800 dark:text-gray-200">
                    <thead className="bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300 uppercase text-xs">
                    <tr>
                        <th className="px-6 py-3">ID</th>
                        <th className="px-6 py-3">İsim</th>
                        <th className="px-6 py-3">Durum</th>
                        <th className="px-6 py-3 text-right">İşlemler</th>
                    </tr>
                    </thead>
                    <tbody>
                    {items.length > 0 ? (
                        items.map((item, index) => (
                            <tr
                                key={item.id}
                                className={`border-t border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 ${
                                    index % 2 === 0
                                        ? "bg-white dark:bg-gray-900"
                                        : "bg-gray-50 dark:bg-gray-800"
                                }`}
                            >
                                <td className="px-6 py-4 font-medium">{item.id}</td>
                                <td className="px-6 py-4">{item.title}</td>
                                <td className="px-6 py-4">
                                        <span
                                            className={`px-2 py-1 rounded-full text-xs font-semibold ${
                                                item.status === "AVAILABLE"
                                                    ? "bg-green-100 dark:bg-green-700 text-green-700 dark:text-green-200"
                                                    : "bg-red-100 dark:bg-red-700 text-red-700 dark:text-red-200"
                                            }`}
                                        >
                                            {item.status}
                                        </span>
                                </td>
                                <td className="px-6 py-4 text-right space-x-2">
                                    <Link
                                        href={route("item.show", item.id)}
                                        className="px-3 py-1 bg-indigo-500 text-white rounded hover:bg-indigo-600 transition"
                                    >
                                        Görüntüle
                                    </Link>

                                    {isOwner(item) && (

                                        <Link
                                            href={route("item.edit", item.id)}
                                            className="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600 transition"
                                        >
                                            Düzenle
                                        </Link>
                                    )}
                                    {isOwner(item) && (

                                        <Link
                                            as="button"
                                            method="delete"
                                            href={route("item.destroy", item.id)}
                                            className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition"
                                        >
                                            Sil
                                        </Link>
                                    )}

                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td
                                colSpan={4}
                                className="px-6 py-4 text-center text-gray-500 dark:text-gray-400"
                            >
                                Henüz hiç item eklenmemiş.
                            </td>
                        </tr>
                    )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
