type MetricCardProps = { label: string; value: string };
export function MetricCard({ label, value }: MetricCardProps) { return <div className="rounded-2xl bg-black/20 p-4"><p className="text-xs text-white/50">{label}</p><p className="mt-1 font-semibold">{value}</p></div>; }
