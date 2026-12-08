import { journey } from '../data/journey'
import SectionHeading from '../components/SectionHeading'
import Timeline from '../components/Timeline'

export default function Journey() {
  return (
    <section id="journey" className="py-24">
      <div className="container-x">
        <SectionHeading title="Career journey" sub="A path built on continuous learning and practical development." />
        <div className="max-w-2xl"><Timeline items={journey} /></div>
      </div>
    </section>
  )
}
