import type { Metadata } from 'next';
import { login } from '../actions';
import { ActionForm } from '../ui';
import { field, label } from '../styles';

export const metadata: Metadata = { title: 'Sign in · Portfolio admin', robots: { index: false } };

const page = () => (
    <main className="grid min-h-screen place-items-center bg-gray-50 px-4 dark:bg-gray-950">
        <div className="w-full max-w-sm rounded-2xl border border-gray-200 bg-white p-8 shadow-lg shadow-gray-900/5 dark:border-gray-800 dark:bg-gray-900">
            <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">Portfolio admin</h1>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Sign in to edit projects, skills and your resume.</p>
            <ActionForm action={login} submit="Sign in" className="mt-6">
                <label className={label}>
                    Password
                    <input name="password" type="password" required autoFocus autoComplete="current-password" className={field} />
                </label>
            </ActionForm>
        </div>
    </main>
);

export default page;
