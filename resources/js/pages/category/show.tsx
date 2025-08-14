import React from 'react';
import BackButtonCustom from '@/components/custom/back-button-custom';

interface Category {
    name: string;
    slug: string;
}

interface ShowProps {
    category: Category;
    message?: string;
}

export default function Show({ category, message }: ShowProps) {

    return (
        <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white p-6">
            <div className="max-w-2xl mx-auto bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">

                <BackButtonCustom fallbackRoute="category.index" label="Geri" />

                <h1 className="text-2xl font-bold mb-4">Kategori Detayı</h1>

                {message && (
                    <p className="text-green-600 dark:text-green-400 mb-4 border border-green-300 dark:border-green-600 bg-green-50 dark:bg-green-900 rounded p-2">
                        {message}
                    </p>
                )}

                <div className="space-y-3 text-base">
                    <div><strong>Adı:</strong> {category.name}</div>
                    <div><strong>Slug:</strong> {category.slug}</div>
                </div>
            </div>
        </div>
    );
}


// import React from 'react';
//
// interface Category {
//     name: string;
//     slug: string;
// }
//
// interface ShowProps {
//     category: Category;
//     message?: string;
// }
//
// export default function Show({ category, message }: ShowProps) {
//     return (
//         <div className="p-4">
//             <h1 className="text-2xl font-bold mb-4">Kategori Detayı</h1>
//             {message && <p className="text-green-600 mb-4">{message}</p>}
//             <div className="space-y-2">
//                 <div><strong>Adı:</strong> {category.name}</div>
//                 <div><strong>Slug:</strong> {category.slug}</div>
//             </div>
//         </div>
//     );
// }
