import Link from "next/link";
import { model } from "@/lib/modelData";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="currentColor"
      viewBox="0 0 24 24"
      aria-hidden
    >
      <path
        fillRule="evenodd"
        d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.034.06 1.381.06 3.808 0 2.43-.013 2.784-.06 3.808-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.034.048-1.381.06-3.808.06-2.43 0-2.784-.013-3.808-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.048-1.034-.06-1.381-.06-3.808 0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.248 2 11.685 2zM12 6.865a5.135 5.135 0 100 10.27 5.135 5.135 0 000-10.27zm0 8.468a3.333 3.333 0 110-6.666 3.333 3.333 0 010 6.666zm5.338-9.87a1.2 1.2 0 100 2.4 1.2 1.2 0 000-2.4z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export function Footer() {
  const instagramUrl = model.socials?.instagram;

  return (
    <footer className="mt-16 border-t border-white/5 py-8">
      <div className="page-section flex flex-col gap-4 text-xs text-muted md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap items-center gap-4">
          <p>
            © {new Date().getFullYear()} Hajara Eliyas. Portfolio and booking
            experience.
          </p>
          {instagramUrl && (
            <Link
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-muted transition hover:text-white"
              aria-label="Instagram"
            >
              <InstagramIcon className="h-5 w-5" />
            </Link>
          )}
        </div>
        <p className="max-w-md leading-relaxed">
          Crafted as a cinematic, editorial-first digital presence. Built with
          Next.js, TypeScript, and motion-forward UI.
        </p>
      </div>
    </footer>
  );
}

