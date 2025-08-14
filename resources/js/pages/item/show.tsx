import React from "react";
import { usePage, Link } from "@inertiajs/react";
import { InformationCircleIcon } from "@heroicons/react/24/outline";
import BackButtonCustom from '@/components/custom/back-button-custom';

interface User {
    name: string;
}

interface Category {
    name: string;
}

interface Item {
    id: number;
    title: string;
    description?: string;
    price_per_day: number;
    delayed_item_price_per_day: number;
    delayed_item_price_increase_rate: number;
    location?: string;
    available_from: string;
    available_until: string;
    status: string;
    created_at: string;
    user: User;
    category: Category;
}

export default function Show() {
    const { item } = usePage<{ item: Item }>().props;

    return (
        <section className="min-h-screen bg-gray-100 dark:bg-gray-950 p-8 flex justify-center items-start text-gray-900 dark:text-white">
            <div className="w-full max-w-2xl bg-white dark:bg-gray-900 shadow-lg rounded-lg p-6 space-y-6">
                <BackButtonCustom label="Geri" fallbackRoute="item.index" />
                <header className="border-b border-gray-200 dark:border-gray-700 pb-4">
                    <h1 className="text-3xl font-bold text-gray-800 dark:text-white">📦 Ürün Detayı</h1>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                        Bu sayfada ürün ile ilgili detayları görebilirsiniz.
                    </p>
                </header>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-gray-700 dark:text-gray-300">
                    <Detail label="İsim" value={item.title} />
                    <Detail
                        label="Açıklama"
                        value={
                            item.description ? (
                                item.description
                            ) : (
                                <span className="flex items-center text-sm text-gray-400 dark:text-gray-500">
                                    <InformationCircleIcon className="w-4 h-4 mr-1" />
                                    Açıklama yok
                                </span>
                            )
                        }
                    />
                    <Detail label="Fiyat (Günlük)" value={`${item.price_per_day} ₺`} />
                    <Detail label="Gecikme Durumunda Fiyat Artım Oranı" value={`${item.delayed_item_price_increase_rate} %`} />
                    <Detail label="Gecikmeli Fiyat (Günlük)" value={`${item.delayed_item_price_per_day} ₺`} />
                    <Detail label="Konum" value={item.location || "Bilinmiyor"} />
                    <Detail label="Kullanıcı" value={item.user?.name || "Bilinmiyor"} />
                    <Detail label="Kategori" value={item.category?.name || "Bilinmiyor"} />
                    <Detail label="Başlangıç Tarihi" value={new Date(item.available_from).toLocaleDateString('tr-TR', {
                        day: '2-digit',
                        month: 'numeric',
                        year: 'numeric',
                        hour: "2-digit",
                        minute: "2-digit",
                    }).replaceAll('.','/')} />
                    <Detail label="Bitiş Tarihi" value={new Date(item.available_from).toLocaleDateString('tr-TR', {
                        day: '2-digit',
                        month: 'numeric',
                        year: 'numeric',
                        hour: "2-digit",
                        minute: "2-digit",
                    }).replaceAll('.','/')} />
                    <Detail label="Durum" value={item.status} />
                    <Detail label="Oluşturulma" value={new Date(item.created_at).toLocaleString("tr-TR", {
                        day: "2-digit",
                        month: "2-digit",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                    }).replace(/\./g, "/")} />
                </div>

                <div className="pt-4 border-t border-gray-200 dark:border-gray-700 flex justify-end">
                    <div className="pt-4 border-t border-gray-200 dark:border-gray-700 flex justify-between">
                        {/* Kiralama Butonu */}
                        <Link
                            href={route("rental.create", { item_id: item.id })}
                            className="inline-flex items-center bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-md text-sm font-medium transition"
                        >
                            🛒 Bu Eşyayı Kirala
                        </Link>

                        {/* Geri Butonu */}
                        <Link
                            href={route("item.index")}
                            className="inline-flex items-center bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-md text-sm font-medium transition"
                        >
                            ← Geri Dön
                        </Link>
                    </div>

                </div>
            </div>
        </section>
    );
}

type DetailProps = {
    label: string;
    value: React.ReactNode;
};

const Detail: React.FC<DetailProps> = ({ label, value }) => (
    <div className="flex flex-col">
        <span className="text-sm font-semibold text-gray-500 dark:text-gray-400">{label}</span>
        <span className="text-base">{value}</span>
    </div>
);
