import Link from "next/link";

export default function NotFound() {
  return (
    <main className="px-page flex min-h-svh flex-col items-start justify-center gap-8">
      <h1 className="section-title">This page doesn’t exist</h1>
      <Link href="/" className="btn btn-light">
        Go to the homepage
      </Link>
    </main>
  );
}
