import type { Metadata } from 'next';
import { Sunflower } from 'next/font/google';
import './globals.css';
import Container from '@/components/layouts/Container';

const sunflower = Sunflower({
  weight: '300',
  variable: '--font-sunflower',
});

export const metadata: Metadata = {
  title: '인사이드 아웃 | 개발자 김수민',
  description: '복잡한 문제를 단순하고 아름다운 코드로 해결하는 것을 즐깁니다.',
  openGraph: {
    images: '/thumbnail.png',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={`${sunflower.variable} antialiased`}>
      <Container>{children}</Container>
    </html>
  );
}
