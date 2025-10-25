import BranchCard from '../BranchCard'
import branchImage from '@assets/generated_images/Facility_interior_8646aec4.png'

export default function BranchCardExample() {
  return (
    <div className="p-8 max-w-sm">
      <BranchCard
        name="LanCharm Downtown"
        address="123 Wellness Street, Downtown District, City 10000"
        phone="+1 (555) 123-4567"
        image={branchImage}
      />
    </div>
  )
}
