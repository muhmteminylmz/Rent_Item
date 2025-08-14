import React from 'react';
import { Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Head } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
];

export default function Dashboard() {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-8">
                {/* Kiralama Talepleri */}
                <Link
                    href={route('rental.index')}
                    className="rounded-xl shadow-lg p-6 text-white bg-indigo-600 hover:bg-indigo-700 transition transform hover:scale-105"
                >
                    <h2 className="text-xl font-bold mb-2">📋 Kiralama Talepleri</h2>
                    <p className="text-sm opacity-90">
                        Aktif ve geçmiş kiralama taleplerini görüntüle.
                    </p>
                </Link>

                {/* Diğer yönlendirmeler */}
                <Link
                    href={route('category.index')}
                    className="rounded-xl shadow-lg p-6 text-white bg-green-600 hover:bg-green-700 transition transform hover:scale-105"
                >
                    <h2 className="text-xl font-bold mb-2">📚 Kategoriler</h2>
                    <p className="text-sm opacity-90">
                        Kategori listesini yönet.
                    </p>
                </Link>

                <Link
                    href={route('item.index')}
                    className="rounded-xl shadow-lg p-6 text-white bg-blue-600 hover:bg-blue-700 transition transform hover:scale-105"
                >
                    <h2 className="text-xl font-bold mb-2">📦 Eşyalar</h2>
                    <p className="text-sm opacity-90">
                        Kiralanabilir eşyaları görüntüle.
                    </p>
                </Link>
            </div>
        </AppLayout>
    );
}
