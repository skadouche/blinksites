import Nav from '@/components/Nav';
import Hero from '@/components/sections/Hero';
import TrustBar from '@/components/sections/TrustBar';
import ValueProps from '@/components/sections/ValueProps';
import Portfolio from '@/components/sections/Portfolio';
import Process from '@/components/sections/Process';
import LeadForm from '@/components/sections/LeadForm';
import Footer from '@/components/sections/Footer';

export default function HomePage() {
  return (
    <main className="relative">
      <Nav />
      <Hero />
      <TrustBar />
      <ValueProps />
      <Portfolio />
      <Process />
      <LeadForm />
      <Footer />
    </main>
  );
}
