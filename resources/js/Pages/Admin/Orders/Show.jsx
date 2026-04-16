import AdminLayout from '@/Layouts/AdminLayout';
import { formatCurrency, paymentLabels, statusClasses } from '@/lib/store';
import { Head, useForm } from '@inertiajs/react';

export default function AdminOrderShow({ order }) {
    const form = useForm({ status: order.status });

    const submit = (event) => {
        event.preventDefault();
        form.patch(route('admin.orders.update', order.id));
    };

    return (
        <AdminLayout>
            <Head title={`Order ${order.order_number}`} />

            <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
                <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <div>
                            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-400">Order</p>
                            <h1 className="mt-2 text-3xl font-black text-slate-900">#{order.order_number}</h1>
                        </div>
                        <span className={`rounded-full px-4 py-2 text-sm font-bold uppercase ${statusClasses[order.status]}`}>
                            {order.status}
                        </span>
                    </div>

                    <div className="mt-6 space-y-3">
                        {order.items.map((item) => (
                            <div key={item.id} className="flex justify-between rounded-full border border-slate-200 px-4 py-3 text-sm">
                                <span>{item.product_name} × {item.quantity}</span>
                                <span>{formatCurrency(item.total_price)}</span>
                            </div>
                        ))}
                        <div className="flex justify-between rounded-full border border-slate-200 px-4 py-3 text-sm">
                            <span>Subtotal</span>
                            <span>{formatCurrency(order.summary.subtotal)}</span>
                        </div>
                        <div className="flex justify-between rounded-full border border-slate-200 px-4 py-3 text-sm">
                            <span>Shipping</span>
                            <span>{formatCurrency(order.summary.shipping_fee)}</span>
                        </div>
                        <div className="flex justify-between rounded-full bg-blue-950 px-5 py-4 text-base font-bold text-white">
                            <span>Total</span>
                            <span>{formatCurrency(order.summary.total)}</span>
                        </div>
                    </div>
                </section>

                <section className="space-y-6">
                    <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
                        <h2 className="text-2xl font-black text-slate-900">Customer</h2>
                        <div className="mt-4 space-y-2 text-sm text-slate-600">
                            <p>{order.customer.name}</p>
                            <p>{order.customer.email}</p>
                            <p>{order.customer.phone}</p>
                            <p>{paymentLabels[order.payment_method]}</p>
                        </div>
                    </div>

                    <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
                        <h2 className="text-2xl font-black text-slate-900">Shipping</h2>
                        <div className="mt-4 space-y-2 text-sm text-slate-600">
                            <p>{order.shipping.name}</p>
                            <p>{order.shipping.phone}</p>
                            <p>{order.shipping.address}</p>
                            <p>{order.shipping.city}</p>
                            <p>{order.shipping.notes || 'No notes added.'}</p>
                        </div>
                    </div>

                    <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
                        <h2 className="text-2xl font-black text-slate-900">Update status</h2>
                        <form onSubmit={submit} className="mt-4 space-y-4">
                            <select value={form.data.status} onChange={(e) => form.setData('status', e.target.value)} className="w-full rounded-2xl border-slate-200">
                                <option value="pending">Pending</option>
                                <option value="paid">Paid</option>
                                <option value="shipped">Shipped</option>
                                <option value="completed">Completed</option>
                            </select>
                            <button type="submit" className="w-full rounded-full bg-blue-900 px-5 py-3 text-sm font-bold text-white">
                                Save status
                            </button>
                        </form>
                    </div>
                </section>
            </div>
        </AdminLayout>
    );
}
