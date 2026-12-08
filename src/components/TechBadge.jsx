const hues = ['#00E5FF', '#00D5C0', '#8B5CF6']

export default function TechBadge({ label, index = 0 }) {
  const mono = label.replace(/[^A-Za-z0-9 ]/g, '').split(' ').map((w) => w[0]).join('').slice(0, 2)
  const c = hues[index % hues.length]
  return (
    <span className="chip">
      <span
        aria-hidden="true"
        className="grid h-6 w-6 place-items-center rounded-md font-display text-[10px] font-bold"
        style={{ color: c, background: `${c}1f`, border: `1px solid ${c}55` }}
      >
        {mono}
      </span>
      {label}
    </span>
  )
}
