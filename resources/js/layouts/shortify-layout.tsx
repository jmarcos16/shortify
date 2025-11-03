import { Head, Link } from "@inertiajs/react";
import { ReactNode } from "react";
import { login, register } from '@/routes';
import { type SharedData } from '@/types';
import { Toaster } from "@/components/ui/sonner"

interface ShortifyLayoutProps {
    children: ReactNode;
    title?: string;
    auth?: SharedData['auth'];
}

export default function ShortifyLayout({ 
    children, 
    title = "Shortify - Modern Link Shortener",
    auth 
}: ShortifyLayoutProps) {
    return (
        <>
            <Head title={title}>
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link
                    href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700;900&display=swap"
                    rel="stylesheet"
                />
                <link
                    href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined"
                    rel="stylesheet"
                />
            </Head>
            <div 
                className="relative flex min-h-screen w-full flex-col bg-[#211111] font-['Inter'] text-neutral-300 antialiased"
                style={{
                    backgroundImage: 'radial-gradient(circle at top, hsl(210 17% 12%), hsl(210 24% 8%))'
                }}
            >
                <div className="flex h-full grow flex-col">
                    <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col px-4 py-5 sm:px-6 lg:px-8">
                        <header className="flex items-center justify-between border-b border-solid border-neutral-800 py-4 whitespace-nowrap">
                            <div className="flex items-center gap-3 text-white">
                                <div className="size-5">
                                    <svg
                                        fill="none"
                                        viewBox="0 0 48 48"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <g clipPath="url(#clip0_6_330)">
                                            <path
                                                clipRule="evenodd"
                                                d="M24 0.757355L47.2426 24L24 47.2426L0.757355 24L24 0.757355ZM21 35.7574V12.2426L9.24264 24L21 35.7574Z"
                                                fill="currentColor"
                                                fillRule="evenodd"
                                            />
                                        </g>
                                        <defs>
                                            <clipPath id="clip0_6_330">
                                                <rect
                                                    fill="white"
                                                    height="48"
                                                    width="48"
                                                />
                                            </clipPath>
                                        </defs>
                                    </svg>
                                </div>
                                <h2 className="text-lg leading-tight font-bold tracking-[-0.015em] text-white">
                                    Shortify
                                </h2>
                            </div>
                            <div className="flex flex-1 justify-end">
                                <div className="flex items-center gap-6">
                                    {auth?.user ? (
                                        <Link
                                            href="/dashboard"
                                            className="text-sm leading-normal font-medium text-neutral-300 transition-colors hover:text-white"
                                        >
                                            Dashboard
                                        </Link>
                                    ) : (
                                        <>
                                            <Link
                                                href={login()}
                                                className="text-sm leading-normal font-medium text-neutral-300 transition-colors hover:text-white"
                                            >
                                                Log In
                                            </Link>
                                            <Link
                                                href={register()}
                                                className="text-sm leading-normal font-medium text-neutral-300 transition-colors hover:text-white"
                                            >
                                                Sign Up
                                            </Link>
                                        </>
                                    )}
                                </div>
                            </div>
                        </header>
                        <main className="flex flex-1 flex-col items-center justify-center py-16 sm:py-24">
                            {children}
                        </main>
                        <footer className="flex flex-col gap-6 py-10 text-center">
                            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
                                <a
                                    className="text-sm leading-normal font-normal text-neutral-400 transition-colors hover:text-white"
                                    href="#"
                                >
                                    Terms
                                </a>
                                <a
                                    className="text-sm leading-normal font-normal text-neutral-400 transition-colors hover:text-white"
                                    href="#"
                                >
                                    Privacy
                                </a>
                                <a
                                    className="text-sm leading-normal font-normal text-neutral-400 transition-colors hover:text-white"
                                    href="#"
                                >
                                    About
                                </a>
                            </div>
                            <p className="text-sm leading-normal font-normal text-neutral-500">
                                © 2024 Shortify. All Rights Reserved.
                            </p>
                        </footer>
                    </div>
                </div>
                <Toaster />
                <style dangerouslySetInnerHTML={{
                    __html: `
                        @keyframes growLink {
                            0% {
                                transform: scaleX(0);
                                opacity: 0;
                            }
                            30% {
                                opacity: 1;
                            }
                            100% {
                                transform: scaleX(1);
                            }
                        }
                        @keyframes bounceSeed {
                            0%, 100% {
                                transform: translateY(0) rotate(0deg);
                            }
                            25% {
                                transform: translateY(-10px) rotate(5deg);
                            }
                            50% {
                                transform: translateY(0) rotate(-5deg);
                            }
                            75% {
                                transform: translateY(-5px) rotate(3deg);
                            }
                        }
                        @keyframes fadeIn {
                            from {
                                opacity: 0;
                            }
                            to {
                                opacity: 1;
                            }
                        }
                        
                        /* Remover background do autocomplete do Chrome */
                        .autocomplete-input:-webkit-autofill,
                        .autocomplete-input:-webkit-autofill:hover,
                        .autocomplete-input:-webkit-autofill:focus,
                        .autocomplete-input:-webkit-autofill:active {
                            -webkit-box-shadow: 0 0 0 1000px rgba(23, 23, 23, 0.4) inset !important;
                            -webkit-text-fill-color: white !important;
                            transition: background-color 5000s ease-in-out 0s;
                        }
                    `
                }} />
            </div>
        </>
    );
}
