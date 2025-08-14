import React, { useState, ChangeEvent, FormEvent } from 'react';
import { router } from '@inertiajs/react';
import { ArrowLeftIcon } from '@heroicons/react/24/outline';
import BackButtonCustom from '@/components/custom/back-button-custom';

interface CreateProps {
    message?: string;
}

interface FormState {
    [key: string]: string;
    name: string;
    slug: string;
}

export default function Create({ message }: CreateProps) {
    const [form, setForm] = useState<FormState>({ name: '', slug: '' });

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        router.post('/category/store', form);
    };

    return (
        <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white p-6">
            <div className="max-w-md mx-auto bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                <BackButtonCustom fallbackRoute="category.index" label="Geri" />


                <h1 className="text-2xl font-bold mb-4">🗂️ Yeni Kategori Oluştur</h1>

                {message && (
                    <p className="text-green-600 dark:text-green-400 mb-4 border border-green-300 dark:border-green-600 bg-green-50 dark:bg-green-900 rounded p-2">
                        {message}
                    </p>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <input
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            placeholder="Kategori Adı"
                            required
                            className="w-full p-2 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
                        />
                    </div>

                    <div>
                        <input
                            name="slug"
                            value={form.slug}
                            onChange={handleChange}
                            placeholder="Slug"
                            required
                            className="w-full p-2 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
                        />
                    </div>

                    <button
                        type="submit"
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded transition"
                    >
                        Kaydet
                    </button>
                </form>
            </div>
        </div>
    );
}
