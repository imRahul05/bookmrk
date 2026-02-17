'use client';

import { createClient } from '@/lib/supabase/client';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export default function LoginPage() {
    const supabase = createClient();

    const handleLogin = async (e: React.MouseEvent<HTMLButtonElement>) => {
        const btn = e.currentTarget;
        btn.classList.add('loading');
        btn.disabled = true;

        await supabase.auth.signInWithOAuth({
            provider: 'google',
            options: { redirectTo: `${window.location.origin}/auth/callback` },
        });
    };

    return (
        <div className="login-root">
            <div className="login-card">

                {/* ── Wordmark ── */}
                <h1 className="wordmark">Bookmrk</h1>
                <p className="tagline">Private · Real-time · Yours</p>

                {/* ── Divider ── */}
                <div className="divider"><span>continue with</span></div>

                {/* ══ THE BUTTON ══ */}
                <div className="gsi-btn-wrap">
                    <button className="gsi-btn" onClick={handleLogin} aria-label="Sign in with Google">

                        <div className="gsi-inner">
                            {/* shimmer sweep */}
                            <div className="gsi-shimmer" />

                            {/* Google G */}
                            <span className="g-logo">
                                <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" />
                                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                                </svg>
                            </span>

                            <span className="gsi-label">Sign in with Google</span>

                            {/* arrow that slides in on hover */}
                            <svg className="gsi-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M5 12h14M13 6l6 6-6 6" />
                            </svg>
                        </div>
                    </button>
                </div>

                {/* ── Footnote ── */}
                <p className="footnote">
                    Secured by <a href="https://supabase.com" target="_blank" rel="noopener noreferrer">Supabase</a>
                </p>

            </div>
        </div>
    );
}