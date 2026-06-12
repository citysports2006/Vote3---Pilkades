export default function VoteResults({ candidates }) {
  const total = candidates.reduce((sum, c) => sum + Number(c.voteCount), 0);

  return (
    <div id="hasil" className="card-bg rounded-2xl p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-black text-white">Hasil Real-time</h2>
          <p className="text-white/30 text-sm mt-1">Total suara: {total.toLocaleString('id-ID')}</p>
        </div>
        <span className="text-xs font-mono px-3 py-1 rounded-full" style={{background: 'rgba(0,255,136,0.1)', color: '#00ff88', border: '1px solid rgba(0,255,136,0.2)'}}>
          ● LIVE
        </span>
      </div>

      {candidates.map((c, i) => {
        const pct = total > 0 ? ((Number(c.voteCount) / total) * 100).toFixed(1) : 0;
        return (
          <div key={i} className="mb-6">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-white/70 font-medium">{c.name}</span>
              <span className="font-black" style={{color: '#00ff88'}}>{pct}%</span>
            </div>
            <div className="w-full rounded-full h-2" style={{background: 'rgba(255,255,255,0.05)'}}>
              <div className="progress-bar h-2 rounded-full transition-all duration-700" style={{width: `${pct}%`}} />
            </div>
          </div>
        );
      })}

      <div className="mt-6 rounded-xl p-4 flex items-start gap-3" style={{background: 'rgba(0,255,136,0.04)', border: '1px solid rgba(0,255,136,0.08)'}}>
        <span style={{color: '#00ff88'}}>ⓘ</span>
        <p className="text-white/30 text-xs leading-relaxed">
          Hasil diproses secara real-time melalui jaringan blockchain untuk menjamin transparansi penuh.
        </p>
      </div>
    </div>
  );
}