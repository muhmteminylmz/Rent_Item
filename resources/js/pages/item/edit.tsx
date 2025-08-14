import React from "react";
import { useForm, Link, usePage } from "@inertiajs/react";
import BackButtonCustom from '@/components/custom/back-button-custom';

interface Item {
    id: number;
    title: string;
    description?: string;
    category_id?: number;
    user_id?: number;
    price_per_day?: number;
    location?: string;
    available_from?: string;
    available_until?: string;
}

export default function Edit() {
    const { item, categories } = usePage<{
        item: Item;
        categories: { id: number; name: string }[];
    }>().props;

    const { data, setData, put, processing, errors } = useForm({
        title: item.title || "",
        description: item.description || "",
        price_per_day: item.price_per_day || "",
        category_id: item.category_id || "",
        location: item.location || "",
        available_from: item.available_from || "",
        available_until: item.available_until || "",
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(route("item.update", item.id), {
            onSuccess: () => alert("Güncelleme başarılı!"),
            onError: (errors) => alert("Hata oluştu: " + JSON.stringify(errors)),
        });
    };

    return (
        <section className="min-h-screen bg-gray-50 dark:bg-gray-950 p-8 flex justify-center items-start text-gray-900 dark:text-white">
            <div className="w-full max-w-2xl bg-white dark:bg-gray-900 shadow-md rounded-lg p-6 space-y-6">
                <BackButtonCustom label="Geri" fallbackRoute="item.index" />
                <header>
                    <h1 className="text-2xl font-semibold text-gray-800 dark:text-white">🎯 İlanı Düzenle</h1>
                </header>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <FormGroup label="Başlık" error={errors.title}>
                        <input
                            type="text"
                            className="form-input bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-300 dark:border-gray-600 rounded px-4 py-2 w-full"
                            value={data.title}
                            onChange={(e) => setData("title", e.target.value)}
                        />
                    </FormGroup>

                    <FormGroup label="Açıklama" error={errors.description}>
                        <textarea
                            className="form-input h-24 bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-300 dark:border-gray-600 rounded px-4 py-2 w-full"
                            value={data.description}
                            onChange={(e) => setData("description", e.target.value)}
                        />
                    </FormGroup>

                    <FormGroup label="Fiyat (günlük)" error={errors.price_per_day}>
                        <div className="relative">
                            <input
                                type="number"
                                className="form-input bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-300 dark:border-gray-600 rounded px-4 py-2 w-full pr-12"
                                value={data.price_per_day}
                                onChange={(e) => setData("price_per_day", parseFloat(e.target.value))}
                            />
                            <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 pointer-events-none">
      TL
    </span>
                        </div>
                    </FormGroup>



                    <FormGroup label="Kategori" error={errors.category_id}>
                        <select
                            className="form-input bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-300 dark:border-gray-600 rounded px-4 py-2 w-full"
                            value={data.category_id}
                            onChange={(e) => setData("category_id", Number(e.target.value))}
                        >
                            <option value="">Kategori Seçin</option>
                            {categories.map((cat) => (
                                <option key={cat.id} value={cat.id}>
                                    {cat.name}
                                </option>
                            ))}
                        </select>
                    </FormGroup>

                    <FormGroup label="Konum" error={errors.location}>
                        <input
                            type="text"
                            className="form-input bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-300 dark:border-gray-600 rounded px-4 py-2 w-full"
                            value={data.location}
                            onChange={(e) => setData("location", e.target.value)}
                        />
                    </FormGroup>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormGroup label="Uygunluk Başlangıç" error={errors.available_from}>
                            <input
                                type="date"
                                className="form-input bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-300 dark:border-gray-600 rounded px-4 py-2 w-full"
                                value={data.available_from}
                                onChange={(e) => setData("available_from", e.target.value)}
                            />
                        </FormGroup>

                        <FormGroup label="Uygunluk Bitiş" error={errors.available_until}>
                            <input
                                type="date"
                                className="form-input bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-300 dark:border-gray-600 rounded px-4 py-2 w-full"
                                value={data.available_until}
                                onChange={(e) => setData("available_until", e.target.value)}
                            />
                        </FormGroup>
                    </div>

                    <div className="flex justify-between pt-4">
                        <Link
                            href={route("item.index")}
                            className="px-4 py-2 bg-gray-300 dark:bg-gray-700 text-gray-800 dark:text-white rounded hover:bg-gray-400 dark:hover:bg-gray-600 transition"
                        >
                            Geri
                        </Link>
                        <button
                            type="submit"
                            disabled={processing}
                            className="px-6 py-2 bg-blue-600 dark:bg-blue-700 text-white rounded hover:bg-blue-700 dark:hover:bg-blue-800 transition"
                        >
                            Güncelle
                        </button>
                    </div>
                </form>
            </div>
        </section>
    );
}

type FormGroupProps = {
    label: string;
    children: React.ReactNode;
    error?: string;
};

const FormGroup = ({ label, children, error }: FormGroupProps) => (
    <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{label}</label>
        {children}
        {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
);
