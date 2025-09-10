export default function Leaderboard({ rows }: { rows: Array<{user:string; rolls:number; avgSuccesses:number}> }) {
  return (
    <div className="rounded-xl border border-neutral-800 p-4">
      <h3 className="font-semibold mb-3">Leaderboard (avg successes)</h3>
      <table className="w-full text-sm">
        <thead className="opacity-70">
          <tr><th className="text-left">Player</th><th className="text-right">Rolls</th><th className="text-right">Avg Successes</th></tr>
        </thead>
        <tbody>
          {rows.map((r,i)=>(
            <tr key={i} className="border-t border-neutral-800">
              <td className="py-2">{r.user}</td>
              <td className="py-2 text-right">{r.rolls}</td>
              <td className="py-2 text-right">{r.avgSuccesses.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
