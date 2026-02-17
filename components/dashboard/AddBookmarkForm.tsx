'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Plus, Loader2 } from 'lucide-react';

import type { Database } from '@/types/database.types';

type Bookmark = Database['public']['Tables']['bookmarks']['Row'];

interface AddBookmarkFormProps {
    onAdd?: (bookmark: Bookmark) => void;
}

export default function AddBookmarkForm({ onAdd }: AddBookmarkFormProps) {
    const [title, setTitle] = useState('');
    const [url, setUrl] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const supabase = createClient();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!title || !url) return;
        setIsLoading(true);

        try {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) throw new Error('Not authenticated');

            const { data, error } = await supabase
                .from('bookmarks')
                .insert({ title, url, user_id: user.id })
                .select()
                .single();

            if (error) throw error;

            setTitle('');
            setUrl('');

            if (data && onAdd) {
                onAdd(data);
            }

            if (typeof window !== 'undefined' && (window as any).ot) {
                (window as any).ot.toast(
                    'Bookmark Added',
                    'Saved successfully.',
                    { variant: 'success', placement: 'bottom-right' }
                );
            }
        } catch (err) {
            console.error('Error adding bookmark:', err);
            if (typeof window !== 'undefined' && (window as any).ot) {
                (window as any).ot.toast(
                    'Error',
                    'Failed to add bookmark.',
                    { variant: 'danger', placement: 'bottom-right' }
                );
            }
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="font-sans">
            <div
                className="
          relative mb-8 rounded-2xl border
          border-[#c9a96e]/30 bg-white
          p-6 sm:p-8
          shadow-[0_1px_0_rgba(201,169,110,0.12)_inset,0_8px_32px_rgba(180,150,80,0.07),0_2px_8px_rgba(0,0,0,0.04)]
          focus-within:border-[#c9a96e]/60
          focus-within:shadow-[0_1px_0_rgba(201,169,110,0.15)_inset,0_12px_40px_rgba(180,150,80,0.12),0_2px_8px_rgba(0,0,0,0.05)]
          transition
        "
            >
                {/* gold accent line */}
                <div className="absolute top-0 left-1/2 h-[2px] w-20 -translate-x-1/2 rounded bg-gradient-to-r from-transparent via-[#c9a96e] to-transparent" />

                {/* Heading */}
                <h2 className="font-serif text-2xl font-light tracking-widest text-[#1a1612]">
                    Add Bookmark
                </h2>
                <p className="mt-1 mb-7 text-[11px] uppercase tracking-[0.25em] text-[#c9a96e]/80">
                    Save a new link to your collection
                </p>

                {/* Form */}
                <form
                    onSubmit={handleSubmit}
                    className="flex flex-wrap items-end gap-4"
                >
                    {/* Title */}
                    <div className="flex min-w-0 flex-1 basis-[180px] flex-col gap-2">
                        <label className="pl-1 text-[11px] font-medium uppercase tracking-[0.2em] text-[#8a7355]">
                            Title
                        </label>
                        <input
                            type="text"
                            placeholder="My Favourite Blog"
                            value={title}
                            onChange={e => setTitle(e.target.value)}
                            required
                            autoComplete="off"
                            className="
                w-full rounded-xl border border-[#c9a96e]/30
                bg-[#faf9f7] px-4 py-3 text-sm text-[#1a1612]
                placeholder:text-black/30
                outline-none transition
                hover:border-[#c9a96e]/60 hover:bg-white
                focus:border-[#c9a96e] focus:bg-white
                focus:ring-4 focus:ring-[#c9a96e]/20
              "
                        />
                    </div>

                    {/* URL */}
                    <div className="flex min-w-0 flex-1 basis-[180px] flex-col gap-2">
                        <label className="pl-1 text-[11px] font-medium uppercase tracking-[0.2em] text-[#8a7355]">
                            URL
                        </label>
                        <input
                            type="url"
                            placeholder="https://example.com"
                            value={url}
                            onChange={e => setUrl(e.target.value)}
                            required
                            autoComplete="off"
                            className="
                w-full rounded-xl border border-[#c9a96e]/30
                bg-[#faf9f7] px-4 py-3 text-sm text-[#1a1612]
                placeholder:text-black/30
                outline-none transition
                hover:border-[#c9a96e]/60 hover:bg-white
                focus:border-[#c9a96e] focus:bg-white
                focus:ring-4 focus:ring-[#c9a96e]/20
              "
                        />
                    </div>

                    {/* Button */}
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="
              group relative flex w-full items-center justify-center gap-2
              overflow-hidden rounded-xl
              bg-gradient-to-br from-[#d4b07a] via-[#b8874a] to-[#9a6e35]
              px-6 py-3 text-sm font-medium tracking-wide text-white
              shadow-[0_1px_0_rgba(255,255,255,0.2)_inset,0_4px_16px_rgba(180,130,60,0.3),0_1px_4px_rgba(0,0,0,0.1)]
              transition
              hover:-translate-y-[1px] hover:scale-[1.03]
              hover:shadow-[0_1px_0_rgba(255,255,255,0.25)_inset,0_8px_24px_rgba(180,130,60,0.38),0_2px_6px_rgba(0,0,0,0.12)]
              active:scale-95
              disabled:cursor-not-allowed disabled:opacity-60 disabled:transform-none
              sm:w-auto
            "
                    >
                        {/* shimmer */}
                        <span
                            className="
                pointer-events-none absolute inset-0
                -translate-x-full skew-x-[-20deg]
                bg-gradient-to-r from-transparent via-white/20 to-transparent
                transition duration-700
                group-hover:translate-x-[200%]
              "
                        />

                        <span
                            className={`relative flex items-center transition ${isLoading ? '' : 'group-hover:rotate-90 group-hover:scale-110'
                                }`}
                        >
                            {isLoading ? (
                                <Loader2 size={15} className="animate-spin" />
                            ) : (
                                <Plus size={15} />
                            )}
                        </span>

                        <span className="relative">
                            {isLoading ? 'Saving…' : 'Add Bookmark'}
                        </span>
                    </button>
                </form>
            </div>
        </div>
    );
}
