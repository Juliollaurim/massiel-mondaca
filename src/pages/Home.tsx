import { Helmet } from 'react-helmet-async';
import Hero from '../components/sections/Hero';
import ValueProps from '../components/sections/ValueProps';
import ServicesGrid from '../components/sections/ServicesGrid';
import Gallery from '../components/sections/Gallery';
import HowItWorks from '../components/sections/HowItWorks';
import TestimonialsSection from '../components/sections/TestimonialsSection';
import CtaBanner from '../components/sections/CtaBanner';
import { SEO } from '../data/config';

export default function Home() {
  return (
    <>
      <Helmet>
        <title>{SEO.defaultTitle}</title>
        <meta name="description" content={SEO.defaultDescription} />
        <meta name="keywords" content={SEO.defaultKeywords} />
        <meta property="og:title" content={SEO.defaultTitle} />
        <meta property="og:description" content={SEO.defaultDescription} />
        <meta property="og:type" content="website" />
      </Helmet>
      <main>
        <Hero />
        <ValueProps />
        <ServicesGrid />
        <Gallery />
        <HowItWorks />
        <TestimonialsSection limit={3} />
        <CtaBanner />
      </main>
    </>
  );
}
