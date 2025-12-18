import { ExternalLink, Calendar } from 'lucide-react';
import { RSSItem } from '@/lib/types';
import styles from './ArticleCard.module.css';

interface ArticleCardProps {
    item: RSSItem & { source?: string };
}

export function ArticleCard({ item }: ArticleCardProps) {
    const dateStr = item.isoDate || item.pubDate;
    const date = dateStr ? new Date(dateStr).toLocaleDateString(undefined, {
        month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
    }) : '';

    // Clean description: often has HTML
    const stripHtml = (html: string) => {
        return html.replace(/<[^>]*>?/gm, '').slice(0, 150) + (html.length > 150 ? '...' : '');
    };

    const description = item.contentSnippet || (item.content ? stripHtml(item.content) : '');

    return (
        <article className={styles.card}>
            <div className={styles.content}>
                <div className={styles.meta}>
                    <span className={styles.source}>{item.source || 'Unknown Source'}</span>
                    {date && (
                        <span className={styles.date}>
                            <Calendar size={12} />
                            {date}
                        </span>
                    )}
                </div>

                <h3 className={styles.title}>
                    <a href={item.link} target="_blank" rel="noopener noreferrer">
                        {item.title}
                    </a>
                </h3>

                <p className={styles.description}>{description}</p>

                <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.readMore}
                >
                    <span>Read Article</span>
                    <ExternalLink size={14} />
                </a>
            </div>
        </article>
    );
}
