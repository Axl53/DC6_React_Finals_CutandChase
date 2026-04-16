import ProductImage from '@/Components/ProductImage';
import { formatCurrency } from '@/lib/store';
import { Link } from '@inertiajs/react';

export default function ProductCard({ product, action }) {
    return (
        <div className="rounded-[2rem] border border-slate-200 bg-white p-4 shadow-[0_24px_80px_-52px_rgba(15,23,42,0.35)] transition hover:-translate-y-1">
            <Link href={route('products.show', product.slug)} className="block">
                <div className="h-48">
                    <ProductImage product={product} />
                </div>
                <div className="mt-4 flex items-start justify-between gap-3">
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-amber-500">
                            {product.category?.name}
                        </p>
                        <h3 className="mt-2 text-lg font-semibold text-slate-900">
                            {product.name}
                        </h3>
                        <p className="mt-1 text-sm text-slate-500">
                            {product.short_description}
                        </p>
                    </div>
                    <span className="text-lg font-bold text-blue-900">
                        {formatCurrency(product.price)}
                    </span>
                </div>
            </Link>
            {action ? <div className="mt-4">{action}</div> : null}
        </div>
    );
}
