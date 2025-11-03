import UrlController from "@/actions/App/Http/Controllers/UrlController";

import { Form } from "@inertiajs/react";
import { Button } from "@headlessui/react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { PageProps } from '@inertiajs/core';
import { useCallback, useState } from "react";

type UrlPageProps = PageProps & {
    shortenedUrl?: string;
}

export default function Index() {
    const [shortUrl, setShortUrl] = useState<string | null>(null);

    const handleCopy = useCallback(() => {
        if (shortUrl) {
            navigator.clipboard.writeText(shortUrl);
            alert('Shortened URL copied to clipboard!');
        }
    }, [shortUrl]);

    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-2">
            <div className="mb-4 text-3xl font-bold">
                URL Shortener
            </div>

            <Form
                {...UrlController.store.form()}
                resetOnSuccess={['original_url']}
                className="flex space-x-2"
                onSuccess={(page: { props: UrlPageProps }) => {
                    setShortUrl(page.props.shortenedUrl || null);
                }}
            >
                {({ processing, errors }) => (
                    <>
                        <div className="grid gap-6">
                            <div className="flex flex-col space-y-1">
                                <Label htmlFor="original_url">Enter URL to shorten:</Label>
                                <Input
                                    type="url"
                                    name="original_url"
                                    id="original_url"
                                    placeholder="https://example.com"
                                    required
                                    className="w-96"
                                    disabled={processing}
                                />
                                {errors.original_url && (
                                    <div className="text-sm text-red-600">{errors.original_url}</div>
                                )}
                            </div>
                        </div>
                        <div className="flex items-end">
                            <Button
                                type="submit"
                                disabled={processing}
                                className="px-4 py-2 font-semibold text-white bg-blue-600 rounded hover:bg-blue-700 disabled:opacity-50"
                            >
                                {processing ? 'Processing...' : 'Shorten'}
                            </Button>
                        </div>
                    </>
                )}
            </Form>
            {shortUrl && (
                <div className="mt-4">
                    <Label>Shortened URL:</Label>
                    <div className="flex items-center space-x-2">
                        <a
                            href={shortUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 underline"
                        >
                            {shortUrl}
                        </a>
                        <Button
                            onClick={handleCopy}
                            className="px-2 py-1 text-sm font-semibold text-white bg-green-600 rounded hover:bg-green-700"
                        >
                            Copy
                        </Button>
                    </div>
                </div>
            )}
        </div>
    );
}
