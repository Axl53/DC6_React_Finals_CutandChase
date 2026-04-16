import StoreLayout from '@/Layouts/StoreLayout';
import { formatCurrency, paymentLabels } from '@/lib/store';
import { Head, useForm } from '@inertiajs/react';

export default function CheckoutIndex({ cart, customer }) {
    const { data, setData, post, processing, errors } = useForm({
        shipping_name: customer.name || '',
        shipping_phone: customer.phone || '',
        shipping_address: '',
        shipping_city: '',
        notes: '',
        payment_method: 'cod',
    });

    const submit = (event) => {
        event.preventDefault();
        post(route('checkout.store'));
    };

    return (
        <StoreLayout>
            <Head title="Checkout" />

            <form onSubmit={submit} className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
                <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
                    <h1 className="text-3xl font-black text-slate-900">Shipping information</h1>
                    <div className="mt-6 grid gap-4 md:grid-cols-2">
                        <input value={data.shipping_name} onChange={(e) => setData('shipping_name', e.target.value)} placeholder="Full name" className="rounded-2xl border-slate-200" />
                        <input value={data.shipping_phone} onChange={(e) => setData('shipping_phone', e.target.value)} placeholder="Phone" className="rounded-2xl border-slate-200" />
                        <input value={data.shipping_address} onChange={(e) => setData('shipping_address', e.target.value)} placeholder="Address" className="rounded-2xl border-slate-200 md:col-span-2" />
                        <input value={data.shipping_city} onChange={(e) => setData('shipping_city', e.target.value)} placeholder="City" className="rounded-2xl border-slate-200" />
                        <textarea value={data.notes} onChange={(e) => setData('notes', e.target.value)} placeholder="Order notes" rows="4" className="rounded-2xl border-slate-200 md:col-span-2" />
                    </div>
                    <div className="mt-6 grid gap-4 md:grid-cols-2">
                        {Object.entries(paymentLabels).map(([value, label]) => (
                            <button
                                key={value}
                                type="button"
                                onClick={() => setData('payment_method', value)}
                                className={`rounded-[1.5rem] border p-5 text-left ${
                                    data.payment_method === value
                                        ? 'border-lime-300 bg-lime-50'
                                        : 'border-slate-200 bg-white'
                                }`}
                            >
                                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">Payment method</p>
                                <p className="mt-2 text-lg font-bold text-slate-900">{label}</p>
                            </button>
                        ))}
                    </div>
                    {Object.values(errors).length ? (
                        <p className="mt-4 text-sm font-medium text-rose-600">{Object.values(errors)[0]}</p>
                    ) : null}
                </section>

                <aside className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
                    <h2 className="text-2xl font-black text-slate-900">Checkout summary</h2>
                    <div className="mt-6 space-y-3">
                        {cart.items.map((item) => (
                            <div key={item.id} className="flex justify-between rounded-full border border-slate-200 px-4 py-3 text-sm">
                                <span>{item.product.name}</span>
                                <span>{formatCurrency(item.line_total)}</span>
                            </div>
                        ))}
                        <div className="flex justify-between rounded-full border border-slate-200 px-4 py-3 text-sm">
                            <span>Shipping fee</span>
                            <span>{formatCurrency(cart.summary.shipping_fee)}</span>
                        </div>
                        <div className="flex justify-between rounded-full bg-blue-950 px-5 py-4 text-base font-bold text-white">
                            <span>Total</span>
                            <span>{formatCurrency(cart.summary.total)}</span>
                        </div>
                    </div>
                    <button type="submit" disabled={processing} className="mt-6 w-full rounded-full bg-lime-500 px-5 py-4 text-sm font-bold text-white">
                        {processing ? 'Placing order...' : 'Place Order'}
                    </button>
                </aside>
            </form>
        </StoreLayout>
    );
}
