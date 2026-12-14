import { Helmet } from 'react-helmet-async'
import { Hero } from '../components/home/Hero'
import { FeaturedDishes } from '../components/home/FeaturedDishes'
import { StoryTeaser } from '../components/home/StoryTeaser'
import { InfoStrip } from '../components/home/InfoStrip'
import { FinalCTA } from '../components/home/FinalCTA'

export function Home() {
  return (
    <>
      <Helmet>
        <title>Munay Sazón | Cocina Cusqueña</title>
        <meta
          name="description"
          content="Restaurante de comida cusqueña en el corazón del Cusco. Descubre platos tradicionales como el cuy chactado, rocoto relleno y trucha del Urubamba."
        />
      </Helmet>
      <Hero />
      <FeaturedDishes />
      <StoryTeaser />
      <InfoStrip />
      <FinalCTA />
    </>
  )
}
