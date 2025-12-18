"use client";

import { useFeeds } from '@/hooks/use-feeds';
import { FeedManager } from '@/components/FeedManager';
import { FeedGrid } from '@/components/FeedGrid';
import { Bot } from 'lucide-react';

export default function Home() {
  const { feeds } = useFeeds();
  // Safe default: if feeds is undefined (loading), pass empty array.
  const feedUrls = feeds ? feeds.map(f => f.url) : [];

  return (
    <main style={{ minHeight: '100vh', padding: '2rem' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>

        {/* Header */}
        <header style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '3rem',
          paddingBottom: '1rem',
          borderBottom: '1px solid var(--border)'
        }}>
          <div>
            <h1 style={{
              fontSize: '2rem',
              fontWeight: 700,
              letterSpacing: '-0.03em',
              margin: 0
            }}>
              Gravity
            </h1>
            <p style={{ margin: '0.25rem 0 0 0', color: 'var(--muted-foreground)' }}>
              Your daily orbit.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <button
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                background: 'var(--muted)',
                color: 'var(--muted-foreground)',
                border: 'none',
                padding: '0.5rem 1rem',
                borderRadius: 'var(--radius)',
                cursor: 'not-allowed', // Roadmap feature
                fontSize: '0.9rem',
                fontWeight: 500
              }}
              title="Coming Soon: Generate Daily Report with Ollama"
            >
              <Bot size={18} />
              <span>Daily Report</span>
            </button>

            <FeedManager />
          </div>
        </header>

        {/* Content */}
        <FeedGrid urls={feedUrls} />

      </div>
    </main>
  );
}
