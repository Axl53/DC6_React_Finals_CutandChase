import AdminLayout from '@/Layouts/AdminLayout';
import { formatCurrency, statusClasses } from '@/lib/store';
import { Head, Link } from '@inertiajs/react';

function StatCard({ label, value }) {
    return (
        <div className="rounded-[1.75rem] border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
                {label}
            </p>
            <p className="mt-3 text-4xl font-black text-blue-900">{value}</p>
        </div>
    );
}

export default function Dashboard({ stats, topCategories, lowStockProducts, recentOrders }) {
    return (
        <AdminLayout>
            <Head title="Admin Dashboard" />

            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
                <StatCard label="Total sales" value={formatCurrency(stats.sales)} />
                <StatCard label="Orders" value={stats.orders} />
                <StatCard label="Customers" value={stats.customers} />
                <StatCard label="Low stock" value={String(stats.low_stock).padStart(2, '0')} />
            </div>

            <div className="mt-6 grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
                <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
                    <h2 className="text-2xl font-black text-slate-900">Top categories</h2>
                    <div className="mt-6 space-y-5">
                        {topCategories.map((category) => (
                            <div key={category.name}>
                                <div className="mb-2 flex items-center justify-between text-sm font-semibold text-slate-700">
                                    <span>{category.name}</span>
                                    <span>{category.count} products</span>
                                </div>
                                <div className="h-3 rounded-full bg-slate-100">
                                    <div
                                        className="h-3 rounded-full bg-gradient-to-r from-blue-700 to-lime-400"
                                        style={{ width: `${Math.max(15, category.count * 14)}%` }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
                    <h2 className="text-2xl font-black text-slate-900">Low stock alerts</h2>
                    <div className="mt-6 space-y-3">
                        {lowStockProducts.map((product) => (
                            <div key={product.id} className="flex items-center justify-between rounded-[1.5rem] border border-slate-200 px-4 py-3">
                                <div>
                                    <p className="font-semibold text-slate-900">{product.name}</p>
                                    <p className="text-sm text-slate-500">{product.stock} units left</p>
                                </div>
                                <Link href={route('admin.products.index')} className="rounded-full bg-blue-100 px-4 py-2 text-xs font-bold text-blue-900">
                                    Restock
                                </Link>
                            </div>
                        ))}
                    </div>
                </section>
            </div>

            <section className="mt-6 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-black text-slate-900">Recent orders</h2>
                    <Link href={route('admin.orders.index')} className="text-sm font-semibold text-blue-900">
                        Manage orders
                    </Link>
                </div>
                <div className="mt-6 space-y-3">
                    {recentOrders.map((order) => (
                        <div key={order.id} className="flex flex-col gap-3 rounded-[1.5rem] border border-slate-200 px-4 py-4 md:flex-row md:items-center md:justify-between">
                            <div>
                                <p className="font-semibold text-slate-900">#{order.order_number} • {order.customer}</p>
                                <p className="text-sm text-slate-500">{order.items_count} items • {formatCurrency(order.total)}</p>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className={`rounded-full px-3 py-2 text-xs font-bold uppercase ${statusClasses[order.status]}`}>
                                    {order.status}
                                </span>
                                <Link href={route('admin.orders.show', order.id)} className="rounded-full bg-blue-900 px-4 py-2 text-sm font-bold text-white">
                                    View
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </AdminLayout>
    );
}
