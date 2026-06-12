'use client';
import { useState } from 'react';

type WorkType = 'work' | 'study';

interface Project {
  title: string;
  image: string;
  category: string;
  description: string;
  skills: string[];
  links: { label: string; url: string }[];
  type: WorkType;
  detail?: {
    overview: string;
    role: string[];
    images: string[];
    period: string;
    team?: string;
  };
}

const PROJECTS: Project[] = [
  {
    title: '마음사랑심리치료센터',
    image: '/images/maumsarang.png',
    category: '심리치료센터',
    description:
      '차분하고 신뢰감 있는 톤의 디자인, 모든 디바이스에서 자연스럽게 동작하는 반응형 구현.',
    skills: ['Photoshop', 'Figma', 'HTML', 'CSS', 'JavaScript'],
    links: [{ label: '사이트 보기', url: 'https://010-3262-4211.ezbuilder.co.kr/index.html' }],
    type: 'work',
  },
  {
    title: '부흥인테리어',
    image: '/images/buhung.png',
    category: '인테리어',
    description:
      '시공 사례 중심 레이아웃, 다양한 화면 크기에서 콘텐츠가 깔끔하게 보이도록 반응형 설계.',
    skills: ['Photoshop', 'Figma', 'HTML', 'CSS', 'JavaScript'],
    links: [{ label: '사이트 보기', url: 'https://031-381-4393.ezbuilder.co.kr/index.html' }],
    type: 'work',
  },
  {
    title: '드림렌트카',
    image: '/images/dreamrent.png',
    category: '렌트카',
    description:
      '차량 정보 탐색이 용이한 구조 설계, 모바일에서도 예약 문의 흐름이 끊기지 않도록 반응형 구현.',
    skills: ['Photoshop', 'Figma', 'HTML', 'CSS', 'JavaScript'],
    links: [{ label: '사이트 보기', url: 'https://063-274-1007.ezbuilder.co.kr/index.html' }],
    type: 'work',
  },
  {
    title: '대전다잇슈',
    image: '/images/daitshu.png',
    category: '지역 커뮤니티 플랫폼',
    description:
      '대전 지역 생활정보를 공공데이터 기반으로 통합한 올인원 플랫폼. Python 크롤링·Spring Boot API 연동·React 프론트엔드 구현 담당.',
    skills: ['React', 'Spring Boot', 'Oracle', 'Python', 'REST API'],
    links: [
      { label: 'GitHub', url: 'https://github.com/Hash-621/finalProject-frontend' },
      { label: '사이트 보기', url: 'https://portfolio-ecru-xi-eo5pj98vpi.vercel.app/' },
    ],
    type: 'study',
    detail: {
      overview:
        '대전 지역 생활정보를 공공데이터 기반으로 통합한 올인원 플랫폼. 뉴스·맛집·의료·관광 정보와 지도·커뮤니티 기능을 결합.',
      role: [
        '관광코스 데이터 구조화 및 메인·상세 페이지 UI 바인딩',
        'Python 크롤러로 관광지 데이터 수집·정규화 후 DB 적재',
        'Spring Boot API 연동하여 관광지 데이터 프론트엔드 동적 바인딩',
        '백엔드 서버 경유로 네이버 뉴스 API 호출, CORS 및 키 보안 처리',
      ],
      images: ['/images/daitshu-1.png', '/images/daitshu-2.png', '/images/daitshu-3.png'],
      period: '2025.12 ~ 2026.01 (약 7주)',
      team: '4인 공동개발',
    },
  },
  {
    title: '삼익가구',
    image: '/images/samik.png',
    category: '가구',
    description:
      '삼익가구 홈페이지를 트렌드에 맞게 분석 후 메뉴 구조 개선, 주요 제품 중심 레이아웃 재구성, 반응형 구현.',
    skills: ['Photoshop', 'Figma', 'HTML', 'CSS', 'JavaScript'],
    links: [{ label: '사이트 보기', url: 'https://s00m1n1.github.io/portfolio/samick/index.html' }],
    type: 'study',
  },
  {
    title: '대전아쿠아리움',
    image: '/images/aquarium.png',
    category: '아쿠아리움',
    description:
      '대전아쿠아리움 홈페이지 리뉴얼, 행사 리스트 슬라이드 정리 및 바다 이미지 활용으로 몰입감 있는 분위기 구현.',
    skills: ['Photoshop', 'Figma', 'HTML', 'CSS', 'JavaScript'],
    links: [
      { label: '사이트 보기', url: 'https://s00m1n1.github.io/portfolio/aquarium/index.html' },
    ],
    type: 'study',
  },
  {
    title: '중흥건설',
    image: '/images/jungheung.png',
    category: '건설',
    description:
      '중흥그룹 홈페이지 리뉴얼, 웅장한 슬라이드 메인 이미지로 기업 신뢰감 강화 및 사업소개·새소식 콘텐츠 구조 재편.',
    skills: ['Photoshop', 'Figma', 'HTML', 'CSS', 'JavaScript'],
    links: [
      { label: '사이트 보기', url: 'https://s00m1n1.github.io/portfolio/jungheung/index.html' },
    ],
    type: 'study',
  },
  {
    title: '김해 문화관광 포털',
    image: '/images/gimhae.png',
    category: '관광포털',
    description:
      '기존 포털 UI를 재현하되, REST API 연동·동적 데이터 바인딩·페이지네이션을 JS로 직접 구현.',
    skills: ['HTML', 'CSS', 'JavaScript', 'REST API'],
    links: [{ label: '사이트 보기', url: 'https://s00m1n1.github.io/project2025/index.html' }],
    type: 'study',
  },
];

