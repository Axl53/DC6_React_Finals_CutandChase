import AdminLayout from '@/Layouts/AdminLayout';
import { formatCurrency, statusClasses } from '@/lib/store';
import { Head, router, useForm } from '@inertiajs/react';
import { useState } from 'react';

const initialForm = {
    category_id: '',
    name: '',
    short_description: '',
    description: '',
    price: '',
    stock: '',
    status: 'active',
    featured: false,
    image: null,
};

export default function AdminProductsIndex({ products, categories }) {
    const [editingProduct, setEditingProduct] = useState(null);
    const form = useForm(initialForm);

    const startCreate = () => {
        setEditingProduct(null);
        form.setData(initialForm);
    };

    const startEdit = (product) => {
        setEditingProduct(product);
        form.setData({
            category_id: product.category_id,
            name: product.name,
            short_description: product.short_description || '',
            description: product.description,
            price: product.price,
            stock: product.stock,
            status: product.status,
            featured: product.featured,
            image: null,
        });
    };

    const submit = (event) => {
        event.preventDefault();
        const options = { forceFormData: true, preserveScroll: true };
        if (editingProduct) {
            form.post(route('admin.products.update', editingProduct.id), options);
            return;
        }
        form.post(route('admin.products.store'), options);
    };

    return (
        <AdminLayout>
            <Head title="Manage Products" />

            <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
                <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-black text-slate-900">Product management</h1>
                            <p className="mt-2 text-slate-500">Add, edit, stock, and availability controls.</p>
                        </div>
                        <button type="button" onClick={startCreate} className="rounded-full bg-blue-900 px-5 py-3 text-sm font-bold text-white">
                            Add product
                        </button>
                    </div>

                    <div className="mt-6 overflow-hidden rounded-[1.5rem] border border-slate-200">
                        <table className="min-w-full text-sm">
                            <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                                <tr>
                                    <th className="px-4 py-4">Product</th>
                                    <th className="px-4 py-4">Category</th>
                                    <th className="px-4 py-4">Price</th>
                                    <th className="px-4 py-4">Stock</th>
                                    <th className="px-4 py-4">Status</th>
                                    <th className="px-4 py-4">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {products.data.map((product) => (
                                    <tr key={product.id} className="border-t border-slate-200">
                                        <td className="px-4 py-4 font-semibold text-slate-900">{product.name}</td>
                                        <td className="px-4 py-4 text-slate-600">{product.category}</td>
                                        <td className="px-4 py-4 text-blue-900">{formatCurrency(product.price)}</td>
                                        <td className="px-4 py-4 font-bold text-blue-900">{product.stock}</td>
                                        <td className="px-4 py-4">
                                            <span className={`rounded-full px-3 py-2 text-xs font-bold uppercase ${statusClasses[product.stock <= 8 ? 'pending' : product.status]}`}>
                                                {product.stock <= 8 ? 'low' : product.status}
                                            </span>
                                        </td>
                                        <td className="px-4 py-4">
                                            <div className="flex flex-wrap gap-2">
                                                <button type="button" onClick={() => startEdit(product)} className="rounded-full bg-slate-100 px-4 py-2 font-semibold text-blue-900">
                                                    Edit
                                                </button>
                                                <button type="button" onClick={() => router.patch(route('admin.products.toggle', product.id))} className="rounded-full bg-lime-100 px-4 py-2 font-semibold text-lime-700">
                                                    Toggle
                                                </button>
                                                <button type="button" onClick={() => router.delete(route('admin.products.destroy', product.id))} className="rounded-full bg-rose-100 px-4 py-2 font-semibold text-rose-600">
                                                    Delete
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
                    <h2 className="text-2xl font-black text-slate-900">
                        {editingProduct ? 'Edit product' : 'Add product'}
                    </h2>
                    <form onSubmit={submit} className="mt-6 space-y-4">
                        <select value={form.data.category_id} onChange={(e) => form.setData('category_id', e.target.value)} className="w-full rounded-2xl border-slate-200">
                            <option value="">Choose category</option>
                            {categories.map((category) => (
                                <option key={category.id} value={category.id}>
                                    {category.name}
                                </option>
                            ))}
                        </select>
                        <input value={form.data.name} onChange={(e) => form.setData('name', e.target.value)} placeholder="Product name" className="w-full rounded-2xl border-slate-200" />
                        <input value={form.data.short_description} onChange={(e) => form.setData('short_description', e.target.value)} placeholder="Short description" className="w-full rounded-2xl border-slate-200" />
                        <textarea value={form.data.description} onChange={(e) => form.setData('description', e.target.value)} placeholder="Description" rows="4" className="w-full rounded-2xl border-slate-200" />
                        <div className="grid gap-4 sm:grid-cols-2">
                            <input value={form.data.price} onChange={(e) => form.setData('price', e.target.value)} placeholder="Price" className="rounded-2xl border-slate-200" />
                            <input value={form.data.stock} onChange={(e) => form.setData('stock', e.target.value)} placeholder="Stock" className="rounded-2xl border-slate-200" />
                        </div>
                        <div className="grid gap-4 sm:grid-cols-2">
                            <select value={form.data.status} onChange={(e) => form.setData('status', e.target.value)} className="rounded-2xl border-slate-200">
                                <option value="active">Active</option>
                                <option value="inactive">Inactive</option>
                            </select>
                            <label className="flex items-center gap-3 rounded-2xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700">
                                <input type="checkbox" checked={form.data.featured} onChange={(e) => form.setData('featured', e.target.checked)} />
                                Feature on homepage
                            </label>
                        </div>
                        <input type="file" onChange={(e) => form.setData('image', e.target.files[0])} className="w-full rounded-2xl border-slate-200" />
                        {Object.values(form.errors).length ? (
                            <p className="text-sm font-medium text-rose-600">{Object.values(form.errors)[0]}</p>
                        ) : null}
                        <button type="submit" disabled={form.processing} className="w-full rounded-full bg-blue-900 px-5 py-3 text-sm font-bold text-white">
                            {editingProduct ? 'Update product' : 'Create product'}
                        </button>
                    </form>
                </section>
            </div>
        </AdminLayout>
    );
}
