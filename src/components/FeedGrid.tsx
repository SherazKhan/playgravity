"use client";

import { useState } from 'react';
import { useFeedData } from '@/hooks/use-feed-data';
import { ArticleCard } from './ArticleCard';
import { Settings2, Loader2 } from 'lucide-react';
import styles from './FeedGrid.module.css';

interface FeedGridProps {
    urls: string[];
}

export function FeedGrid({ urls }: FeedGridProps) {
    const { items, loading, errors } = useFeedData(urls);
    const [density, setDensity] = useState<'compact' | 'comfortable' | 'spacious'>('comfortable');
    const [limit, setLimit] = useState(25);

    const displayedItems = items.slice(0, limit);

    return (
        <div className={styles.container}>
            {/* Controls Bar */}
            <div className={styles.controls}>
                <div className={styles.controlGroup}>
                    <Settings2 size={16} className={styles.icon} />
                    <span className={styles.label}>View:</span>

                    <div className={styles.toggleGroup}>
                        <button
                            className={`${styles.toggle} ${density === 'spacious' ? styles.active : ''}`}
                            onClick={() => setDensity('spacious')}
                        >
                            Spacious
                        </button>
                        <button
                            className={`${styles.toggle} ${density === 'comfortable' ? styles.active : ''}`}
                            onClick={() => setDensity('comfortable')}
                        >
                            Comfortable
                        </button>
                        <button
                            className={`${styles.toggle} ${density === 'compact' ? styles.active : ''}`}
                            onClick={() => setDensity('compact')}
                        >
                            Compact
                        </button>
                    </div>
                </div>

                <div className={styles.controlGroup}>
                    <span className={styles.label}>Limit:</span>
                    <select
                        value={limit}
                        onChange={(e) => setLimit(Number(e.target.value))}
                        className={styles.select}
                    >
                        <option value={10}>10</option>
                        <option value={25}>25</option>
                        <option value={50}>50</option>
                        <option value={100}>100</option>
                    </select>
                </div>
            </div>

            {/* Loading & Error States */}
            {loading && items.length === 0 && (
                <div className={styles.loading}>
                    <Loader2 className={styles.spinner} />
                    <p>Fetching your feeds...</p>
                </div>
            )}

            {Object.keys(errors).length > 0 && (
                <div className={styles.errors}>
                    {Object.entries(errors).map(([url, msg]) => (
                        <div key={url} className={styles.errorItem}>
                            <strong>Error ({url}):</strong> {msg}
                        </div>
                    ))}
                </div>
            )}

            {/* Grid */}
            {displayedItems.length > 0 ? (
                <div className={`${styles.grid} ${styles[density]}`}>
                    {displayedItems.map((item, i) => (
                        // Use guid or link as key. Combine with index if necessary to avoid dupes.
                        <ArticleCard key={item.guid || item.link || i} item={item} />
                    ))}
                </div>
            ) : (
                !loading && (
                    <div className={styles.empty}>
                        {urls.length === 0
                            ? "Use the 'Add Feed' button to subscribe to your first RSS feed."
                            : "No articles found in your subscribed feeds."}
                    </div>
                )
            )}
        </div>
    );
}
