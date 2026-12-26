import { motion } from 'framer-motion';
import HeroSection from '../sections/HeroSection';
import AboutPreviewSection from '../sections/AboutPreviewSection';
import AcademicExcellenceSection from '../sections/AcademicExcellenceSection';
import FacilitiesSection from '../sections/FacilitiesSection';
import StudentLifeSection from '../sections/StudentLifeSection';
import TestimonialsSection from '../sections/TestimonialsSection';
import AnnouncementsSection from '../sections/AnnouncementsSection';
import QuickContactSection from '../sections/QuickContactSection';

export default function HomePage() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <HeroSection />
      <AboutPreviewSection />
      <AcademicExcellenceSection />
      <FacilitiesSection />
      <StudentLifeSection />
      <TestimonialsSection />
      <AnnouncementsSection />
      <QuickContactSection />
    </motion.main>
  );
}
