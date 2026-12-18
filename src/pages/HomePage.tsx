import Hero from '../components/home/Hero';
import CategoryGrid from '../components/home/CategoryGrid';
import FeaturedDeals from '../components/home/FeaturedDeals';
import HowItWorks from '../components/home/HowItWorks';

export default function HomePage() {
  return (
    <>
      <Hero />
      <CategoryGrid />
      <FeaturedDeals />
      <HowItWorks />
    </>
  );
}
