import { Link } from '@inertiajs/react';

export default function CategoryCard({ category }) {
    return (
        <Link
            href={route('products.index', { category: category.slug })}
            className="group rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1"
        >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-xl font-black text-blue-900">
                {category.name.charAt(0)}
            </div>
            <h3 className="mt-4 text-lg font-semibold text-slate-900">
                {category.name}
            </h3>
            <p className="mt-1 text-sm text-slate-500">{category.description}</p>
            <p className="mt-4 text-sm font-semibold text-lime-600">
                {category.count} products
            </p>
        </Link>
    );
}
