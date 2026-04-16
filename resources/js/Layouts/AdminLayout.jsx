import FlashBanner from '@/Components/FlashBanner';
import { Link, usePage } from '@inertiajs/react';

const links = [
    { label: 'Dashboard', href: route('admin.dashboard') },
    { label: 'Products', href: route('admin.products.index') },
    { label: 'Orders', href: route('admin.orders.index') },
];

export default function AdminLayout({ children }) {
    const { auth, flash } = usePage().props;

    return (
        <div className="min-h-screen bg-slate-50">
            <header className="bg-blue-950 text-white">
                <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-8">
                    <Link href={route('admin.dashboard')} className="text-2xl font-black tracking-tight">
                        Cut & Chase
                    </Link>
                    <nav className="flex items-center gap-3 text-sm font-semibold">
                        {links.map((link) => (
                            <Link key={link.label} href={link.href} className="rounded-full px-4 py-2 text-white/75 hover:bg-white/10 hover:text-white">
                                {link.label}
                            </Link>
                        ))}
                        {auth.user ? (
                            <Link
                                href={route('logout')}
                                method="post"
                                as="button"
                                className="rounded-full bg-white/10 px-4 py-2 text-white/75 hover:bg-white/20 hover:text-white"
                            >
                                Logout
                            </Link>
                        ) : null}
                    </nav>
                </div>
            </header>

            <main className="mx-auto max-w-7xl px-6 py-8 lg:px-8">
                <FlashBanner flash={flash} />
                <div className="mt-6">{children}</div>
            </main>
        </div>
    );
}
