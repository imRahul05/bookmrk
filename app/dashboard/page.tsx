import { createClient } from '@/lib/supabase/server';
import BookmarkList from '@/components/dashboard/BookmarkList';
import { redirect } from 'next/navigation';
import LogoutButton from '@/components/dashboard/LogoutButton';
import Link from 'next/link';

export default async function DashboardPage() {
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
        /* ── Page root ── */
        <div className="font-body min-h-screen bg-[var(--bg-paper)] text-[var(--text-ink)]">

            {/* Ambient background orbs */}
            <div className="pointer-events-none fixed inset-0 overflow-hidden">
                <div className="absolute -top-40 -right-24 w-[500px] h-[500px] rounded-full bg-[#c9a96e]/15 blur-[120px]" />
                <div className="absolute -bottom-32 -left-16 w-[360px] h-[360px] rounded-full bg-[#c9a96e]/10 blur-[100px]" />
            </div>

            {/* ── Main container ── */}
            <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-10 pt-10 pb-20">

                {/* ══ HEADER ══ */}
                <header className="mb-12">

                    {/* Top bar: wordmark + user pill */}
                    <div className="anim-fade-up flex items-center justify-between mb-10">

                        {/* Wordmark */}
                        <h1 className="font-display font-light text-3xl sm:text-4xl tracking-[0.14em] uppercase"
                            style={{
                                background: 'linear-gradient(135deg, var(--text-ink) 30%, #4a4a4a 100%)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                backgroundClip: 'text',
                            }}>
                            Dashboard
                        </h1>

                        {/* User + logout cluster */}
                        <div className="anim-slide-in delay-1 flex items-center gap-3">
                            {/* Status pill */}
                            <div className="hidden sm:flex items-center gap-2.5 px-4 py-2 rounded-full
                                bg-white/40 border border-[#c9a96e]/30
                                backdrop-blur-sm shadow-sm">
                                <span
                                    className="status-dot w-2 h-2 rounded-full bg-green-500 flex-shrink-0"
                                />
                                <span className="text-xs font-medium tracking-wide text-[var(--text-ink)]/70 truncate max-w-[180px]">
                                    {user.email}
                                </span>
                            </div>
                            <LogoutButton />
                        </div>
                    </div>

                    {/* Decorative gold rule */}
                    <div className="anim-fade-up delay-1 h-px w-full rule-gold mb-10 opacity-60" />


                </header>

                {/* ══ MAIN CONTENT ══ */}
                <main className="anim-fade-up delay-4">
                    {/* Subtle section label */}
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-4 flex-1">
                            <span className="text-[11px] uppercase tracking-[0.22em] text-[#c9a96e]/80 font-medium whitespace-nowrap">
                                Recent bookmarks
                            </span>
                            <div className="h-px bg-[#c9a96e]/20 w-full" />
                        </div>
                        <Link href="/bookmarks" className="ml-4 text-xs font-medium text-[#c9a96e]/80 hover:text-[#c9a96e] transition-colors uppercase tracking-wider">
                            View all
                        </Link>
                    </div>

                    <BookmarkList initialBookmarks={bookmarks || []} limit={3} />
                </main>
            </div>
        </div>
    );
}