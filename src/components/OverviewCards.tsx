export default function OverviewCards({ overall }: { overall: { totalRolls:number; successRolls:number; avgSuccessesPerSuccessRoll:number }}) {
  return (
    <div className="grid sm:grid-cols-3 gap-4">
      <Card title="Total Rolls" value={overall.totalRolls} />
      <Card title="Success Rolls" value={overall.successRolls} />
      <Card title="Avg Successes (success rolls)" value={overall.avgSuccessesPerSuccessRoll} />
    </div>
  );
}
function Card({ title, value }: { title:string; value:number|string }) {
  return (
    <div className="rounded-xl border border-neutral-800 p-4">
      <div className="text-sm opacity-80">{title}</div>
      <div className="text-2xl font-semibold mt-1">{value}</div>
    </div>
  );
}
