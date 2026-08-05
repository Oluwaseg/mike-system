import {
  FinalCta,
  Footer,
  Founder,
  Guarantee,
  StickyWhatsApp,
  TrustStrip,
} from '@/components/landing/EndSections';
import { Process, Services, WhyUs } from '@/components/landing/MidSections';
import { Hero, Nav, Problem } from '@/components/landing/TopSections';

const title = 'Laptop Repair & Data Recovery in Computer Village, Ikeja';
const description =
  'Mike System Tech & IT Solution: engineer-led laptop diagnosis, repair, data recovery and virus removal in Computer Village, Ikeja. Free diagnosis.';

export const metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
};

export default function Index() {
  return (
    <div className='min-h-screen bg-brand-cream font-sans antialiased'>
      <Nav />
      <main>
        <Hero />
        <Problem />
        <Services />
        <WhyUs />
        <Process />
        <Founder />
        <TrustStrip />
        <Guarantee />
        <FinalCta />
      </main>
      <Footer />
      <StickyWhatsApp />
    </div>
  );
}
