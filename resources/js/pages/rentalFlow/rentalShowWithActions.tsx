import React, { useState } from "react";
import { usePage, router, Link } from "@inertiajs/react";
import dayjs from "dayjs";

interface Rental {
    id: number;
    item: {
        name: string;
        category: {
            name: string;
        };
    };
    renter: {
        id: number;
        name: string;
        email: string;
    };
    owner: {
        id: number;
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

export default function RentalShowWithActions() {
    const { rental, authUserId } = usePage<{ rental: Rental; authUserId: number }>().props;
    console.log('rental:', rental);

    const [loading, setLoading] = useState(false);

    const isOwner = rental.owner.id === authUserId;
    const isRenter = rental.renter.id === authUserId;

    // Backend endpoint prefix: /rental/{id}/action

    function handleAction(action: string) {
        if (!confirm(`Bu işlemi gerçekleştirmek istediğinize emin misiniz?`)) return;

        setLoading(true);

        router.post(route(`rental.${action}`, rental.id), {}, {
            onFinish: () => setLoading(false),
            onSuccess: () => {
                alert("İşlem başarılı");
                router.reload(); // Sayfayı yenile veya redirect ekle
            },
            onError: (errors) => {
                alert("Bir hata oluştu: " + (errors.error || "Bilinmeyen hata"));
            },
        });
    }

    return (
        <div className="p-8 max-w-4xl mx-auto text-gray-900 dark:text-white">
            <h1 className="text-3xl font-bold mb-6">Kiralama Detayları</h1>

            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700 bg-white dark:bg-gray-900 rounded-lg shadow-md overflow-hidden">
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
                    <td className="px-6 py-4">{rental.status}</td>
                </tr>
                <tr className="bg-gray-50 dark:bg-gray-800">
                    <td className="px-6 py-4 font-semibold">Toplam Fiyat</td>
                    <td className="px-6 py-4">{rental.total_price} ₺</td>
                </tr>
                {rental.payment?.status && (
                    <tr>
                        <td className="px-6 py-4 font-semibold">Ödeme Durumu</td>
                        <td className="px-6 py-4">{rental.payment.status}</td>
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

            {/* Aksiyon Butonları */}
            <div className="mt-6 flex flex-wrap gap-3">

                {isRenter && rental.status === "pending" && (
                    <button
                        disabled={loading}
                        onClick={() => handleAction("cancel")}
                        className="px-4 py-2 rounded bg-red-600 hover:bg-red-700 text-white"
                    >
                        Kiralamayı İptal Et
                    </button>
                )}

                {isOwner && rental.status === "pending" && (
                    <>
                        <button
                            disabled={loading}
                            onClick={() => handleAction("approve")}
                            className="px-4 py-2 rounded bg-green-600 hover:bg-green-700 text-white"
                        >
                            Onayla
                        </button>
                        <button
                            disabled={loading}
                            onClick={() => handleAction("reject")}
                            className="px-4 py-2 rounded bg-red-600 hover:bg-red-700 text-white"
                        >
                            Reddet
                        </button>
                    </>
                )}

                {isRenter && rental.status === "ongoing" && (
                    <button
                        disabled={loading}
                        onClick={() => handleAction("return")}
                        className="px-4 py-2 rounded bg-yellow-600 hover:bg-yellow-700 text-white"
                    >
                        Teslim Bildir
                    </button>
                )}

                {isOwner && rental.status === "waiting_return_approval" && (
                    <button
                        disabled={loading}
                        onClick={() => handleAction("complete")}
                        className="px-4 py-2 rounded bg-blue-600 hover:bg-blue-700 text-white"
                    >
                        Kiralamayı Tamamla
                    </button>
                )}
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
