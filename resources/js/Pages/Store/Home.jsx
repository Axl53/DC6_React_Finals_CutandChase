import CategoryCard from '@/Components/CategoryCard';
import ProductCard from '@/Components/ProductCard';
import StoreLayout from '@/Layouts/StoreLayout';
import { Head, Link } from '@inertiajs/react';

export default function Home({ featuredProducts, categories }) {
    return (
        <StoreLayout>
            <Head title="Cut & Chase Ultimate Gear" />

            <section className="overflow-hidden rounded-[2.5rem] bg-gradient-to-r from-blue-900 via-blue-800 to-sky-600 p-8 text-white shadow-[0_32px_80px_-40px_rgba(30,64,175,0.85)] lg:p-12">
                <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
                    <div>
                        <p className="text-sm font-semibold uppercase tracking-[0.28em] text-lime-300">
                            Cut & Chase Frisbee Ultimate Gear
                        </p>
                        <h1 className="mt-6 max-w-xl text-4xl font-black leading-tight sm:text-5xl">
                            Fly higher with pro-level ultimate essentials.
                        </h1>
                        <p className="mt-5 max-w-xl text-base text-white/75">
                            Shop competition discs, breathable jerseys, responsive cleats, and smart field accessories built for speed.
                        </p>
                        <div className="mt-8 flex flex-wrap gap-4">
                            <Link href={route('products.index')} className="rounded-full bg-lime-400 px-6 py-3 text-sm font-bold text-slate-950">
                                Shop Now
                            </Link>
                            <Link href={route('register')} className="rounded-full border border-white/30 px-6 py-3 text-sm font-bold text-white">
                                Create Account
                            </Link>
                        </div>
                    </div>
                    <div className="relative min-h-72 rounded-[2rem] bg-white/10">
                        <div className="absolute inset-x-8 top-12 h-8 rounded-full bg-white/90 blur-sm" />
                        <div className="absolute inset-y-12 right-16 w-44 rounded-full border-[18px] border-white/80 bg-transparent" />
                        <div className="absolute inset-x-6 bottom-10 h-8 rounded-full bg-lime-400/80" />
                    </div>
                </div>
            </section>

            <section className="mt-12">
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-400">
                            Featured
                        </p>
                        <h2 className="mt-2 text-3xl font-black text-slate-900">
                            Top picks for ultimate players
                        </h2>
                    </div>
                    <Link href={route('products.index')} className="text-sm font-semibold text-blue-900">
                        View all
                    </Link>
                </div>
                <div className="mt-6 grid gap-6 lg:grid-cols-3">
                    {featuredProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </section>

            <section className="mt-12">
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-400">
                    Categories
                </p>
                <h2 className="mt-2 text-3xl font-black text-slate-900">
                    Gear up by category
                </h2>
                <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
                    {categories.map((category) => (
                        <CategoryCard key={category.id} category={category} />
                    ))}
                </div>
            </section>
        </StoreLayout>
    );
}
