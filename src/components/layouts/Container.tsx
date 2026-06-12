export default function Container({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <body className="relative w-full min-w-[320px] xl:min-w-360">{children}</body>;
}
