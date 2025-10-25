import ServiceCard from '../ServiceCard'
import serviceImage from '@assets/generated_images/Acupuncture_service_image_65768391.png'

export default function ServiceCardExample() {
  return (
    <div className="p-8 max-w-sm">
      <ServiceCard
        title="Acupuncture Therapy"
        description="Traditional Chinese acupuncture to restore balance and promote natural healing"
        image={serviceImage}
      />
    </div>
  )
}
