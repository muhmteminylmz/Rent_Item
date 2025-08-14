import React from "react";
import { usePage, Link } from "@inertiajs/react";
import dayjs from "dayjs";
import BackButtonCustom from '@/components/custom/back-button-custom';

interface Rental {
    item: {
        name: string;
        category: {
            name: string;
        };
    };
    renter: {
        name: string;
        email: string;
    };
    owner: {
        name: string;
        email: string;
    };
    start_date: string;
    end_date: string;
    status: string;
    total_price: number;
    payment?: {
        status?: string;
    };
    completed_at?: string | null;
}

const statusLabels: Record<string, string> = {
    pending: "Beklemede",
    approved: "Onaylandı",
    completed: "Tamamlandı",
    cancelled: "İptal Edildi",
};

const paymentStatusLabels: Record<string, string> = {
    paid: "Ödendi",
    unpaid: "Ödenmedi",
    pending: "Beklemede",
};

export default function Show() {
    const { rental } = usePage<{ rental: Rental }>().props;

    return (
        <div className="p-8 max-w-4xl mx-auto text-gray-900 dark:text-white">
            <BackButtonCustom label="Geri" fallbackRoute="rental.index" />
            <h1 className="text-3xl font-bold mb-6">Kiralama Detayları</h1>

            <div className="bg-white dark:bg-gray-900 rounded-lg shadow-md overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                    <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                    <tr className="bg-gray-50 dark:bg-gray-800">
                        <td className="px-6 py-4 font-semibold">Ürün</td>
                        <td className="px-6 py-4">{rental.item.name} ({rental.item.category.name})</td>
                    </tr>
                    <tr>
                        <td className="px-6 py-4 font-semibold">Kiralayan</td>
                        <td className="px-6 py-4">{rental.renter.name} ({rental.renter.email})</td>
                    </tr>
                    <tr className="bg-gray-50 dark:bg-gray-800">
                        <td className="px-6 py-4 font-semibold">Ürün Sahibi</td>
                        <td className="px-6 py-4">{rental.owner.name} ({rental.owner.email})</td>
                    </tr>
                    <tr>
                        <td className="px-6 py-4 font-semibold">Başlangıç Tarihi</td>
                        <td className="px-6 py-4">{dayjs(rental.start_date).format("DD.MM.YYYY")}</td>
                    </tr>
                    <tr className="bg-gray-50 dark:bg-gray-800">
                        <td className="px-6 py-4 font-semibold">Bitiş Tarihi</td>
                        <td className="px-6 py-4">{dayjs(rental.end_date).format("DD.MM.YYYY")}</td>
                    </tr>
                    <tr>
                        <td className="px-6 py-4 font-semibold">Durum</td>
                        <td className="px-6 py-4">{statusLabels[rental.status] || rental.status}</td>
                    </tr>
                    <tr className="bg-gray-50 dark:bg-gray-800">
                        <td className="px-6 py-4 font-semibold">Toplam Fiyat</td>
                        <td className="px-6 py-4">{rental.total_price} ₺</td>
                    </tr>
                    {rental.payment?.status && (
                        <tr>
                            <td className="px-6 py-4 font-semibold">Ödeme Durumu</td>
                            <td className="px-6 py-4">{paymentStatusLabels[rental.payment.status] || rental.payment.status}</td>
                        </tr>
                    )}
                    {rental.completed_at && (
                        <tr className="bg-gray-50 dark:bg-gray-800">
                            <td className="px-6 py-4 font-semibold">Teslim Tarihi</td>
                            <td className="px-6 py-4">{dayjs(rental.completed_at).format("DD.MM.YYYY")}</td>
                        </tr>
                    )}
                    </tbody>
                </table>
            </div>

            <div className="mt-6">
                <Link
                    href={route("rental.index")}
                    className="inline-block px-5 py-2 rounded bg-gray-300 hover:bg-gray-400 dark:bg-gray-700 dark:hover:bg-gray-600 text-black dark:text-white"
                >
                    Geri
                </Link>
            </div>
        </div>
    );
}
