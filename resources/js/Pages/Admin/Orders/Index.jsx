import AdminLayout from '@/Layouts/AdminLayout';
import { formatCurrency, paymentLabels, statusClasses } from '@/lib/store';
import { Head, Link } from '@inertiajs/react';

export default function AdminOrdersIndex({ orders }) {
    return (
        <AdminLayout>
            <Head title="Manage Orders" />

            <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-black text-slate-900">Order management</h1>
                        <p className="mt-2 text-slate-500">Track status, payment method, and fulfillment progress.</p>
                    </div>
                </div>

                <div className="mt-6 overflow-hidden rounded-[1.5rem] border border-slate-200">
                    <table className="min-w-full text-sm">
                        <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                            <tr>
                                <th className="px-4 py-4">Order</th>
                                <th className="px-4 py-4">Customer</th>
                                <th className="px-4 py-4">Total</th>
                                <th className="px-4 py-4">Payment</th>
                                <th className="px-4 py-4">Status</th>
                                <th className="px-4 py-4">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {orders.data.map((order) => (
                                <tr key={order.id} className="border-t border-slate-200">
                                    <td className="px-4 py-4">
                                        <p className="font-semibold text-slate-900">#{order.order_number}</p>
                                        <p className="text-xs text-slate-500">{order.items_count} items</p>
                                    </td>
                                    <td className="px-4 py-4 text-slate-600">{order.customer}</td>
                                    <td className="px-4 py-4 font-semibold text-blue-900">{formatCurrency(order.total)}</td>
                                    <td className="px-4 py-4 text-slate-600">{paymentLabels[order.payment_method]}</td>
                                    <td className="px-4 py-4">
                                        <span className={`rounded-full px-3 py-2 text-xs font-bold uppercase ${statusClasses[order.status]}`}>
                                            {order.status}
                                        </span>
                                    </td>
                                    <td className="px-4 py-4">
                                        <Link href={route('admin.orders.show', order.id)} className="rounded-full bg-blue-900 px-4 py-2 font-semibold text-white">
                                            View
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>
        </AdminLayout>
    );
}
