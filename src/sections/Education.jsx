import { education, training } from '../data/education'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import Timeline from '../components/Timeline'
import Tilt from '../components/Tilt'

export default function Education() {
  return (
    <section id="education" className="py-24">
      <div className="container-x">
        <SectionHeading title="Education & training" />
        <div className="grid gap-14 lg:grid-cols-2">
          <div>
            <h3 className="mb-7 font-display text-xl font-semibold text-white">Education</h3>
            <Timeline items={education} />
          </div>
          <div>
            <h3 className="mb-7 font-display text-xl font-semibold text-white">Training</h3>
            <div className="space-y-4">
              {training.map((t, i) => (
                <Reveal key={t.title} delay={i * 0.08}>
                  <Tilt className="glass p-6">
                    <h4 className="font-display text-lg font-semibold text-white">{t.title}</h4>
                    <p className="text-teal">{t.place}</p>
                    {t.period && <p className="mt-1 text-sm text-slate-400">{t.period}</p>}
                    <p className="mt-2 text-slate-400">{t.note}</p>
                  </Tilt>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
