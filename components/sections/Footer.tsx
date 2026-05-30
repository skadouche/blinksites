import { Twitter, Instagram, Linkedin } from 'lucide-react';
import Logo from '@/components/ui/Logo';

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] py-10 px-6 md:px-10 lg:px-16">
      <div className="container-x flex flex-col md:flex-row items-center justify-between gap-6">
        <Logo />
        <p className="text-sm text-text-muted text-center">
          Helping local businesses think global.
        </p>
        <div className="flex items-center gap-5 text-text-muted">
          <a href="#" aria-label="Twitter" className="hover:text-white transition">
            <Twitter className="h-4 w-4" />
          </a>
          <a href="#" aria-label="Instagram" className="hover:text-white transition">
            <Instagram className="h-4 w-4" />
          </a>
          <a href="#" aria-label="LinkedIn" className="hover:text-white transition">
            <Linkedin className="h-4 w-4" />
          </a>
          <span className="text-xs">© {new Date().getFullYear()}</span>
        </div>
      </div>
    </footer>
  );
}
