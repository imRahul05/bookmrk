import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';

export default async function Home() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (user) {
        redirect('/dashboard');
    }

    return (
        <div className="flex min-h-screen flex-col items-center justify-center p-24 text-center">
            <h1 className="text-6xl font-black bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-6">
                Bookmrk
            </h1>
            <p className="text-xl text-gray-600 mb-12 max-w-2xl">
                The minimalist, real-time bookmark manager for your private web.
            </p>

            <Link href="/login">
                <Button variant="primary" className="text-xl px-12 py-4">
                    Get Started
                </Button>
            </Link>
        </div>
    );
}