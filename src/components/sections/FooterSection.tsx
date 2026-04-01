import Link from "next/link";
import { Camera, Music2, Users2 } from "lucide-react";

import { BrandLogo } from "@/components/shared/BrandLogo";

export function FooterSection() {
  return (
    <footer id="kontak" className="bg-[#1B4332] text-white\">
      <div className="container mx-auto grid grid-cols-1 gap-6 sm:gap-8 md:gap-10 px-3 sm:px-4 py-10 sm:py-12 md:py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <BrandLogo className="h-10 w-auto sm:h-12 md:h-14" width={240} height={80} />
          <p className="mt-3 sm:mt-4 text-xs sm:text-sm text-white/75">
            Menemani perjalanan wisata alam dengan layanan premium yang tetap hangat dan lokal.
          </p>
          <div className="mt-4 sm:mt-5 flex items-center gap-2">
            {[Camera, Users2, Music2].map((Icon, index) => (
              <a
                key={index}
                href="#"
                className="inline-flex size-8 sm:size-9 items-center justify-center rounded-full border border-white/20 text-white/90 transition hover:bg-white/15"
              >
                <Icon className="size-3 sm:size-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-xs sm:text-sm font-semibold tracking-wider uppercase">Jelajahi</h3>
          <ul className="mt-3 sm:mt-4 space-y-1 sm:space-y-2 text-xs sm:text-sm text-white/75">
            <li><Link href="#destinasi" className="hover:text-white transition">Destinasi</Link></li>
            <li><Link href="#pengalaman" className="hover:text-white transition">Pengalaman</Link></li>
            <li><Link href="#" className="hover:text-white transition">Galeri</Link></li>
            <li><Link href="#" className="hover:text-white transition">Blog</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs sm:text-sm font-semibold tracking-wider uppercase">Bantuan</h3>
          <ul className="mt-3 sm:mt-4 space-y-1 sm:space-y-2 text-xs sm:text-sm text-white/75">
            <li><Link href="#kontak" className="hover:text-white transition">Kontak</Link></li>
            <li><Link href="#" className="hover:text-white transition">FAQ</Link></li>
            <li><Link href="#" className="hover:text-white transition">Kebijakan Booking</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs sm:text-sm font-semibold tracking-wider uppercase">Kontak</h3>
          <ul className="mt-3 sm:mt-4 space-y-1 sm:space-y-2 text-xs sm:text-sm text-white/75">
            <li>hello@brastagiview.id</li>
            <li>+62 812-3456-7890</li>
            <li>Jl. Veteran No. 18, Berastagi</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="container mx-auto flex flex-col items-center justify-between gap-2 sm:gap-3 px-3 sm:px-4 py-3 sm:py-4 text-xs text-white/70 md:flex-row">
          <p>© 2026 BrastagiView. All rights reserved.</p>
          <div className="flex items-center gap-3 sm:gap-4 text-xs">
            <Link href="#" className="hover:text-white transition">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
