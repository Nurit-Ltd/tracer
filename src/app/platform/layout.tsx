export default function PlatformLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <header>header for platform</header>
      <section>{children}</section>
      <footer>footer for platform</footer>
    </>
  );
}
