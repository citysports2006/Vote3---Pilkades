export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-10 mt-10">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <p className="font-black neon-text text-lg tracking-tighter mb-4">VOTE3</p>
        <div className="flex justify-center gap-6 text-xs text-white/20 mb-4">
          <a href="#" className="hover:text-white/50 transition">Kebijakan Privasi</a>
          <a href="#" className="hover:text-white/50 transition">Syarat Ketentuan</a>
          <a href="#" className="hover:text-white/50 transition">Bantuan</a>
        </div>
        <p className="text-white/15 text-xs font-mono">
          © 2024 Pemerintah Desa Sukamaju · Powered by Ethereum Blockchain
        </p>
      </div>
    </footer>
  );
}