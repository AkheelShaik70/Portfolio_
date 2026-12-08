import { Sparkles } from 'lucide-react'

export default function AIStatusPanel() {
  return (
    <div className="glass mt-8 flex flex-col gap-4 border-amber-400/30 p-6 sm:flex-row sm:items-start">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-amber-400/10 text-amber-300">
        <Sparkles size={20} aria-hidden="true" />
      </span>
      <div>
        <div className="flex flex-wrap items-center gap-3">
          <h4 className="font-display text-lg font-semibold text-white">AI assistant integration</h4>
          <span className="rounded-full border border-amber-400/50 bg-amber-400/10 px-3 py-1 text-xs font-semibold text-amber-300">In development</span>
        </div>
        <p className="mt-2 max-w-2xl text-slate-400">
          An AI assistant using Groq is planned for SupportAI. It is not part of the working feature set and stays marked as in development until the integration has been tested and completed.
        </p>
      </div>
    </div>
  )
}
