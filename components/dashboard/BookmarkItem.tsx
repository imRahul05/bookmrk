import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Trash2, ExternalLink, Globe } from 'lucide-react';
import type { Database } from '@/types/database.types';
import { Button } from '@/components/ui/Button';

type Bookmark = Database['public']['Tables']['bookmarks']['Row'];

interface BookmarkItemProps {
    bookmark: Bookmark;
    onDelete?: (id: string) => void;
}

export default function BookmarkItem({ bookmark, onDelete }: BookmarkItemProps) {
    const supabase = createClient();
    const [isDeleting, setIsDeleting] = useState(false);

    const handleDelete = async () => {
        if (!confirm('Are you sure you want to delete this bookmark?')) return;

        setIsDeleting(true);
        // Optimistic update handled by parent via Realtime
        if (onDelete) onDelete(bookmark.id);

        try {
            const { error } = await supabase
                .from('bookmarks')
                .delete()
                .eq('id', bookmark.id);

            if (error) throw error;

            if (typeof window !== 'undefined' && (window as any).ot) {
                (window as any).ot.toast('Deleted', 'Bookmark removed.', {
                    variant: 'dull',
                    placement: 'bottom-right'
                });
            }
        } catch (error) {
            console.error('Error deleting bookmark:', error);
            setIsDeleting(false); // Revert loading state if failed (though optimistic update might have hid the item)
            if (typeof window !== 'undefined' && (window as any).ot) {
                (window as any).ot.toast('Error', 'Failed to delete bookmark.', {
                    variant: 'danger',
                    placement: 'bottom-right'
                });
            }
        }
    };

    return (
        <div
            className="
                group relative flex h-full flex-col justify-between
                rounded-2xl border border-[#c9a96e]/20 bg-white
                p-6 transition-all duration-500
                shadow-[0_2px_10px_-2px_rgba(0,0,0,0.02)]
                hover:-translate-y-1
                hover:border-[#c9a96e]/40
                hover:shadow-[0_10px_30px_-5px_rgba(181,144,75,0.15)]
            "
        >
            {/* Top gold accent (fades in on hover) */}
            <div className="absolute top-0 left-1/2 h-[2px] w-12 -translate-x-1/2 rounded-full bg-[#c9a96e]/40 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

            {/* Hover actions (Delete) */}
            <div className="absolute top-3 right-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <Button
                    variant="warning"
                    onClick={handleDelete}
                    disabled={isDeleting}
                    className="h-8 w-8 rounded-full p-0"
                    aria-label="Delete bookmark"
                >
                    {isDeleting ? (
                        <span className="h-3 w-3 animate-spin rounded-full border-2 border-current border-t-transparent" />
                    ) : (
                        <Trash2 className="h-4 w-4" />
                    )}
                </Button>

            </div>

            <div className="flex-1">
                {/* Icon + Title */}
                <div className="mb-3 flex items-start gap-3">
                    <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-[#faf9f7] text-[#c9a96e] border border-[#c9a96e]/10">
                        <Globe className="h-4 w-4" />
                    </div>
                    <div>
                        <h3 className="line-clamp-2 font-serif text-xl leading-tight text-[#1a1612] group-hover:text-[#b5904b] transition-colors duration-300" title={bookmark.title || ''}>
                            {bookmark.title || 'Untitled'}
                        </h3>
                    </div>
                </div>

                {/* URL */}
                <p className="mb-6 line-clamp-2 break-all pl-[3rem] text-xs font-medium lowercase tracking-wider text-[#1a1612]/40 group-hover:text-[#1a1612]/60 transition-colors">
                    {bookmark.url}
                </p>
            </div>

            {/* Footer Action */}
            <div className="pl-[3rem]">
                <a
                    href={bookmark.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                        inline-flex items-center gap-2
                        text-xs font-semibold uppercase tracking-widest text-[#c9a96e]
                        transition-all duration-300
                        hover:tracking-[0.15em] hover:text-[#a07840]
                    "
                >
                    Visit
                    <ExternalLink className="h-3 w-3" />
                </a>
            </div>
        </div>
    );
}
