import React from "react";
import { useForm, Link, usePage } from "@inertiajs/react";
interface Category {
    id: number;
    name: string;
}

export default function Create() {
    const { categories, user_id } = usePage<{ categories: Category[], user_id: number }>().props;

    const { data, setData, post, processing, errors } = useForm({
        user_id: user_id,
        category_id: "",
        title: "",
        description: "",
        price_per_day: "",
        location: "",
        available_from: "",
        available_until: "",
        status: "available",
    });

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        post(route("item.store"));
    }

    return (
        <div className="p-8 max-w-2xl mx-auto text-gray-900 dark:text-white">
            <h1 className="text-2xl font-bold mb-6">🆕 Yeni Item Oluştur</h1>

            <form onSubmit={handleSubmit} className="space-y-6 bg-white dark:bg-gray-900 p-6 rounded-lg shadow-md">
                {/* Kategori */}
                <div>
                    <label className="block text-sm font-medium mb-1">Kategori</label>
                    <select
                        value={data.category_id}
                        onChange={(e) => setData("category_id", e.target.value)}
                        className={`border rounded-lg px-4 py-2 w-full bg-white dark:bg-gray-800 text-gray-900 dark:text-white ${
                            errors.category_id ? "border-red-500" : "border-gray-300 dark:border-gray-600"
                        }`}
                    >
                        <option value="">Seçiniz</option>
                        {categories.map((cat) => (
                            <option key={cat.id} value={cat.id}>
                                {cat.name}
                            </option>
                        ))}
                    </select>
                    {errors.category_id && <p className="text-red-500">{errors.category_id}</p>}
                </div>

                {/* Başlık */}
                <div>
                    <label className="block text-sm font-medium mb-1">Başlık</label>
                    <input
                        type="text"
                        value={data.title}
                        onChange={(e) => setData("title", e.target.value)}
                        className={`border rounded-lg px-4 py-2 w-full bg-white dark:bg-gray-800 text-gray-900 dark:text-white ${
                            errors.title ? "border-red-500" : "border-gray-300 dark:border-gray-600"
                        }`}
                    />
                    {errors.title && <p className="text-red-500">{errors.title}</p>}
                </div>

                {/* Açıklama */}
                <div>
                    <label className="block text-sm font-medium mb-1">Açıklama</label>
                    <textarea
                        value={data.description}
                        onChange={(e) => setData("description", e.target.value)}
                        className={`border rounded-lg px-4 py-2 w-full bg-white dark:bg-gray-800 text-gray-900 dark:text-white ${
                            errors.description ? "border-red-500" : "border-gray-300 dark:border-gray-600"
                        }`}
                    />
                    {errors.description && <p className="text-red-500">{errors.description}</p>}
                </div>

                {/* Günlük Fiyat */}
                <div>
                    <label className="block text-sm font-medium mb-1">Günlük Fiyat</label>
                    <input
                        type="number"
                        value={data.price_per_day}
                        onChange={(e) => setData("price_per_day", e.target.value)}
                        className={`border rounded-lg px-4 py-2 w-full bg-white dark:bg-gray-800 text-gray-900 dark:text-white ${
                            errors.price_per_day ? "border-red-500" : "border-gray-300 dark:border-gray-600"
                        }`}
                    />
                    {errors.price_per_day && <p className="text-red-500">{errors.price_per_day}</p>}
                </div>

                {/* Konum */}
                <div>
                    <label className="block text-sm font-medium mb-1">Konum</label>
                    <input
                        type="text"
                        value={data.location}
                        onChange={(e) => setData("location", e.target.value)}
                        className={`border rounded-lg px-4 py-2 w-full bg-white dark:bg-gray-800 text-gray-900 dark:text-white ${
                            errors.location ? "border-red-500" : "border-gray-300 dark:border-gray-600"
                        }`}
                    />
                    {errors.location && <p className="text-red-500">{errors.location}</p>}
                </div>

                {/* Tarihler */}
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Müsait Başlangıç</label>
                        <input
                            type="date"
                            value={data.available_from}
                            onChange={(e) => setData("available_from", e.target.value)}
                            className={`border rounded-lg px-4 py-2 w-full bg-white dark:bg-gray-800 text-gray-900 dark:text-white ${
                                errors.available_from ? "border-red-500" : "border-gray-300 dark:border-gray-600"
                            }`}
                        />
                        {errors.available_from && <p className="text-red-500">{errors.available_from}</p>}
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Müsait Bitiş</label>
                        <input
                            type="date"
                            value={data.available_until}
                            onChange={(e) => setData("available_until", e.target.value)}
                            className={`border rounded-lg px-4 py-2 w-full bg-white dark:bg-gray-800 text-gray-900 dark:text-white ${
                                errors.available_until ? "border-red-500" : "border-gray-300 dark:border-gray-600"
                            }`}
                        />
                        {errors.available_until && <p className="text-red-500">{errors.available_until}</p>}
                    </div>
                </div>

                {/* Durum */}
                <div>
                    <label className="block text-sm font-medium mb-1">Durum</label>
                    <select
                        value={data.status}
                        onChange={(e) => setData("status", e.target.value)}
                        className={`border rounded-lg px-4 py-2 w-full bg-white dark:bg-gray-800 text-gray-900 dark:text-white ${
                            errors.status ? "border-red-500" : "border-gray-300 dark:border-gray-600"
                        }`}
                    >
                        <option value="available">Müsait</option>
                        <option value="unavailable">Müsait Değil</option>
                    </select>
                    {errors.status && <p className="text-red-500">{errors.status}</p>}
                </div>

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
                        {processing ? "Kaydediliyor..." : "Kaydet"}
                    </button>
                    <Link
                        href={route("item.index")}
                        className="px-5 py-2 rounded-lg bg-gray-300 hover:bg-gray-400 dark:bg-gray-700 dark:hover:bg-gray-600 text-black dark:text-white"
                    >
                        Geri
                    </Link>
                </div>
            </form>
        </div>
    );
}
