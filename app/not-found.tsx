import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-[70vh] flex flex-col items-center justify-center text-center px-2">
      <h1 className="text-4xl lg:text-5xl font-semibold mb-6">Not found</h1>
      <p className="text-base lg:text-lg mb-8">This page is no longer here.</p>
      <Link
        href="/"
        className="text-base lg:text-lg underline underline-offset-4 hover:dark:text-white"
      >
        Home
      </Link>
    </main>
  );
}
