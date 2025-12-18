"use client";

import { useState } from 'react';
import { useFeeds } from '@/hooks/use-feeds';
import { Trash2, Plus, X } from 'lucide-react';
import styles from './FeedManager.module.css';

export function FeedManager() {
    const { feeds, addFeed, removeFeed } = useFeeds();
    const [isOpen, setIsOpen] = useState(false);
    const [url, setUrl] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!url) return;

        setError('');
        setIsLoading(true);

        try {
            // Basic URL validation
            new URL(url);
            await addFeed(url);
            setUrl('');
            setIsOpen(false);
        } catch (err) {
            console.error(err);
            setError('Invalid URL or feed already exists');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            <button
                onClick={() => setIsOpen(true)}
                className={styles.addButton}
                aria-label="Add Feed"
            >
                <Plus size={20} />
                <span>Add Feed</span>
            </button>

            {isOpen && (
                <div className={styles.overlay}>
                    <div className={styles.modal}>
                        <div className={styles.header}>
                            <h2>Manage Feeds</h2>
                            <button
                                onClick={() => setIsOpen(false)}
                                className={styles.closeButton}
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className={styles.form}>
                            <div className={styles.inputGroup}>
                                <input
                                    type="url"
                                    placeholder="https://example.com/feed.xml"
                                    value={url}
                                    onChange={(e) => setUrl(e.target.value)}
                                    className={styles.input}
                                    autoFocus
                                />
                                <button
                                    type="submit"
                                    disabled={isLoading || !url}
                                    className={styles.submitButton}
                                >
                                    {isLoading ? 'Adding...' : 'Add'}
                                </button>
                            </div>
                            {error && <p className={styles.error}>{error}</p>}
                        </form>

                        <ul className={styles.feedList}>
                            {feeds?.map((feed) => (
                                <li key={feed.id} className={styles.feedItem}>
                                    <span className={styles.feedUrl} title={feed.url}>
                                        {feed.title || feed.url}
                                    </span>
                                    <button
                                        onClick={() => removeFeed(feed.id)}
                                        className={styles.deleteButton}
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </li>
                            ))}
                            {feeds?.length === 0 && (
                                <li className={styles.emptyState}>No feeds subscribed yet.</li>
                            )}
                        </ul>
                    </div>
                </div>
            )}
        </>
    );
}
