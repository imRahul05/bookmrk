export { };

declare global {
    interface Window {
        ot: {
            toast: (
                title: string,
                message: string,
                options?: {
                    variant?: 'dull' | 'success' | 'warning' | 'error' | 'danger';
                    duration?: number;
                    placement?: 'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right';
                }
            ) => void;
        };
    }

    const ot: Window['ot'];
}
