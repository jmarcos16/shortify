import { register } from '@/routes';
import { type SharedData } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import ShortifyLayout from '@/layouts/shortify-layout';

export default function Welcome({
    canRegister = true,
}: {
    canRegister?: boolean;
}) {
    const { auth } = usePage<SharedData>().props;

    return (
        <ShortifyLayout auth={auth} title="Welcome to Shortify">
            <div className="flex w-full flex-col items-center gap-12">
                <div className="flex w-full flex-col items-center gap-8 text-center">
                    <div className="flex flex-col gap-2">
                        <h1
                            className="text-4xl leading-tight font-black tracking-tighter text-transparent sm:text-5xl md:text-6xl"
                            style={{
                                backgroundImage: 'linear-gradient(to bottom, white, #a7a7a7)',
                                WebkitBackgroundClip: 'text',
                                backgroundClip: 'text',
                            }}
                        >
                            Welcome to Shortify
                        </h1>
                        <h2 className="text-base leading-normal font-normal text-neutral-400 sm:text-lg">
                            Start shortening your URLs today!
                        </h2>
                    </div>
                    <div className="flex gap-4">
                        <Link
                            href="/shorten"
                            className="flex h-12 cursor-pointer items-center justify-center overflow-hidden rounded bg-white px-8 text-base leading-normal font-bold tracking-wide text-black transition-colors hover:bg-neutral-200"
                        >
                            Get Started
                        </Link>
                        {!auth.user && canRegister && (
                            <Link
                                href={register()}
                                className="flex h-12 cursor-pointer items-center justify-center overflow-hidden rounded border border-neutral-700 bg-transparent px-8 text-base leading-normal font-bold tracking-wide text-white transition-colors hover:bg-neutral-800"
                            >
                                Sign Up
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </ShortifyLayout>
    );
}
