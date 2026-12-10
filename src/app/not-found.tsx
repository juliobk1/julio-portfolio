import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-page py-32">
      <p className="t-label">404</p>
      <h1 className="t-display mt-4">This page doesn’t exist.</h1>
      <Link href="/" className="t-ui link-underline mt-8 inline-block">
        Back to home
      </Link>
    </section>
  );
}
