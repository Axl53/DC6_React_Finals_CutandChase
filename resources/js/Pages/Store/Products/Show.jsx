import ProductCard from '@/Components/ProductCard';
import ProductImage from '@/Components/ProductImage';
import QuantitySelector from '@/Components/QuantitySelector';
import StoreLayout from '@/Layouts/StoreLayout';
import { formatCurrency } from '@/lib/store';
import { Head, router, usePage } from '@inertiajs/react';
import { useState } from 'react';

export default function ProductShow({ product, relatedProducts }) {
    const [quantity, setQuantity] = useState(1);
    const { auth } = usePage().props;

    const addToCart = () => {
        if (!auth.user) {
            router.get(route('login'));
            return;
        }

        router.post(
            route('cart.store'),
            { product_id: product.id, quantity },
            { preserveScroll: true },
        );
    };

    return (
        <StoreLayout>
            <Head title={product.name} />

            <section className="grid gap-10 lg:grid-cols-[1fr_1.05fr]">
                <div className="h-[420px] overflow-hidden rounded-[2.5rem] border border-slate-200 bg-white p-6 shadow-sm">
                    <ProductImage product={product} />
                </div>

                <div>
                    <p className="inline-flex rounded-full bg-blue-100 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-blue-900">
                        Best seller
                    </p>
                    <h1 className="mt-4 text-4xl font-black text-slate-900">{product.name}</h1>
                    <p className="mt-2 text-sm font-semibold text-amber-500">4.9 rating</p>
                    <p className="mt-6 text-4xl font-black text-blue-900">
                        {formatCurrency(product.price)}
                    </p>
                    <p className="mt-6 max-w-2xl text-base leading-7 text-slate-600">
                        {product.description}
                    </p>

                    <div className="mt-8 grid gap-4 sm:grid-cols-3">
                        {product.specs.map((spec) => (
                            <div key={spec.label} className="rounded-[1.5rem] border border-slate-200 bg-white p-4 shadow-sm">
                                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
                                    {spec.label}
                                </p>
                                <p className="mt-3 text-xl font-bold text-slate-900">{spec.value}</p>
                            </div>
                        ))}
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-4">
                        <QuantitySelector
                            quantity={quantity}
                            max={product.stock}
                            onDecrease={() => setQuantity((current) => Math.max(1, current - 1))}
                            onIncrease={() => setQuantity((current) => Math.min(product.stock, current + 1))}
                        />
                        <button
                            type="button"
                            onClick={addToCart}
                            className="rounded-full bg-amber-500 px-10 py-4 text-sm font-bold text-white shadow-lg shadow-amber-500/30"
                        >
                            Add to Cart
                        </button>
                    </div>
                </div>
            </section>

            <section className="mt-12">
                <h2 className="text-2xl font-black text-slate-900">Related gear</h2>
                <div className="mt-6 grid gap-6 lg:grid-cols-3">
                    {relatedProducts.map((related) => (
                        <ProductCard key={related.id} product={related} />
                    ))}
                </div>
            </section>
        </StoreLayout>
    );
}
