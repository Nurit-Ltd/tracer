export default function TechnologyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <header>header for technology</header>
      <section>{children}</section>
      <footer>footer for technology</footer>
    </>
  );
}
