'use client';
import { useActionState, useEffect, useRef } from 'react';
import { useFormStatus } from 'react-dom';
import type { Result } from './actions';

export const Submit = ({ children }: { children: React.ReactNode }) => {
    const { pending } = useFormStatus();
    return (
        <button
            type="submit"
            disabled={pending}
            className="rounded-lg bg-primary-main px-4 py-2 text-sm font-semibold text-white transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-main disabled:cursor-wait disabled:opacity-60"
        >
            {pending ? 'Saving…' : children}
        </button>
    );
};

/** A form for an action that returns { ok, msg }; shows the message next to the submit button. */
export const ActionForm = ({
    action,
    submit,
    children,
    className,
    reset
}: {
    action: (prev: Result, f: FormData) => Promise<Result>;
    submit: string;
    children: React.ReactNode;
    className?: string;
    reset?: boolean; // clear the form after a successful save (add forms)
}) => {
    const [state, formAction] = useActionState(action, null);
    const ref = useRef<HTMLFormElement>(null);
    useEffect(() => {
        if (reset && state?.ok) ref.current?.reset();
    }, [state, reset]);
    return (
        <form ref={ref} action={formAction} className={className}>
            {children}
            <div className="mt-4 flex items-center gap-3">
                <Submit>{submit}</Submit>
                {state && (
                    <p role="status" className={`text-sm ${state.ok ? 'text-green-700 dark:text-green-400' : 'text-red-700 dark:text-red-400'}`}>
                        {state.msg}
                    </p>
                )}
            </div>
        </form>
    );
};

/** Small icon button in its own form (move, delete). `confirm` asks first. */
export const RowAction = ({
    action,
    id,
    dir,
    label,
    confirm: ask,
    children
}: {
    action: (f: FormData) => Promise<void>;
    id: number;
    dir?: number;
    label: string;
    confirm?: string;
    children: React.ReactNode;
}) => (
    <form action={action} onSubmit={(e) => ask && !window.confirm(ask) && e.preventDefault()}>
        <input type="hidden" name="id" value={id} />
        {dir !== undefined && <input type="hidden" name="dir" value={dir} />}
        <button
            type="submit"
            aria-label={label}
            title={label}
            className="grid h-8 w-8 place-items-center rounded-md text-gray-500 transition hover:bg-gray-100 hover:text-gray-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-main dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white"
        >
            {children}
        </button>
    </form>
);
