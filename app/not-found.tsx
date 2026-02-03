
import Link from 'next/link';

export default function NotFound() {
    return (
        <div className="min-h-screen bg-background flex flex-col items-center justify-center text-center px-4">
            <span className="text-primary text-xs font-sans uppercase tracking-[0.2em] mb-6">404</span>
            <h1 className="font-serif text-6xl md:text-8xl mb-8">Lost in Paradise?</h1>
            <p className="font-sans text-foreground/60 max-w-md leading-relaxed mb-12">
                The page you are looking for has vanished like a mirage. Let us guide you back to civilization (or another secluded island).
            </p>
            <Link href="/" className="bg-primary text-white px-8 py-4 text-xs font-sans tracking-[0.2em] uppercase hover:bg-primary/90 transition-colors">
                Return Home
            </Link>
        </div>
    );
}
