import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '@/lib/db';

export function useFeeds() {
    const feeds = useLiveQuery(() => db.feeds.toArray());

    const addFeed = async (url: string) => {
        // Basic validation or normalization could happen here
        // For now we trust the user input but we rely on unique constraint
        try {
            await db.feeds.add({
                url,
                title: url, // Temporary, will update after first fetch
                createdAt: new Date(),
            });
        } catch (error) {
            console.error("Failed to add feed:", error);
            throw error;
        }
    };

    const removeFeed = async (id: number) => {
        await db.feeds.delete(id);
    };

    const updateFeedTitle = async (id: number, title: string) => {
        await db.feeds.update(id, { title });
    };

    return {
        feeds,
        addFeed,
        removeFeed,
        updateFeedTitle
    };
}
