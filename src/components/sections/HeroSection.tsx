'use client';
import { useRole } from '@/hooks/useRole';
import { roleConfig } from '@/config/roleConfig';
export default function HeroSection() {
  const role = useRole();
  const { title, sub } = roleConfig[role];
  return (
    <section className="bg-[#0a0a0a] min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="w-full px-5 xl:w-360 xl:mx-auto 2xl:px-0 relative z-10">
        <div className="block text-center text-white">
          <h1 className="text-6xl mb-4 md:text-9xl font-bold uppercase">portfolio</h1>
          <h3 className="text-2xl whitespace-pre-wrap opacity-80">
            김수민{'   '}|{'   '}
            {title}
          </h3>
          <p className="text-sm tracking-[0.2em] opacity-40  mt-4">{sub}</p>
        </div>
      </div>
    </section>
  );
}
