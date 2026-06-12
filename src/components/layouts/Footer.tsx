'use client';

import { roleConfig } from '@/config/roleConfig';
import { useRole } from '@/hooks/useRole';

export default function Footer() {
  const role = useRole();
  const { title } = roleConfig[role];
  return (
    <footer className="bg-[#0a0a0a] flex items-center justify-center relative py-10">
      <div className="w-full px-5 py-8 xl:w-360 xl:mx-auto 2xl:px-0 xl:py-0 relative z-10">
        <div className="flex flex-col xl:flex-row justify-between items-start xl:items-end gap-10 mb-6">
          <div className="flex gap-3">
            <span>Email</span>
            <a
              href="mailto:sumink96@naver.com"
              className="flex items-center gap-3 text-[14px] text-[#555] hover:text-[#f0f0f0] transition-colors duration-200 group"
            >
              sumink96@naver.com
            </a>
            <span className="w-px h-4 bg-[#333] group-hover:bg-[#f0f0f0] transition-colors duration-200" />
            <span>Hp</span>
            <a
              href="tel:01096129404"
              className="flex items-center gap-3 text-[14px] text-[#555] hover:text-[#f0f0f0] transition-colors duration-200 group"
            >
              010-9612-9404
            </a>
          </div>
        </div>

        <div className="border-t border-[#1e1e1e] pt-6 flex flex-col xl:flex-row justify-between items-start xl:items-center gap-2">
          <p className="text-[12px] text-[#333]">Kim Soomin · {title}</p>
          <p className="text-[12px] text-[#333]">© 2026. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
