import Dexie, { type EntityTable } from 'dexie';

export interface FeedSubscription {
    id: number;
    url: string;
    title: string;
    createdAt: Date;
}

export const db = new Dexie('GravityDB') as Dexie & {
    feeds: EntityTable<FeedSubscription, 'id'>;
};

db.version(1).stores({
    feeds: '++id, &url, createdAt' // 'url' is unique index
});
