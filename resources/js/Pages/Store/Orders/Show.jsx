import StoreLayout from '@/Layouts/StoreLayout';
import { formatCurrency, paymentLabels, statusClasses } from '@/lib/store';
import { Head, Link } from '@inertiajs/react';

export default function OrderShow({ order }) {
    return (
        <StoreLayout>
            <Head title={`Order ${order.order_number}`} />

            <section className="rounded-[2rem] bg-blue-950 p-8 text-center text-white shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/60">Order received</p>
                <h1 className="mt-4 text-5xl font-black">Thank you!</h1>
                <p className="mt-4 text-white/75">
                    Your order #{order.order_number} has been received and is now being prepared for dispatch.
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <span className={`rounded-full px-4 py-2 text-sm font-bold ${statusClasses[order.status]}`}>
                        {order.status}
                    </span>
                    <span className="rounded-full bg-white/10 px-4 py-2 text-sm font-bold">
                        {paymentLabels[order.payment_method]}
                    </span>
                    <Link href={route('products.index')} className="rounded-full bg-amber-500 px-5 py-2 text-sm font-bold text-white">
                        Continue Shopping
                    </Link>
                </div>
            </section>

            <section className="mt-8 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-2xl font-black text-slate-900">Order details</h2>
                <div className="mt-6 space-y-3">
                    {order.items.map((item) => (
                        <div key={item.id} className="flex justify-between rounded-full border border-slate-200 px-4 py-3 text-sm">
                            <span>{item.product_name}</span>
                            <span>{formatCurrency(item.total_price)}</span>
                        </div>
                    ))}
                    <div className="flex justify-between rounded-full bg-blue-950 px-5 py-4 text-base font-bold text-white">
                        <span>Total paid on delivery</span>
                        <span>{formatCurrency(order.total)}</span>
                    </div>
                </div>
            </section>
        </StoreLayout>
    );
}
