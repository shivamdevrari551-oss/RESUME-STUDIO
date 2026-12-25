import Link from "next/link";

export default function NotFound() {
  return (
    <main className="brushed-steel flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <div className="glass-steel max-w-md rounded-2xl p-8">
        <h1 className="heading-silver-ice font-heading text-2xl font-bold">
          404 — Studio Sector Not Found
        </h1>
        <p className="mt-2 text-sm text-[#D7E2EA]/80">
          The page you&apos;re looking for doesn&apos;t exist in RESUME STUDIO.
        </p>
        <Link
          href="/"
          className="btn-steel-primary mt-6 inline-flex items-center justify-center rounded-xl px-5 py-2.5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BBCCD7] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0C0C0C]"
        >
          Return to Studio
        </Link>
      </div>
    </main>
  );
}
