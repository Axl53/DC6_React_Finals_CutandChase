import ProductCard from '@/Components/ProductCard';
import StoreLayout from '@/Layouts/StoreLayout';
import { Head, Link } from '@inertiajs/react';
import axios from 'axios';
import { useEffect, useState } from 'react';

export default function ProductsIndex({ catalog, categories, filters }) {
    const [state, setState] = useState(filters);
    const [results, setResults] = useState(catalog);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const controller = new AbortController();
        const timeout = setTimeout(async () => {
            setLoading(true);
            try {
                const response = await axios.get('/api/products', {
                    params: state,
                    signal: controller.signal,
                });
                setResults(response.data);
            } finally {
                setLoading(false);
            }
        }, 250);

        return () => {
            clearTimeout(timeout);
            controller.abort();
        };
    }, [state]);

    return (
        <StoreLayout>
            <Head title="Shop" />

            <div className="grid gap-8 xl:grid-cols-[280px_1fr]">
                <aside className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
                    <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-400">
                        Categories
                    </p>
                    <div className="mt-4 space-y-3">
                        <button
                            type="button"
                            onClick={() => setState((current) => ({ ...current, category: '' }))}
                            className="block text-left text-sm font-semibold text-slate-700"
                        >
                            All gear
                        </button>
                        {categories.map((category) => (
                            <button
                                key={category.id}
                                type="button"
                                onClick={() => setState((current) => ({ ...current, category: category.slug }))}
                                className="block text-left text-sm text-slate-600"
                            >
                                {category.name}
                            </button>
                        ))}
                    </div>
                </aside>

                <section>
                    <div className="rounded-[2rem] border border-slate-200 bg-white p-4 shadow-sm">
                        <div className="grid gap-3 md:grid-cols-[1fr_180px_180px]">
                            <input
                                value={state.search}
                                onChange={(event) => setState((current) => ({ ...current, search: event.target.value }))}
                                placeholder="Search discs, jerseys, cleats"
                                className="rounded-full border-slate-200"
                            />
                            <select
                                value={state.category}
                                onChange={(event) => setState((current) => ({ ...current, category: event.target.value }))}
                                className="rounded-full border-slate-200"
                            >
                                <option value="">Category</option>
                                {categories.map((category) => (
                                    <option key={category.id} value={category.slug}>
                                        {category.name}
                                    </option>
                                ))}
                            </select>
                            <select
                                value={state.sort}
                                onChange={(event) => setState((current) => ({ ...current, sort: event.target.value }))}
                                className="rounded-full border-slate-200"
                            >
                                <option value="popular">Sort: Popular</option>
                                <option value="price_low">Price: Low to High</option>
                                <option value="price_high">Price: High to Low</option>
                            </select>
                        </div>
                    </div>

                    <div className="mt-6 flex items-center justify-between">
                        <h1 className="text-3xl font-black text-slate-900">Ultimate shop</h1>
                        <p className="text-sm text-slate-500">
                            {loading ? 'Refreshing catalog...' : `${results.meta.total} products`}
                        </p>
                    </div>

                    <div className="mt-6 grid gap-6 lg:grid-cols-2">
                        {results.data.map((product) => (
                            <ProductCard
                                key={product.id}
                                product={product}
                                action={
                                    <Link
                                        href={route('products.show', product.slug)}
                                        className="inline-flex rounded-full bg-blue-900 px-5 py-2 text-sm font-semibold text-white"
                                    >
                                        View item
                                    </Link>
                                }
                            />
                        ))}
                    </div>

                    <div className="mt-6 flex flex-wrap gap-2">
                        {results.links
                            .filter((link) => link.url)
                            .map((link, index) => (
                                <button
                                    key={index}
                                    type="button"
                                    onClick={() => {
                                        const url = new URL(link.url);
                                        setState((current) => ({
                                            ...current,
                                            page: url.searchParams.get('page') || 1,
                                        }));
                                    }}
                                    className={`rounded-full px-4 py-2 text-sm font-semibold ${
                                        link.active
                                            ? 'bg-blue-900 text-white'
                                            : 'bg-white text-slate-600'
                                    }`}
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                />
                            ))}
                    </div>
                </section>
            </div>
        </StoreLayout>
    );
}