const TABS: { label: string; value: 'all' | WorkType }[] = [
  { label: '전체', value: 'all' },
  { label: '실무', value: 'work' },
  { label: '학원', value: 'study' },
];

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const [imgIndex, setImgIndex] = useState(0);
  const images = project.detail?.images ?? [project.image];

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 md:p-8"
      onClick={onClose}
    >
      <div
        className="bg-[#0e0e0e] border border-white/10 rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-video bg-black rounded-t-2xl overflow-hidden">
          <img src={images[imgIndex]} alt={project.title} className="w-full h-full object-cover" />
          {images.length > 1 && (
            <>
              <button
                onClick={() => setImgIndex((i) => Math.max(0, i - 1))}
                className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/60 text-white w-8 h-8 rounded-full flex items-center justify-center hover:bg-black/80"
              >
                ‹
              </button>
              <button
                onClick={() => setImgIndex((i) => Math.min(images.length - 1, i + 1))}
                className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/60 text-white w-8 h-8 rounded-full flex items-center justify-center hover:bg-black/80"
              >
                ›
              </button>
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                {images.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setImgIndex(i)}
                    className={`w-1.5 h-1.5 rounded-full transition-all ${i === imgIndex ? 'bg-white' : 'bg-white/30'}`}
                  />
                ))}
              </div>
            </>
          )}

          <button
            onClick={onClose}
            className="absolute top-3 right-3 bg-black/60 text-white w-8 h-8 rounded-full flex items-center justify-center hover:bg-black/80 text-lg"
          >
            ×
          </button>
        </div>

        <div className="p-6 md:p-8 space-y-6">
          <div>
            <p className="text-xs text-white/40 uppercase tracking-wider mb-1">
              {project.category}
            </p>
            <h3 className="text-2xl font-bold text-white">{project.title}</h3>
            {project.detail?.period && (
              <p className="text-sm text-white/40 mt-1">
                {project.detail.period}
                {project.detail.team && ` · ${project.detail.team}`}
              </p>
            )}
          </div>

          {project.detail?.overview && (
            <div>
              <p className="text-xs text-white/40 uppercase tracking-wider mb-2">Overview</p>
              <p className="text-sm text-white/70 leading-relaxed">{project.detail.overview}</p>
            </div>
          )}

          {project.detail?.role && (
            <div>
              <p className="text-xs text-white/40 uppercase tracking-wider mb-2">담당 파트</p>
              <ul className="space-y-1.5">
                {project.detail.role.map((r, i) => (
                  <li key={i} className="text-sm text-white/70 flex gap-2">
                    <span className="text-white/30 mt-0.5">—</span>
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div>
            <p className="text-xs text-white/40 uppercase tracking-wider mb-2">Tech Stack</p>
            <div className="flex flex-wrap gap-2">
              {project.skills.map((s) => (
                <span
                  key={s}
                  className="text-xs px-3 py-1 border border-white/20 rounded-full text-white/60"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
          <div className="flex gap-3">
            {project.links.map((l) => (
              <a
                key={l.url}
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-white font-medium border border-white/20 rounded-full px-5 py-2 hover:bg-white hover:text-black transition-all                                                                              "
              >
                {l.label} →
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [active, setActive] = useState<'all' | WorkType>('all');
  const [selected, setSelected] = useState<Project | null>(null);

  const filtered = PROJECTS.filter((p) => active === 'all' || p.type === active);

  return (
    <section className=" min-h-screen flex items-center justify-center overflow-hidden py-24 relative">
      <div className="w-full px-5 xl:w-360 xl:mx-auto 2xl:px-0 relative z-10">
        <div className="mb-12">
          <p className="text-sm uppercase tracking-widest mb-2">selected projects</p>
          <h2 className="text-6xl md:text-9xl font-black uppercase">Projects</h2>
        </div>

        <div className="flex gap-2 mb-8">
          {TABS.map((tab) => (
            <button
              key={tab.value}
              onClick={() => setActive(tab.value)}
              className={`px-4 py-1.5 rounded-full text-sm border transition-all duration-200 ${
                active === tab.value
                  ? ' text-white border-black font-medium'
                  : 'bg-transparent text-gray-400 border-gray-200 hover:border-gray-400 hover:text-gray-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-px bg-white/10 border border-white/10 rounded-xl overflow-hidden">
          {filtered.map((project, i) => (
            <div
              key={i}
              onClick={() => setSelected(project)}
              className="relative bg-[#0a0a0a] overflow-hidden group aspect-4/3 cursor-pointer"
            >
              <div className="w-full h-full bg-[#111] flex items-center justify-center transition-transform duration-500 group-hover:scale-105">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="absolute inset-0 bg-black/88 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span
                  className={`text-xs px-2 py-0.5 rounded-full border w-fit mb-3 ${
                    project.type === 'work'
                      ? 'text-white/60 border-white/15 bg-white/10'
                      : 'text-white/40 border-white/10 bg-white/5'
                  }`}
                >
                  {project.type === 'work' ? '실무' : '학원'}
                </span>
                <p className="text-xs text-white/40 uppercase tracking-wider mb-1">
                  {project.category}
                </p>
                <p className="text-lg font-bold text-white mb-2">{project.title}</p>
                <p className="text-xs text-white/60 leading-relaxed mb-3">{project.description}</p>
                <div className="flex flex-wrap gap-1 mb-4">
                  {project.skills.map((s) => (
                    <span
                      key={s}
                      className="text-xs px-2 py-0.5 border border-white/20 rounded-full text-white/60"
                    >
                      {s}
                    </span>
                  ))}
                </div>
                <div className="flex gap-3">
                  {project.links.map((l) => (
                    <a
                      key={l.url}
                      href={l.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-white font-medium border border-white/20 rounded-full px-5 py-2 hover:bg-white hover:text-black transition-all"
                    >
                      {l.label} →
                    </a>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
