'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import BookmarkItem from './BookmarkItem';
import AddBookmarkForm from './AddBookmarkForm';
import type { Database } from '@/types/database.types';

type Bookmark = Database['public']['Tables']['bookmarks']['Row'];

interface BookmarkListProps {
    initialBookmarks: Bookmark[];
    limit?: number;
    showAddForm?: boolean;
    showListHeader?: boolean;
}

export default function BookmarkList({
    initialBookmarks,
    limit,
    showAddForm = true,
    showListHeader = true
}: BookmarkListProps) {
    const [bookmarks, setBookmarks] = useState<Bookmark[]>(initialBookmarks);
    const supabase = createClient();

    useEffect(() => {
        // Sync initial state if it changes parent-side (less likely, but good practice)
        setBookmarks(initialBookmarks);

        const channel = supabase
            .channel('realtime-bookmarks')
            .on(
                'postgres_changes',
                {
                    event: '*',
                    schema: 'public',
                    table: 'bookmarks',
                },
                (payload) => {
                    if (payload.eventType === 'INSERT') {
                        setBookmarks((prev) => {
                            if (prev.some(b => b.id === payload.new.id)) return prev;
                            return [payload.new as Bookmark, ...prev];
                        });
                    } else if (payload.eventType === 'DELETE') {
                        setBookmarks((prev) => prev.filter((b) => b.id !== payload.old.id));
                    } else if (payload.eventType === 'UPDATE') {
                        setBookmarks((prev) =>
                            prev.map((b) => (b.id === payload.new.id ? (payload.new as Bookmark) : b))
                        );
                    }
                }
            )
            .subscribe();

        return () => {
            supabase.removeChannel(channel);
        };
    }, [initialBookmarks, supabase]);

    // Optimistic UI updates
    const handleDelete = (id: string) => {
        setBookmarks((prev) => prev.filter((b) => b.id !== id));
    };

    const handleBookmarkAdded = (newBookmark: Bookmark) => {
        setBookmarks((prev) => {
            // Uniqueness check: avoid adding if already present (e.g. via realtime race)
            if (prev.some(b => b.id === newBookmark.id)) return prev;
            return [newBookmark, ...prev];
        });
    };

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
            {showAddForm && <AddBookmarkForm onAdd={handleBookmarkAdded} />}

            <div className="mt-12">
                {showListHeader && (
                    <div className="mb-8 flex items-end justify-between border-b border-[#c9a96e]/20 pb-4">
                        <div>
                            <p className="text-[10px] uppercase tracking-[0.25em] text-[#c9a96e]">
                                Collection
                            </p>
                            <h3 className="font-serif text-3xl text-[#1a1612]">
                                Your Bookmarks
                            </h3>
                        </div>
                        <span className="flex h-6 min-w-[1.5rem] items-center justify-center rounded-full bg-[#c9a96e]/10 px-2 text-xs font-semibold text-[#8a7355]">
                            {bookmarks.length}
                        </span>
                    </div>
                )}

                {bookmarks.length === 0 ? (
                    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#c9a96e]/30 bg-[#faf9f7] py-20 px-4 text-center">
                        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#c9a96e]/5">
                            <span className="font-serif text-4xl text-[#c9a96e]/40">B</span>
                        </div>
                        <p className="font-serif text-xl text-[#1a1612]">No bookmarks yet</p>
                        <p className="mt-2 text-sm text-[#1a1612]/50 font-sans max-w-xs">
                            Add your first bookmark above to get started building your collection.
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {(limit ? bookmarks.slice(0, limit) : bookmarks).map((bookmark) => (
                            <BookmarkItem
                                key={bookmark.id}
                                bookmark={bookmark}
                                onDelete={handleDelete}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
