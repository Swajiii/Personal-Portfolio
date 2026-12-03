export default function Tag({ label }: { label: string }) {
  return <li className="border-2 border-cyan px-2.5 py-0.5 font-mono text-xs text-cyan-soft">{label}</li>;
}
