import { useState, useEffect } from 'react';
import { Hero } from '../components/Hero';
import { MissionVision } from '../components/MissionVision';
import { ServicesGrid } from '../components/ServicesGrid';
import { HowItWorks } from '../components/HowItWorks';
import { ClimateSpotlight } from '../components/home/ClimateSpotlight';
import { ShopPreview } from '../components/home/ShopPreview';
import { QuickStats } from '../components/home/QuickStats';
import { TestimonialsSlider } from '../components/home/TestimonialsSlider';
import { HolidayProgramPopup } from '../components/HolidayProgramPopup';
import { HolidayProgramBadge } from '../components/HolidayProgramBadge';

const POPUP_STORAGE_KEY = 'simlab-holiday-popup-dismissed';
const POPUP_DELAY = 3000;

export function HomePage() {
  const [showPopup, setShowPopup] = useState(false);
  const [showBadge, setShowBadge] = useState(false);

  useEffect(() => {
    const dismissedData = localStorage.getItem(POPUP_STORAGE_KEY);

    if (dismissedData) {
      const { timestamp } = JSON.parse(dismissedData);
      const hoursSinceDismissed = (Date.now() - timestamp) / (1000 * 60 * 60);

      if (hoursSinceDismissed < 24) {
        setShowBadge(true);
        return;
      }
    }

    const programStartDate = new Date('2025-11-10');
    const programEndDate = new Date('2025-11-21');
    const today = new Date();
    const isProgramPeriod = today >= programStartDate && today <= programEndDate;
    const hasNotStarted = programStartDate > today;

    if (hasNotStarted || isProgramPeriod) {
      const timer = setTimeout(() => {
        setShowPopup(true);
      }, POPUP_DELAY);

      return () => clearTimeout(timer);
    }
  }, []);

  const handleClosePopup = () => {
    setShowPopup(false);
    setShowBadge(true);
    localStorage.setItem(
      POPUP_STORAGE_KEY,
      JSON.stringify({ timestamp: Date.now() })
    );
  };

  const handleOpenPopup = () => {
    setShowPopup(true);
    setShowBadge(false);
  };

  return (
    <>
      <Hero />
      <MissionVision />
      <ServicesGrid />
      <HowItWorks />
      <ClimateSpotlight />
      <ShopPreview />
      <QuickStats />
      <TestimonialsSlider />

      <HolidayProgramPopup isOpen={showPopup} onClose={handleClosePopup} />
      {showBadge && <HolidayProgramBadge onClick={handleOpenPopup} />}
    </>
  );
}
