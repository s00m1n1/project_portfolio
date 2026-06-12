'use client';

import { roleConfig } from '@/config/roleConfig';
import { useRole } from '@/hooks/useRole';
import { useEffect, useRef, useState } from 'react';

function SkillBar({ name, level, delay = 0 }: { name: string; level: number; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setWidth(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="mb-6">
      <div className="flex justify-between mb-2 text-sm font-medium">
        <span>{name}</span>
        <span className="text-neutral-400">{level}%</span>
      </div>
      <div className="h-1.5 bg-neutral-100 rounded-full overflow-hidden">
        <div
          className="h-full bg-black rounded-full"
          style={{
            width: width ? `${level}%` : '0%',
            transition: `width 1.2s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`,
          }}
        />
      </div>
    </div>
  );
}

export default function Profile() {
  const role = useRole();
  const { coreSkills, plusSkills } = roleConfig[role];
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="w-full px-5 py-8 xl:w-360 xl:mx-auto 2xl:px-0 xl:py-0 relative z-10">
        <div className="mb-12 md:mb-20">
          <p className="text-sm uppercase  tracking-widest mb-2">profile</p>
          <h2 className="text-6xl md:text-9xl font-black uppercase">
            Kim <br />
            Soomin
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
          <div className="flex flex-col justify-between space-y-8">
            <div>
              <h3 className="font-bold text-3xl md:text-5xl leading-tight mb-6">
                Life is more about
                <br />
                direction than speed
              </h3>
              <p className="text-base md:text-lg text-neutral-600 leading-relaxed word-break: break-all">
                사람은 인생의 속도가 각자 다르며 꼭 빠르다고해서 좋은 것만은 아니라고 생각합니다.
                사람마다 본인에게 알맞은 방향이 있으며 그 곳을 향해 꾸준히 개척해 나가는 것이
                중요합니다. 인생에 있어 가장 중요한 요소는 방향을 잘 선택하는 것이라 생각합니다.
                꿈과 목표를 위해 자신이 선택한 방향으로 나아가 꾸준히 또 성실히 노력한다면 인생의
                목표에 도달해 있을 것이라 생각합니다.
              </p>
            </div>

            <div className="border-t border-neutral-200 pt-6 space-y-2">
              <div className="flex items-center gap-2">
                <h4 className="text-lg font-bold text-black">김수민</h4>
                <span className="text-xs text-neutral-400 tracking-wider">1996.12.16</span>
              </div>
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-neutral-500">
                <a href="mailto:sumink96@naver.com" className="hover:underline">
                  sumink96@naver.com
                </a>
                <a href="tel:010-9612-9404" className="hover:underline">
                  010-9612-9404
                </a>
              </div>
            </div>
          </div>

          <div className="space-y-10">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-neutral-400 mb-6">
                core skills
              </h4>
              <div>
                {coreSkills.map((skill, i) => (
                  <SkillBar key={skill.name} {...skill} delay={i * 120} />
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-neutral-400 mb-4">
                plus skills
              </h4>
              <div className="flex flex-wrap gap-2">
                {plusSkills.map((s) => (
                  <span
                    key={s}
                    className="px-3 py-1.5 bg-neutral-50 text-neutral-700 text-sm font-medium rounded border border-neutral-200"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
