import {SpecSnapLogo} from '@/components/icons';
import {SpecSnapApp} from '@/components/spec-snap-app';

export default function Home() {
  return (
    <main className="container mx-auto flex min-h-screen flex-col items-center p-4 md:p-8">
      <div className="flex items-center gap-3">
        <SpecSnapLogo className="h-10 w-10" />
        <h1 className="font-headline text-4xl font-bold tracking-tighter text-primary">SpecSnap</h1>
      </div>
      <p className="mt-2 max-w-xl text-center text-muted-foreground">
        AI-Powered Image Resizer & Validator. Paste your rules, upload your image, and get a perfectly compliant file in seconds.
      </p>

      <div className="mt-8 w-full max-w-6xl">
        <SpecSnapApp />
      </div>

      <footer className="mt-auto pt-8 text-center text-sm text-muted-foreground">
        <p>
          Built for students and applicants. Powered by AI.
        </p>
      </footer>
    </main>
  );
}
