import { Suspense } from 'react';
import DefaultLayout from '@/components/layouts/DefaultLayout';
import HeroSection from '@/components/sections/HeroSection';
import Profile from '@/components/sections/Profile';
import Work from '@/components/sections/Projects';
import WorkExperience from '@/components/sections/WorkExperience';

export default function Home() {
  return (
    <Suspense>
      <DefaultLayout>
        <HeroSection />
        <Profile />
        <WorkExperience />
        <Work />
      </DefaultLayout>
    </Suspense>
  );
}
