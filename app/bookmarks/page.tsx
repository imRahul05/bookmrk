
import { createClient } from '@/lib/supabase/server';
import BookmarkList from '@/components/dashboard/BookmarkList';
import { redirect } from 'next/navigation';
import LogoutButton from '@/components/dashboard/LogoutButton';
import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';

export default async function AllBookmarksPage() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        redirect('/login');
    }

    const { data: bookmarks } = await supabase
        .from('bookmarks')
        .select('*')
        .order('created_at', { ascending: false });

    return (
        <div className="font-body min-h-screen bg-[var(--bg-paper)] text-[var(--text-ink)]">
            {/* Ambient background orbs */}
            <div className="pointer-events-none fixed inset-0 overflow-hidden">
                <div className="absolute -top-40 -right-24 w-[500px] h-[500px] rounded-full bg-[#c9a96e]/15 blur-[120px]" />
                <div className="absolute -bottom-32 -left-16 w-[360px] h-[360px] rounded-full bg-[#c9a96e]/10 blur-[100px]" />
            </div>

            <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-10 pt-10 pb-20">
                <header className="mb-12">
                    <div className="anim-fade-up flex items-center justify-between mb-10">
                        <div className="flex items-center gap-4">
                            <Link href="/dashboard" className="text-[#c9a96e]/60 hover:text-[#c9a96e] transition-colors">
                                <ChevronLeft className="w-6 h-6" />
                            </Link>
                            <h1 className="font-display font-light text-3xl sm:text-4xl tracking-[0.14em] uppercase"
                                style={{
                                    background: 'linear-gradient(135deg, var(--text-ink) 30%, #4a4a4a 100%)',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                    backgroundClip: 'text',
                                }}>
                                All Bookmarks
                            </h1>
                        </div>

                        <div className="anim-slide-in delay-1 flex items-center gap-3">
                            <LogoutButton />
                        </div>
                    </div>

                    <div className="anim-fade-up delay-1 h-px w-full rule-gold mb-10 opacity-60" />
                </header>

                <main className="anim-fade-up delay-4">
                    <BookmarkList initialBookmarks={bookmarks || []} showAddForm={false} showListHeader={false} />
                </main>
            </div>
        </div>
    );
}
