import React from 'react';
import { Link, usePage} from '@inertiajs/react';
import BackButtonCustom from '@/components/custom/back-button-custom';

type Category = {
    id: number;
    name: string;
    slug: string;
};

type Props = {
    categories: Category[];
    is_admin: boolean;
    message?: string;
};


export default function Index({ categories, message }: Props) {
    const {is_admin} = usePage<Props>().props;

    return (
        <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white p-6">
            <div className="max-w-3xl mx-auto bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">

                <BackButtonCustom fallbackRoute="dashboard" label="Geri" />
                <h1 className="text-2xl font-bold mb-4">📚 Kategori Listesi</h1>

                {message && (
                    <p className="text-green-600 dark:text-green-400 mb-4 border border-green-300 dark:border-green-600 bg-green-50 dark:bg-green-900 rounded p-2">
                        {message}
                    </p>
                )}

                {is_admin && (
                    <Link
                        href="/category/create"
                        className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded inline-block mb-6 transition"
                    >
                        + Yeni Kategori
                    </Link>
                )}

                <ul className="list-disc list-inside space-y-4">
                    {categories.map((category: Category) => (
                        <li key={category.id}>
                            <div className="font-medium">
                                {category.name} <span className="text-sm text-gray-500 dark:text-gray-400">({category.slug})</span>
                            </div>
                            <div className="mt-1 space-x-3 text-sm">
                                {is_admin && (

                                    <Link href={`/category/edit/${category.id}`} className="text-blue-600 dark:text-blue-400 hover:underline">
                                        Düzenle
                                    </Link>
                                )}
                                {is_admin && (
                                    <Link
                                    href={`/category/delete/${category.id}`}
                                method="delete"
                                as="button"
                                className="text-red-600 dark:text-red-400 hover:underline"
                            >
                                Sil
                            </Link>
                                    )}
                                <Link href={`/category/${category.id}`} className="text-gray-600 dark:text-gray-300 hover:underline">
                                    Detay
                                </Link>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}


// import React from 'react';
// import { Link } from '@inertiajs/react';
//
// type Category = {
//     id: number;
//     name: string;
//     slug: string;
// };
//
// type Props = {
//     categories: Category[];
//     message?: string;
// };
//
// export default function Index({ categories, message }: Props) {
//     return (
//         <div className="p-4">
//             <h1 className="text-2xl font-bold mb-4">Kategori Listesi</h1>
//             {message && <p className="text-green-600 mb-4">{message}</p>}
//             <Link href="/category/create" className="bg-green-600 text-white px-4 py-2 rounded inline-block mb-4">
//                 Yeni Kategori
//             </Link>
//             <ul className="list-disc list-inside space-y-2">
//                 {categories.map((category: Category) => (
//                     <li key={category.id}>
//                         {category.name} ({category.slug})
//                         <div className="mt-1 space-x-2">
//                             <Link href={`/category/edit/${category.id}`} className="text-blue-600">Düzenle</Link>
//                             <Link href={`/category/delete/${category.id}`} method="delete" as="button" className="text-red-600">Sil</Link>
//                             <Link href={`/category/${category.id}`} className="text-gray-600">Detay</Link>
//                         </div>
//                     </li>
//                 ))}
//             </ul>
//         </div>
//     );
// }
