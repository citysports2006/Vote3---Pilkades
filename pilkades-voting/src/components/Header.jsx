export default function Header({ votingOpen }) {
  return (
    <div className="bg-green-700 text-white py-6 px-4 text-center shadow">
      <h1 className="text-3xl font-bold">🗳️ E-Voting Pilkades</h1>
      <p className="text-green-200 mt-1">Desa Sukamaju — Transparan & Terpercaya</p>
      <div className="mt-3">
        {votingOpen ? (
          <span className="bg-green-400 text-green-900 px-4 py-1 rounded-full text-sm font-semibold">
            ✅ Voting Sedang Berlangsung
          </span>
        ) : (
          <span className="bg-red-400 text-white px-4 py-1 rounded-full text-sm font-semibold">
            🔒 Voting Ditutup
          </span>
        )}
      </div>
    </div>
  );
}