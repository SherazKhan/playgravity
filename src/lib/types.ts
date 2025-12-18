import { z } from 'zod';

export const RSSItemSchema = z.object({
    title: z.string().optional(),
    link: z.string().url().optional().or(z.string()), // Some feeds might have relative links or weird formats
    pubDate: z.string().optional(),
    content: z.string().optional(),
    contentSnippet: z.string().optional(),
    guid: z.string().optional(),
    isoDate: z.string().optional(),
});

export const RSSFeedSchema = z.object({
    title: z.string().optional(),
    description: z.string().optional(),
    link: z.string().optional(),
    items: z.array(RSSItemSchema),
    image: z.object({
        url: z.string().url().optional(),
    }).optional(),
});

export type RSSFeed = z.infer<typeof RSSFeedSchema>;
export type RSSItem = z.infer<typeof RSSItemSchema>;
