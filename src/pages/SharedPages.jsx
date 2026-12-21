import { Link } from 'react-router-dom'
import { PackageOpen } from 'lucide-react'
import { EmptyState, Button } from '../components/common/UI'

export function HomePage() {
  return (
    <section className="page page-home">
      <div className="hero-panel">
        <p className="eyebrow">The everyday collection</p>
        <h1>Well-made finds for modern living.</h1>
        <p>Discover considered products, dependable delivery, and straightforward service.</p>
        <Link to="/products"><Button>Shop the collection</Button></Link>
      </div>
    </section>
  )
}

export function ComingSoonPage({ title, description = 'This feature is part of the upcoming implementation phase.' }) {
  return (
    <section className="page">
      <EmptyState icon={<PackageOpen />} title={title} description={description} action={<Link to="/"><Button variant="secondary">Back to store</Button></Link>} />
    </section>
  )
}

export function NotFoundPage() {
  return (
    <section className="page">
      <EmptyState title="Page not found" description="The page you requested does not exist." action={<Link to="/"><Button>Return home</Button></Link>} />
    </section>
  )
}
