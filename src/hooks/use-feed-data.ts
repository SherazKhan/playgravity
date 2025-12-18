import { useState, useEffect } from 'react';
import { RSSItem } from '@/lib/types';

interface FeedDataState {
    items: RSSItem[];
    loading: boolean;
    errors: Record<string, string>;
}

export function useFeedData(urls: string[] | undefined) {
    const [data, setData] = useState<FeedDataState>({
        items: [],
        loading: false,
        errors: {}
    });

    useEffect(() => {
        if (!urls || urls.length === 0) {
            setData({ items: [], loading: false, errors: {} });
            return;
        }

        let isMounted = true;

        const fetchAll = async () => {
            setData(prev => ({ ...prev, loading: true, errors: {} }));

            const results = await Promise.allSettled(
                urls.map(async (url) => {
                    const res = await fetch(`/api/rss?url=${encodeURIComponent(url)}`);
                    if (!res.ok) throw new Error(`Failed to fetch ${url}`);
                    const feed = await res.json();
                    // Add source url to items if needed, or source title
                    return feed.items.map((item: any) => ({
                        ...item,
                        source: feed.title || url,
                        sourceUrl: url
                    }));
                })
            );

            if (!isMounted) return;

            const newItems: RSSItem[] = [];
            const newErrors: Record<string, string> = {};

            results.forEach((result, index) => {
                if (result.status === 'fulfilled') {
                    newItems.push(...result.value);
                } else {
                    newErrors[urls[index]] = result.reason.message;
                }
            });

            // Sort by date descending
            newItems.sort((a, b) => {
                const dateA = new Date(a.isoDate || a.pubDate || 0).getTime();
                const dateB = new Date(b.isoDate || b.pubDate || 0).getTime();
                return dateB - dateA;
            });

            setData({
                items: newItems,
                loading: false,
                errors: newErrors
            });
        };

        fetchAll();

        return () => { isMounted = false; };
    }, [JSON.stringify(urls)]); // Simple dependency check for array

    return data;
}
