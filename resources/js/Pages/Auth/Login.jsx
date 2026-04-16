import Checkbox from '@/Components/Checkbox';
import InputError from '@/Components/InputError';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <GuestLayout>
            <Head title="Login" />

            {status && (
                <div className="mb-4 text-sm font-medium text-green-600">
                    {status}
                </div>
            )}

            <div className="max-w-3xl">
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-400">
                    Welcome back
                </p>
                <h1 className="mt-4 text-5xl font-black text-slate-900">Login</h1>
                <p className="mt-3 text-base text-slate-500">
                    Use your email and password to access your account.
                </p>
            </div>

            <form onSubmit={submit} className="mt-10 max-w-4xl space-y-5">
                <div>
                    <input
                        id="email"
                        type="email"
                        name="email"
                        value={data.email}
                        className="block w-full rounded-2xl border-slate-200"
                        autoComplete="username"
                        placeholder="Email address"
                        onChange={(e) => setData('email', e.target.value)}
                    />
                    <InputError message={errors.email} className="mt-2" />
                </div>

                <div>
                    <input
                        id="password"
                        type="password"
                        name="password"
                        value={data.password}
                        className="block w-full rounded-2xl border-slate-200"
                        autoComplete="current-password"
                        placeholder="Password"
                        onChange={(e) => setData('password', e.target.value)}
                    />
                    <InputError message={errors.password} className="mt-2" />
                </div>

                <div className="block">
                    <label className="flex items-center">
                        <Checkbox
                            name="remember"
                            checked={data.remember}
                            onChange={(e) =>
                                setData('remember', e.target.checked)
                            }
                        />
                        <span className="ms-2 text-sm text-gray-600">
                            Remember me
                        </span>
                    </label>
                </div>

                <div className="space-y-3">
                    <button
                        type="submit"
                        disabled={processing}
                        className="w-full rounded-full bg-blue-900 px-5 py-3 text-sm font-bold text-white"
                    >
                        Sign In
                    </button>
                    {canResetPassword && (
                        <Link
                            href={route('password.request')}
                            className="block rounded-full bg-slate-100 px-5 py-3 text-center text-sm font-semibold text-blue-900"
                        >
                            Forgot your password?
                        </Link>
                    )}
                </div>

                <p className="text-sm text-slate-500">
                    Don't have an account?{' '}
                    <Link href={route('register')} className="font-semibold text-blue-900">
                        Register here.
                    </Link>
                </p>
            </form>
        </GuestLayout>
    );
}
