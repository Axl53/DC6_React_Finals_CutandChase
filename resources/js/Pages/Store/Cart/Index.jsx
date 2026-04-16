import ProductImage from '@/Components/ProductImage';
import QuantitySelector from '@/Components/QuantitySelector';
import StoreLayout from '@/Layouts/StoreLayout';
import { formatCurrency } from '@/lib/store';
import { Head, Link, router } from '@inertiajs/react';
import axios from 'axios';
import { useState } from 'react';

export default function CartIndex({ cart }) {
    const [state, setState] = useState(cart);
    const [busyId, setBusyId] = useState(null);

    const updateQuantity = async (item, quantity) => {
        setBusyId(item.id);
        const response = await axios.patch(`/api/cart-items/${item.id}`, { quantity });
        setState(response.data.cart);
        setBusyId(null);
    };

    const removeItem = async (itemId) => {
        setBusyId(itemId);
        const response = await axios.delete(`/api/cart-items/${itemId}`);
        setState(response.data.cart);
        setBusyId(null);
    };

    return (
        <StoreLayout>
            <Head title="Cart" />

            <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
                <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
                    <div className="flex items-center justify-between">
                        <h1 className="text-3xl font-black text-slate-900">Your cart</h1>
                        <Link href={route('products.index')} className="text-sm font-semibold text-blue-900">
                            Continue shopping
                        </Link>
                    </div>

                    <div className="mt-6 space-y-4">
                        {state.items.map((item) => (
                            <div key={item.id} className="grid gap-4 rounded-[1.5rem] border border-slate-200 p-4 md:grid-cols-[120px_1fr_auto]">
                                <div className="h-28">
                                    <ProductImage product={item.product} />
                                </div>
                                <div>
                                    <h2 className="text-lg font-bold text-slate-900">{item.product.name}</h2>
                                    <p className="text-sm text-slate-500">{item.product.category}</p>
                                    <div className="mt-4 flex flex-wrap items-center gap-4">
                                        <QuantitySelector
                                            quantity={item.quantity}
                                            max={item.product.stock}
                                            onDecrease={() => updateQuantity(item, Math.max(1, item.quantity - 1))}
                                            onIncrease={() => updateQuantity(item, Math.min(item.product.stock, item.quantity + 1))}
                                        />
                                        <button
                                            type="button"
                                            onClick={() => removeItem(item.id)}
                                            className="text-sm font-semibold text-rose-600"
                                        >
                                            {busyId === item.id ? 'Updating...' : 'Remove'}
                                        </button>
                                    </div>
                                </div>
                                <div className="text-right text-xl font-black text-blue-900">
                                    {formatCurrency(item.line_total)}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                <aside className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
                    <h2 className="text-2xl font-black text-slate-900">Order summary</h2>
                    <div className="mt-6 space-y-3 text-sm">
                        <div className="flex justify-between text-slate-600">
                            <span>Subtotal</span>
                            <span>{formatCurrency(state.summary.subtotal)}</span>
                        </div>
                        <div className="flex justify-between text-slate-600">
                            <span>Shipping</span>
                            <span>{formatCurrency(state.summary.shipping_fee)}</span>
                        </div>
                        <div className="flex justify-between text-slate-600">
                            <span>Discount</span>
                            <span>-{formatCurrency(state.summary.discount)}</span>
                        </div>
                        <div className="flex justify-between rounded-full bg-blue-950 px-5 py-4 text-base font-bold text-white">
                            <span>Total</span>
                            <span>{formatCurrency(state.summary.total)}</span>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={() => router.get(route('checkout.index'))}
                        className="mt-6 w-full rounded-full bg-amber-500 px-5 py-4 text-sm font-bold text-white"
                    >
                        Proceed to Checkout
                    </button>
                </aside>
            </div>
        </StoreLayout>
    );
}
