import TestimonialCard from '../TestimonialCard'
import clientImage from '@assets/generated_images/Client_testimonial_photo_31a5cdb4.png'

export default function TestimonialCardExample() {
  return (
    <div className="p-8 max-w-md">
      <TestimonialCard
        name="Sarah Chen"
        image={clientImage}
        quote="LanCharm transformed my approach to wellness. The acupuncture treatments helped me manage my chronic pain naturally."
        result="Lost 15kg in 3 months"
      />
    </div>
  )
}
