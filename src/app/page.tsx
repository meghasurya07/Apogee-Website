import Hero from '@/components/Hero';
import HowItWorks from '@/components/HowItWorks';
import WhyThisMatters from '@/components/WhyThisMatters';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="relative bg-[#080A19] min-h-screen">
      {/* Single background video for the entire page */}
      <video
        className="fixed inset-0 w-full h-full object-cover z-0"
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260813_092641_de52eb87-daf2-41db-92cb-7a56eae012a5.mp4"
        autoPlay
        loop
        muted
        playsInline
      />
      <div className="relative z-10">
        <Hero />
        <HowItWorks />
        <WhyThisMatters />
        <Footer />
      </div>
    </div>
  );
}
