'use client';

import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { LogOut, Loader2 } from 'lucide-react';
import { useState } from 'react';

export default function LogoutButton() {
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();
    const supabase = createClient();

    const handleLogout = async () => {
        setIsLoading(true);
        try {
            const { error } = await supabase.auth.signOut();
            if (error) throw error;

            if (typeof window !== 'undefined' && window.ot) {
                window.ot.toast('Logged Out', 'See you soon!', {
                    variant: 'success',
                    placement: 'top-center'
                });
            }

            // Force a hard refresh/redirect to ensure all state is cleared
            window.location.href = '/login';
        } catch (error) {
            console.error('Logout error:', error);
            if (typeof window !== 'undefined' && window.ot) {
                window.ot.toast('Error', 'Failed to log out.', {
                    variant: 'danger',
                    placement: 'top-center'
                });
            }
            setIsLoading(false);
        }
    };

    return (
        <Button
            variant="ghost"
            onClick={handleLogout}
            disabled={isLoading}
            className="text-[#1a1612]/60 hover:text-red-700 hover:bg-red-50/80 hover:border-red-100 gap-2 transition-all duration-300 border border-transparent"
        >
            {isLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
                <LogOut className="w-4 h-4" />
            )}
            <span className="hidden sm:inline font-medium tracking-wide text-xs uppercase">Sign Out</span>
        </Button>
    );
}
