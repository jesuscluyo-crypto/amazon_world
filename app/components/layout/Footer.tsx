'use client';

export default function Footer() {
  return (
    <footer className="bg-tertiary text-white py-16 md:py-20">
      <div className="max-w-container-max mx-auto px-6 md:px-16">
        {/* Top Section: Logo + Description + Socials */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-10 mb-12 pb-12 border-b border-white/20">
          {/* Logo & Description */}
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-2xl">
              🌿
            </div>
            <h3 className="font-display-lg text-2xl font-bold">Amazon World</h3>
          </div>

          {/* Social Links */}
          <div className="flex gap-3 flex-wrap">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2 bg-white/10 hover:bg-white/20 rounded-full text-12px font-bold uppercase tracking-widest transition-colors"
              aria-label="Facebook"
            >
              FACEBOOK
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2 bg-white/10 hover:bg-white/20 rounded-full text-12px font-bold uppercase tracking-widest transition-colors"
              aria-label="Instagram"
            >
              INSTAGRAM
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2 bg-white/10 hover:bg-white/20 rounded-full text-12px font-bold uppercase tracking-widest transition-colors"
              aria-label="LinkedIn"
            >
              LINKEDIN
            </a>
            <a
              href="https://wa.me/?text=Hola%20Amazon%20World%2C%20me%20gustaría%20obtener%20más%20información"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2 bg-white/10 hover:bg-white/20 rounded-full text-12px font-bold uppercase tracking-widest transition-colors"
              aria-label="WhatsApp"
            >
              WHATSAPP
            </a>
          </div>
        </div>

        {/* Bottom Section: Copyright */}
        <div className="text-center">
          <p className="text-12px text-white/70 mb-2">
            © 2026 Copyright – Amazon World | Diseñado por Amazon
          </p>
          <p className="text-12px text-white/70">Powered by Next.js</p>
        </div>
      </div>
    </footer>
  );
}
