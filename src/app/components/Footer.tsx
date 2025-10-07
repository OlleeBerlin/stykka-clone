import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-black/5 mt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 grid gap-8 md:grid-cols-4">
        <div className="space-y-3">
          <p className="text-xs uppercase tracking-wider text-black/60">Legal</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/terms" className="hover:underline">Terms of Service</Link></li>
            <li><Link href="/return-policy" className="hover:underline">Return Policy</Link></li>
            <li><Link href="/privacy" className="hover:underline">Privacy Policy</Link></li>
          </ul>
        </div>
        <div className="space-y-3">
          <p className="text-xs uppercase tracking-wider text-black/60">Resources</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="#" className="hover:underline">3D Library</Link></li>
            <li><Link href="#" className="hover:underline">FAQ</Link></li>
            <li><Link href="#" className="hover:underline">Contact</Link></li>
          </ul>
        </div>
        <div className="space-y-3">
          <p className="text-xs uppercase tracking-wider text-black/60">Follow</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="#" className="hover:underline">Instagram</Link></li>
            <li><Link href="#" className="hover:underline">X.com</Link></li>
            <li><Link href="#" className="hover:underline">Threads</Link></li>
          </ul>
        </div>
        <div className="text-sm text-black/70">
          <p>Designed and manufactured in Denmark</p>
          <p className="mt-2">©2025 Stykka</p>
        </div>
      </div>
    </footer>
  );
}


