export default function CookiesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <header>header for cookies</header>
      <section>{children}</section>
      <footer>footer for cookies</footer>
    </>
  );
}
