import UrlController from "@/actions/App/Http/Controllers/UrlController";
import ShortifyLayout from "@/layouts/shortify-layout";
import { Form } from "@inertiajs/react";
import { PageProps } from '@inertiajs/core';
import { useCallback, useState } from "react";
import { type SharedData } from '@/types';
import { toast } from "sonner"

type UrlPageProps = PageProps & {
    shortenedUrl?: string;
    auth?: SharedData['auth'];
}

export default function Index({ auth }: UrlPageProps) {
    const [shortUrl, setShortUrl] = useState<string | null>(null);
    const [processing, setProcessing] = useState(false);

    const handleCopy = useCallback(() => {
        if (shortUrl) {
            navigator.clipboard.writeText(shortUrl);
            toast.success("URL has been copied to clipboard!");
        }
    }, [shortUrl]);

    return (
        <ShortifyLayout auth={auth}>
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
                            The shortest path to your destination.
                        </h1>
                        <h2 className="text-base leading-normal font-normal text-neutral-400 sm:text-lg">
                            A fast, modern, and reliable link shortening tool.
                        </h2>
                    </div>
                    <div className="w-full max-w-xl">
                        <Form
                            {...UrlController.store.form()}
                            resetOnSuccess={['original_url']}
                            onSuccess={(page: { props: UrlPageProps }) => {
                                setShortUrl(page.props.shortenedUrl || null);
                                setProcessing(false);
                            }}
                            onError={() => {
                                setProcessing(false);
                            }}
                            onBefore={() => {
                                setProcessing(true);
                            }}
                        >
                            {({ errors }) => (
                                <div className="flex h-14 w-full flex-1 items-stretch rounded-lg border border-neutral-800 bg-neutral-900/40 transition-all focus-within:border-[#EA2831]/80 focus-within:ring-2 focus-within:ring-[#EA2831]/50">
                                    <div className="flex items-center justify-center pl-4">
                                        <span className="material-symbols-outlined text-neutral-500">
                                            link
                                        </span>
                                    </div>
                                    <input
                                        type="url"
                                        name="original_url"
                                        className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden border-0 bg-transparent px-3 text-base leading-normal font-normal text-white placeholder:text-neutral-500 focus:ring-0 focus:outline-0 autocomplete-input"
                                        placeholder="Paste your long URL here..."
                                        required
                                        disabled={processing}
                                    />
                                    <div className="flex items-center justify-center pr-2">
                                        <button
                                            type="submit"
                                            disabled={processing}
                                            className="flex h-10 min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded bg-white px-5 text-sm leading-normal font-bold tracking-wide text-black transition-colors hover:bg-neutral-200 disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            <span className="truncate">
                                                {processing ? 'Processing...' : 'Shorten'}
                                            </span>
                                        </button>
                                    </div>
                                </div>
                            )}
                        </Form>
                    </div>
                </div>
                {processing && (
                    <div className="flex flex-col items-center justify-center gap-6 py-20 text-center">
                        <div className="relative flex h-24 w-full max-w-xs items-center justify-center">
                            <div
                                className="absolute bottom-0 left-1/2 size-8 -translate-x-1/2 rounded-full bg-green-500 shadow-lg"
                                style={{
                                    animation: 'bounceSeed 2s ease-in-out infinite',
                                }}
                            />
                            <div
                                className="absolute bottom-1/2 left-1/2 h-1 w-0 origin-left -translate-x-1/2 rounded-full bg-yellow-400"
                                style={{
                                    animation: 'growLink 2s ease-out forwards',
                                    animationDelay: '0.5s',
                                    width: '150px',
                                    transformOrigin: 'center left',
                                }}
                            />
                            <div
                                className="material-symbols-outlined absolute right-1/2 bottom-1/2 -translate-x-1/2 -translate-y-1/2 text-3xl text-yellow-200 opacity-0"
                                style={{
                                    animation: 'fadeIn 0.5s ease-out forwards',
                                    animationDelay: '2.2s',
                                }}
                            >
                                link
                            </div>
                        </div>
                        <p
                            className="text-xl font-medium text-neutral-300"
                            style={{
                                animation: 'fadeIn 0.5s ease-out forwards',
                                animationDelay: '2.5s',
                            }}
                        >
                            Brewing your link, almost there!
                        </p>
                    </div>
                )}
                {shortUrl && !processing && (
                    <div className="w-full max-w-xl p-4">
                        <div className="bg-[#211111]/30 flex flex-col items-start justify-between gap-4 rounded-lg border border-neutral-800 p-5 sm:flex-row sm:items-center">
                            <div className="flex flex-col gap-1 overflow-hidden">
                                <p className="text-sm leading-normal font-normal text-neutral-400">
                                    Your short link is ready:
                                </p>
                                <p className="truncate text-base leading-tight font-bold text-white">
                                    {shortUrl}
                                </p>
                            </div>
                            <button
                                onClick={handleCopy}
                                className="flex h-10 w-full flex-shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded bg-neutral-800 px-4 text-sm leading-normal font-medium text-neutral-200 transition-colors hover:bg-neutral-700 sm:w-auto"
                            >
                                <span className="material-symbols-outlined mr-2 text-base">
                                    content_copy
                                </span>
                                <span className="truncate">Copy</span>
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </ShortifyLayout>
    );
}
