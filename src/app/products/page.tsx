import Pageheader from '@/components/sections/product-collection/Pageheader'
import Productgrid from '@/components/sections/product-collection/Productgrid'
import Features from '@/components/sections/product-collection/Features'
import Gallery from '@/components/sections/product-collection/Gallery'

export default function ProductCollectionPage() {
  return (
    <>
      <Pageheader />
      <Productgrid />
      <Features />
      <Gallery />
    </>
  )
}