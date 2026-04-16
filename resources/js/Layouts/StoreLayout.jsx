import FlashBanner from '@/Components/FlashBanner';
import { Link, usePage } from '@inertiajs/react';

const navItems = [
    { label: 'Home', href: route('home') },
    { label: 'Shop', href: route('products.index') },
];

export default function StoreLayout({ children }) {
    const { auth, flash, cartCount } = usePage().props;

    return (
        <div className="min-h-screen bg-slate-50">
            <header className="bg-blue-950 text-white">
                <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-8">
                    <Link href={route('home')} className="text-2xl font-black tracking-tight">
                        Cut & Chase
                    </Link>
                    <nav className="hidden items-center gap-6 text-sm font-semibold md:flex">
                        {navItems.map((item) => (
                            <Link key={item.label} href={item.href} className="text-white/80 transition hover:text-white">
                                {item.label}
                            </Link>
                        ))}
                        {auth.user?.role === 'admin' ? (
                            <Link href={route('admin.dashboard')} className="text-white/80 transition hover:text-white">
                                Admin
                            </Link>
                        ) : null}
                    </nav>
                    <div className="flex items-center gap-3 text-sm font-semibold">
                        {auth.user ? (
                            <>
                                <span className="hidden text-white/70 sm:inline">{auth.user.name}</span>
                                <Link
                                    href={route('logout')}
                                    method="post"
                                    as="button"
                                    className="rounded-full bg-white/10 px-4 py-2 hover:bg-white/20"
                                >
                                    Logout
                                </Link>
                            </>
                        ) : (
                            <Link href={route('login')} className="rounded-full bg-white/10 px-4 py-2 hover:bg-white/20">
                                Login
                            </Link>
                        )}
                        <Link href={route('cart.index')} className="rounded-full bg-white/10 px-4 py-2 hover:bg-white/20">
                            Cart {String(cartCount).padStart(2, '0')}
                        </Link>
                    </div>
                </div>
            </header>

            <main className="mx-auto max-w-7xl px-6 py-8 lg:px-8">
                <FlashBanner flash={flash} />
                <div className="mt-6">{children}</div>
            </main>
        </div>
    );
}
