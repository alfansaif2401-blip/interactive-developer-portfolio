export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/5 py-8">
      <div className="section-container flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
        <p className="text-xs text-gray-500">
          &copy; {year} Moh. Alfan Syaifullah. Seluruh hak cipta dilindungi.
        </p>
        <p className="text-xs text-gray-600">
          Dibangun dengan Next.js, Tailwind CSS &amp; Framer Motion.
        </p>
      </div>
    </footer>
  );
}
