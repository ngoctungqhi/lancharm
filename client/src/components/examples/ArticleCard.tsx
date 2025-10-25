import ArticleCard from '../ArticleCard'
import articleImage from '@assets/generated_images/Acupuncture_service_image_65768391.png'

export default function ArticleCardExample() {
  return (
    <div className="p-8 max-w-sm">
      <ArticleCard
        title="The Benefits of Traditional Acupuncture in Modern Wellness"
        excerpt="Discover how ancient Eastern medicine techniques are transforming modern healthcare approaches..."
        category="Health & Wellness"
        date="Oct 20, 2025"
        image={articleImage}
      />
    </div>
  )
}
