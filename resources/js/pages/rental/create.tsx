import React, { useEffect, useState } from "react";
import { useForm, Link, usePage } from "@inertiajs/react";
import ErrorAlert from '@/components/custom/error-alert';

interface Item {
    id: number;
    title: string;
    user_id: number;
    price_per_day: number;
    delayed_item_price_per_day: number;
    available_from: string;
    available_until: string;
}

interface PageProps extends Record<string, unknown> {
    items: Item[];
    user_id: number;
    selected_item_id: number;
}

export default function Create() {
    const { items, user_id } = usePage<PageProps>().props;

    const [selectedItem, setSelectedItem] = useState<Item | undefined>(undefined);

    const { data, setData, post, processing, errors } = useForm({
        item_id: "",
        renter_id: user_id,
        owner_id: "",
        start_date: "",
        end_date: "",
        total_price: "",
        status: "pending",
    });

    const [generalError, setGeneralError] = useState<string | null>(null);

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();

        setGeneralError(null); // Önceki hatayı sıfırla

        if (!data.owner_id || !data.item_id) {
            alert("Lütfen bir eşya seçin.");
            return;
        }

        post(route("rental.store"), {
            onSuccess: () => {
                console.log("Form başarıyla gönderildi.");
            },
            onError: (errs) => {
                console.log("Form gönderme hatası:", errs);
                // Burada errs tipini any gibi alabilir veya typeof ile kontrol edebilirsin
                if (typeof errs === "object" && errs.error) {
                    setGeneralError(errs.error as string);
                } else {
                    setGeneralError("Bilinmeyen bir hata oluştu.");
                }
            },
        });
    }

    function handleItemChange(e: React.ChangeEvent<HTMLSelectElement>) {
        const selected = items.find((item) => item.id === Number(e.target.value));
        setData("item_id", e.target.value);
        if (selected) {
            setSelectedItem(selected);
            setData("owner_id", String(selected.user_id));
        }

    }

    useEffect(() => {
        if (data.start_date && data.end_date && selectedItem?.price_per_day) {
            const start = new Date(data.start_date);
            const end = new Date(data.end_date);
            const days = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;

            if (days > 0) {
                const total = days * selectedItem.price_per_day;
                setData("total_price", total.toFixed(2));
            }
        }
    }, [data.start_date, data.end_date, selectedItem, setData]);

    return (
        <div className="p-8 max-w-2xl mx-auto text-gray-900 dark:text-white">
            <h1 className="text-2xl font-bold mb-6">🆕 Yeni Kiralama Talebi</h1>

            <ErrorAlert message={generalError ?? undefined} />

            <form onSubmit={handleSubmit} className="space-y-6 bg-white dark:bg-gray-900 p-6 rounded-lg shadow-md">
                {/* Item Seçimi */}
                <div>
                    <label className="block text-sm font-medium mb-1">Eşya</label>
                    <select
                        value={data.item_id}
                        onChange={handleItemChange}
                        className={`border rounded-lg px-4 py-2 w-full bg-white dark:bg-gray-800 text-gray-900 dark:text-white ${
                            errors.item_id ? "border-red-500" : "border-gray-300 dark:border-gray-600"
                        }`}
                    >
                        <option value="">Seçiniz</option>
                        {items.map((item) => (
                            <option key={item.id} value={item.id}>
                                {item.title}
                            </option>
                        ))}
                    </select>
                    {errors.item_id && <p className="text-red-500">{errors.item_id}</p>}
                </div>

                {/* Item Bilgileri */}
                {selectedItem && (
                    <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg shadow text-sm space-y-1">
                        <p><strong>Günlük Fiyat:</strong> ₺{selectedItem.price_per_day}</p>
                        <p><strong>Gecikme Fiyatı:</strong> ₺{selectedItem.delayed_item_price_per_day}</p>
                        <p><strong>Müsaitlik:</strong> {selectedItem.available_from} - {selectedItem.available_until}</p>
                    </div>
                )}

                {/* Kiralama Tarihleri */}
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Başlangıç Tarihi</label>
                        <input
                            type="date"
                            value={data.start_date}
                            min={selectedItem?.available_from}
                            max={selectedItem?.available_until}
                            onChange={(e) => setData("start_date", e.target.value)}
                            className={`border rounded-lg px-4 py-2 w-full bg-white dark:bg-gray-800 text-gray-900 dark:text-white ${
                                errors.start_date ? "border-red-500" : "border-gray-300 dark:border-gray-600"
                            }`}
                        />
                        {errors.start_date && <p className="text-red-500">{errors.start_date}</p>}
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Bitiş Tarihi</label>
                        <input
                            type="date"
                            value={data.end_date}
                            min={selectedItem?.available_from}
                            max={selectedItem?.available_until}
                            onChange={(e) => setData("end_date", e.target.value)}
                            className={`border rounded-lg px-4 py-2 w-full bg-white dark:bg-gray-800 text-gray-900 dark:text-white ${
                                errors.end_date ? "border-red-500" : "border-gray-300 dark:border-gray-600"
                            }`}
                        />
                        {errors.end_date && <p className="text-red-500">{errors.end_date}</p>}
                    </div>
                </div>

                {/* Toplam Fiyat (readonly) */}
                <div>
                    <label className="block text-sm font-medium mb-1">Toplam Fiyat</label>
                    <input
                        type="number"
                        value={data.total_price}
                        readOnly
                        className={`border rounded-lg px-4 py-2 w-full bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white ${
                            errors.total_price ? "border-red-500" : "border-gray-300 dark:border-gray-600"
                        }`}
                    />
                    {errors.total_price && <p className="text-red-500">{errors.total_price}</p>}
                </div>

                {/* Gizli Alanlar */}
                <input type="hidden" value={data.renter_id} name="renter_id" />
                <input type="hidden" value={data.owner_id} name="owner_id" />
                <input type="hidden" value={data.status} name="status" />

                {/* Butonlar */}
                <div className="flex gap-4">
                    <button
                        type="submit"
                        disabled={processing}
                        className={`px-5 py-2 rounded-lg text-white ${
                            processing
                                ? "bg-blue-300 dark:bg-blue-500 cursor-not-allowed"
                                : "bg-blue-600 hover:bg-blue-700 dark:hover:bg-blue-800"
                        }`}
                    >
                        {processing ? "Gönderiliyor..." : "Talep Oluştur"}
                    </button>
                    <Link
                        href={route("rental.index")}
                        className="px-5 py-2 rounded-lg bg-gray-300 hover:bg-gray-400 dark:bg-gray-700 dark:hover:bg-gray-600 text-black dark:text-white"
                    >
                        Geri
                    </Link>
                </div>
            </form>
        </div>
    );
}
