import React from 'react';
import { useForm, usePage, Link } from '@inertiajs/react';
import BackButtonCustom from '@/components/custom/back-button-custom';

interface User {
    id: number;
    name: string;
    email: string;
}

interface Category {
    id: number;
    name: string;
    slug: string;
}

interface Rental {
    id: number;
    item_id: number;
    renter_id: number;
    owner_id: number;
    start_date: string;
    end_date: string;
    completed_at?: string | null;
    total_price: number;
    status: string;
}

interface Item {
    id: number;
    user_id: number;
    category_id: number;
    title: string;
    description: string;
    price_per_day: number;
    delayed_item_price_per_day: number;
    delayed_item_price_increase_rate: number;
    created_at: string;
    location: string;
    available_from: string;
    available_until: string;
    status: string;

    user: User;
    category: Category;
    rentals?: Rental[];
}

interface Props extends Record<string, unknown> {
    rental: Rental;
    items: Item[];
}

export default function Edit() {
    const { rental, items } = usePage<Props>().props;

    const { data, setData, put, processing, errors } = useForm({
        item_id: rental.item_id,
        renter_id: rental.renter_id,
        owner_id: rental.owner_id,
        start_date: rental.start_date,
        end_date: rental.end_date,
        total_price: rental.total_price,
    });

    const selectedItem = items.find(item => item.id === data.item_id);

    function submit(e: React.FormEvent) {
        e.preventDefault();
        put(route('rental.update', rental.id));
    }

    return (
        <div className="p-8 max-w-2xl mx-auto text-gray-900 dark:text-white">
            <BackButtonCustom label="Geri" fallbackRoute="rental.index" />
            <h1 className="text-2xl font-bold mb-6">🛠️ Kiralama Düzenle</h1>

            <form onSubmit={submit} className="space-y-6 bg-white dark:bg-gray-900 p-6 rounded-lg shadow-md">
                {/* Eşya Seçimi */}
                <div>
                    <label className="block text-sm font-medium mb-1">Eşya</label>
                    <select
                        value={data.item_id}
                        onChange={e => setData('item_id', Number(e.target.value))}
                        disabled
                        className="border rounded-lg px-4 py-2 w-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-white"
                    >
                        {items.map(item => (
                            <option key={item.id} value={item.id}>
                                {item.title}
                            </option>
                        ))}
                    </select>
                    {errors.item_id && <div className="text-red-500">{errors.item_id}</div>}
                </div>

                {/* Bilgilendirme: Fiyat Bilgileri */}
                {selectedItem && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">💰 Günlük Fiyat</label>
                            <input
                                type="text"
                                value={`${selectedItem.price_per_day} ₺`}
                                disabled
                                className="border rounded-lg px-4 py-2 w-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-white"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1">⚠️ Gecikme Fiyatı (günlük)</label>
                            <input
                                type="text"
                                value={`${selectedItem.delayed_item_price_per_day} ₺`}
                                disabled
                                className="border rounded-lg px-4 py-2 w-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-white"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1">📈 Gecikme Artış Oranı (%)</label>
                            <input
                                type="text"
                                value={`${selectedItem.delayed_item_price_increase_rate} %`}
                                disabled
                                className="border rounded-lg px-4 py-2 w-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-white"
                            />
                        </div>
                    </div>
                )}

                {/* Tarihler */}
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Başlangıç Tarihi</label>
                        <input
                            type="date"
                            value={data.start_date}
                            onChange={e => setData('start_date', e.target.value)}
                            className="border rounded-lg px-4 py-2 w-full"
                        />
                        {errors.start_date && <div className="text-red-500">{errors.start_date}</div>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">Bitiş Tarihi</label>
                        <input
                            type="date"
                            value={data.end_date}
                            onChange={e => setData('end_date', e.target.value)}
                            className="border rounded-lg px-4 py-2 w-full"
                        />
                        {errors.end_date && <div className="text-red-500">{errors.end_date}</div>}
                    </div>
                </div>

                {/* Toplam Fiyat */}
                <div>
                    <label className="block text-sm font-medium mb-1">Toplam Fiyat</label>
                    <input
                        type="number"
                        value={data.total_price}
                        disabled
                        onChange={e => setData('total_price', Number(e.target.value))}
                        className="border rounded-lg px-4 py-2 w-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-white"
                    />
                    {errors.total_price && <div className="text-red-500">{errors.total_price}</div>}
                </div>

                {/* Submit Butonu */}
                <button
                    type="submit"
                    disabled={processing}
                    className="px-5 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
                >
                    Güncelle
                </button>
            </form>

            <Link href={route('rental.index')} className="mt-4 inline-block text-blue-600 hover:underline">
                ← Geri
            </Link>
        </div>
    );
}
