// Closing brand mark: the original extruded DepthText + WebGL waves,
// recoloured to the reach logo (cream face, maroon depth).
import Waves from './Waves'
import DepthText from '@/components/ui/DepthText'
import { CONTACT, BOOKING_URL } from '@/lib/content'

export default function BrandMark() {
  return (
    <section className="brandmark" aria-label="Reach by Raff">
      <div className="brandmark-bg" aria-hidden="true"><Waves preset="night" mouse speed={0.3} /></div>
      <div className="brandmark-vignette" aria-hidden="true" />
      <div className="brandmark-inner">
        <DepthText
          text="reach"
          layers={34}
          depth={2.4}
          faceColor="#F1E7CD"
          depthColor="#6E1E2A"
          tilt={7.5}
          pointerTracking
          smoothing={0.14}
          perspective={900}
          autoOrbit
          orbitSpeed={0.3}
          fontSize="clamp(4.5rem, 19vw, 15rem)"
          fontWeight={700}
          shadow
          className="brandmark-text"
        />
        <p className="brandmark-tag">Stop losing the customers you already paid for.</p>
        <p className="brandmark-contact">
          <a href={`tel:${CONTACT.phoneTel}`}>{CONTACT.phoneDisplay}</a>
          <span aria-hidden="true">·</span>
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">Book a call →</a>
        </p>
      </div>
    </section>
  )
}
