import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import WhyChooseSection from '@/components/WhyChooseSection';
import SymptomCheckerSection from '@/components/SymptomCheckerSection';
import ServicesSection from '@/components/ServicesSection';
import EducationCenterSection from '@/components/EducationCenterSection';
import AcademicProfileSection from '@/components/AcademicProfileSection';
import MediaTeachingSection from '@/components/MediaTeachingSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <WhyChooseSection />
        <SymptomCheckerSection />
        <ServicesSection />
        <EducationCenterSection />
        <AcademicProfileSection />
        <MediaTeachingSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
