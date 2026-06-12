'use client';

import { roleConfig } from '@/config/roleConfig';
import { useRole } from '@/hooks/useRole';
import React from 'react';

const workExperiences = [
  {
    title: 'Web Designer & Publisher',
    company: '(주)케이웹미디어',
    type: '정규직',
    period: '2023.01 – 2025.05',
    duration: '2년 5개월',
    bullets: [
      <>
        <strong>빌더형 홈페이지 시스템을 직접 기획·제작</strong>, 기존 대비 페이지 제작 속도 향상
      </>,
      <>
        프로그램팀 개발자와 협업하여 비개발자도 손쉽게 페이지를 생성할 수 있도록{' '}
        <strong>컴포넌트 구조 및 코드 체계 설계</strong>
      </>,
      <>
        기존 텍스트 중심 레이아웃에서 <strong>이미지 중심의 트렌디한 UI</strong>로 전면 리뉴얼,
        시각적 완성도 향상
      </>,
      <>
        Figma·Photoshop 활용 시안 제작·UI 설계와 HTML/CSS 퍼블리싱 병행,{' '}
        <strong>유지보수를 고려한 코드 구조화</strong>
      </>,
    ],
    tags: ['Figma', 'Photoshop', 'HTML / CSS', 'UI 디자인', '웹 퍼블리싱'],
  },
];

const educations = [
  {
    title: '반응형 웹디자인(UIUX) & 웹퍼블리셔',
    company: '그린컴퓨터아카데미',
    type: '국비교육',
    period: '2022. 07 – 2022. 11',
    duration: '4개월',
    bullets: [
      <>
        Figma로 와이어프레임·스토리보드 작성, <strong>사용자 시나리오 기반 UI 기획</strong> 수행
      </>,
      <>
        CSS3(Flexbox·Grid)·Media Query로 <strong>PC·태블릿·모바일 반응형 레이아웃</strong> 구현
      </>,
      <>
        웹 표준·웹 접근성 준수, <strong>시멘틱 마크업 및 크로스 브라우징</strong> 처리
      </>,
    ],
    tags: ['Figma', 'HTML / CSS', '반응형 웹', '웹 접근성', 'UIUX'],
  },
  {
    title: 'AI활용 풀스택 개발부터 배포까지',
    company: '넥스트아이티교육센터',
    type: '국비교육',
    period: '2025. 07 – 2026. 01',
    duration: '6개월',
    bullets: [
      <>
        Python 및 생성형 AI API(OpenAI 등)를 활용한{' '}
        <strong>데이터 자동화·지능형 서비스 기능 구현</strong>
      </>,
      <>
        Java/Spring Boot 기반 RESTful API 설계 및 React/Next.js UI 개발,{' '}
        <strong>AWS 클라우드 배포까지 End-to-End 완수</strong>
      </>,
      <>
        Git/GitHub 브랜치 전략·코드 리뷰·이슈 트래킹 도입, <strong>애자일 기반 팀 협업</strong> 경험
      </>,
    ],
    tags: ['Python', 'Spring Boot', 'React', 'Next.js', 'AWS', 'Git'],
  },
];

function TimelineItem({
  title,
  company,
  type,
  period,
  duration,
  bullets,
  tags,
  badge,
}: {
  title: string;
  company: string;
  type: string;
  period: string;
  duration: string;
  bullets: React.ReactNode[];
  tags: string[];
  badge?: string;
}) {
  return (
    <div className="flex gap-10 py-10 border-t border-[#1e1e1e] last:border-b last:border-[#1e1e1e]">
      <div className="flex flex-col items-center shrink-0 w-3 mt-1.5">
        <div className="w-2.5 h-2.5 rounded-full bg-[#333] border-[1.5px] border-[#555]" />
        <div className="w-px bg-[#1e1e1e] flex-1 mt-2 min-h-15" />
      </div>
      <div className="flex-1">
        <div className="flex justify-between items-start mb-2">
          <span className="text-[20px] font-medium text-[#e8e8e8]">{title}</span>
          <span className="text-[12px] text-[#444] bg-[#141414] border border-[#222] rounded-full px-3.5 py-1 whitespace-nowrap mt-1">
            {period}
            {duration && ` · ${duration}`}
          </span>
        </div>
        <div className="flex items-center gap-2 mb-5">
          <p className="text-[13px] text-[#555]">
            {company} · {type}
          </p>
        </div>
        <ul className="flex flex-col gap-2.5 mb-5 pl-4">
          {bullets.map((bullet, j) => (
            <li
              key={j}
              className="text-[14px] text-[#888] leading-[1.7] list-none relative before:content-['—'] before:absolute before:-left-4 before:text-[#333]"
            >
              {bullet}
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <span
              key={tag}
              className="text-[11px] text-[#555] bg-[#111] border border-[#222] rounded-full px-3 py-0.5"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function WorkExperience() {
  const role = useRole();
  const { desc } = roleConfig[role];
  return (
    <section className="bg-[#0a0a0a] min-h-screen flex items-center justify-center relative py-24">
      <div className="w-full px-5 py-8 xl:w-360 xl:mx-auto 2xl:px-0 xl:py-0 relative z-10 grid grid-cols-1 xl:grid-cols-[340px_1fr] gap-16 xl:gap-30 items-start">
        {/* Left */}
        <div className="xl:sticky xl:top-24">
          <p className="text-[12px] tracking-[0.12em] text-[#555] uppercase mb-4">Experience</p>
          <h2 className="text-[48px] xl:text-[56px] font-medium text-[#f0f0f0] leading-[1.15] mb-6">
            Work
            <br />
            Experience
          </h2>
          <p className="text-[15px] text-[#555] leading-[1.8] whitespace-pre-line">{desc}</p>
        </div>

        {/* Right */}
        <div className="flex flex-col">
          <p className="text-[11px] tracking-widest text-[#333] uppercase mb-2">Work</p>
          {workExperiences.map((exp, i) => (
            <TimelineItem key={i} {...exp} />
          ))}

          <p className="text-[11px] tracking-widest text-[#333] uppercase mt-10 mb-2">Education</p>
          {educations.map((edu, i) => (
            <TimelineItem key={i} {...edu} badge="국비교육" />
          ))}
        </div>
      </div>
    </section>
  );
}
