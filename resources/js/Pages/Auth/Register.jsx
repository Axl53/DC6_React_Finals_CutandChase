import InputError from '@/Components/InputError';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        phone: '',
        password: '',
        password_confirmation: '',
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('register'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <GuestLayout>
            <Head title="Register" />

            <div className="max-w-3xl">
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-400">
                    New customer
                </p>
                <h1 className="mt-4 text-5xl font-black text-slate-900">Register</h1>
            </div>

            <form onSubmit={submit} className="mt-10 max-w-5xl">
                <div className="grid gap-5 md:grid-cols-2">
                    <div className="md:col-span-2">
                        <input
                            id="name"
                            name="name"
                            value={data.name}
                            className="block w-full rounded-2xl border-slate-200"
                            autoComplete="name"
                            placeholder="Full name"
                            onChange={(e) => setData('name', e.target.value)}
                            required
                        />
                        <InputError message={errors.name} className="mt-2" />
                    </div>

                    <div>
                        <input
                            id="email"
                            type="email"
                            name="email"
                            value={data.email}
                            className="block w-full rounded-2xl border-slate-200"
                            autoComplete="username"
                            placeholder="Email"
                            onChange={(e) => setData('email', e.target.value)}
                            required
                        />
                        <InputError message={errors.email} className="mt-2" />
                    </div>

                    <div>
                        <input
                            id="phone"
                            name="phone"
                            value={data.phone}
                            className="block w-full rounded-2xl border-slate-200"
                            placeholder="Phone"
                            onChange={(e) => setData('phone', e.target.value)}
                            required
                        />
                        <InputError message={errors.phone} className="mt-2" />
                    </div>

                    <div>
                        <input
                            id="password"
                            type="password"
                            name="password"
                            value={data.password}
                            className="block w-full rounded-2xl border-slate-200"
                            autoComplete="new-password"
                            placeholder="Password"
                            onChange={(e) => setData('password', e.target.value)}
                            required
                        />
                        <InputError message={errors.password} className="mt-2" />
                    </div>

                    <div>
                        <input
                            id="password_confirmation"
                            type="password"
                            name="password_confirmation"
                            value={data.password_confirmation}
                            className="block w-full rounded-2xl border-slate-200"
                            autoComplete="new-password"
                            placeholder="Confirm password"
                            onChange={(e) => setData('password_confirmation', e.target.value)}
                            required
                        />
                        <InputError message={errors.password_confirmation} className="mt-2" />
                    </div>
                </div>

                <button type="submit" disabled={processing} className="mt-6 w-full rounded-full bg-lime-500 px-5 py-3 text-sm font-bold text-white">
                    Create Account
                </button>

                <p className="mt-4 text-sm text-slate-500">
                    Already have an account?{' '}
                    <Link href={route('login')} className="font-semibold text-blue-900">
                        Login here.
                    </Link>
                </p>
            </form>
        </GuestLayout>
    );
}
