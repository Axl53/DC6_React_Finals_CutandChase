import { Link } from '@inertiajs/react';

export default function GuestLayout({ children }) {
    return (
        <div className="min-h-screen bg-slate-50 px-6 py-10">
            <div className="mx-auto max-w-6xl rounded-[2.5rem] bg-blue-900 p-4 shadow-[0_32px_100px_-45px_rgba(30,64,175,0.75)]">
                <div className="rounded-[2rem] bg-white px-6 py-10 sm:px-10 lg:px-14 lg:py-16">
                    <Link href="/" className="text-3xl font-black tracking-tight text-amber-500">
                        Cut & Chase
                    </Link>
                    <div className="mt-10">{children}</div>
                </div>
            </div>
        </div>
    );
}
