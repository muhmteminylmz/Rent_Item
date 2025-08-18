import React from "react";
import { Link, usePage } from "@inertiajs/react";
import dayjs from "dayjs";
import "dayjs/locale/tr";
import BackButtonCustom from '@/components/custom/back-button-custom'; // Türkçe tarih formatı için

dayjs.locale("tr");

interface Rental {
    id: number;
    item: {
        title: string;
        price_per_day: number;
        delayed_item_price_increase_rate: number;
        delayed_item_price_per_day: number;
    };

    start_date: string;
    end_date: string;
    total_price: number | null;
    status: string;
    owner: {
        name: string;
        id: number;
    };
    renter: {
        name: string;
        id: number;
    };
}

interface PageProps extends Record<string, unknown> {
    rentals: Rental[];
    user_id: number;
    is_admin: boolean;
}

const statusColorMap: Record<string, string> = {
    pending: "bg-yellow-100 text-yellow-800",
    approved: "bg-blue-100 text-blue-800",
    rejected: "bg-red-100 text-red-800",
    ongoing: "bg-indigo-100 text-indigo-800",
    completed: "bg-green-100 text-green-800",
    cancelled: "bg-gray-200 text-gray-800",
    waitingreturnapproval: "bg-orange-100 text-orange-800",
};

export default function Index() {
    const { rentals, user_id, is_admin } = usePage<PageProps>().props;

    const filteredRentals = is_admin
        ? rentals
        : rentals.filter(rental => rental.renter.id === user_id || rental.owner.id === user_id);

    return (
        <div className="p-8 max-w-6xl mx-auto text-gray-900 dark:text-white">
            <BackButtonCustom label="Geri" fallbackRoute="dashboard" />
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">📋 Kiralama Talepleri</h1>

            </div>

            {filteredRentals.length === 0 ? (
                <p>Hiç kiralama talebi bulunamadı.</p>
            ) : (
                <div className="overflow-x-auto">
                    <table className="min-w-full table-auto bg-white dark:bg-gray-800 shadow-md rounded-lg">
                        <thead>
                        <tr className="bg-gray-200 dark:bg-gray-700 text-left">
                            <th className="p-4">Eşya</th>
                            <th className="p-4">Kiralayan</th>
                            <th className="p-4">Sahibi</th>
                            <th className="p-4">Tarih</th>
                            <th className="p-4">Fiyat</th>
                            <th className="p-4">Durum</th>
                            <th className="p-4">İşlem</th>
                        </tr>
                        </thead>
                        <tbody>
                        {filteredRentals.map((rental) => (
                            <tr key={rental.id} className="border-t border-gray-300 dark:border-gray-600">
                                <td className="p-4">{rental.item.title}</td>
                                <td className="p-4">{rental.renter?.name || "-"}</td>
                                <td className="p-4">{rental.owner?.name || "-"}</td>
                                <td className="p-4">
                                    {dayjs(rental.start_date).format("DD MMM YYYY")} →{" "}
                                    {dayjs(rental.end_date).format("DD MMM YYYY")}
                                </td>
                                <td className="p-4">
                                    {rental.total_price != null ? (
                                        <div className="space-y-1">
                                            <div>{rental.total_price}₺</div>
                                            {rental.item?.delayed_item_price_per_day && (
                                                <div className="text-xs text-red-600 dark:text-red-400">
                                                    Gecikme: {rental.item.delayed_item_price_per_day}₺/gün
                                                </div>
                                            )}
                                        </div>
                                    ) : (
                                        "-"
                                    )}
                                </td>

                                <td className="p-4">
                                        <span
                                            className={`px-2 py-1 rounded-full text-sm font-medium ${
                                                statusColorMap[rental.status.toLowerCase()] ||
                                                "bg-gray-100 text-gray-800"
                                            }`}
                                        >
                                            {rental.status}
                                        </span>
                                </td>
                                <td className="p-4">
                                    <Link
                                        href={route('rental.show.actions', rental.id)}
                                        className="text-blue-600 hover:underline"
                                    >
                                        Aksiyonlar
                                    </Link>

                                </td>
                                <td className="p-4">
                                    <Link
                                        href={route("rental.edit", rental.id)}
                                        className="text-blue-600 hover:underline"
                                    >
                                        Düzenle
                                    </Link>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}
