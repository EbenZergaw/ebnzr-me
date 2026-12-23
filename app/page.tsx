export default function Home() {
  return (
    <main className="min-h-[70vh] flex flex-col items-center justify-center text-center px-2">
      <h1 className="text-4xl lg:text-5xl font-semibold mb-6">
        Ebenezer Zergabachew
      </h1>
      <p className="text-base lg:text-lg mb-8 max-w-xl leading-relaxed">
        This site is being rebuilt. New writing coming soon.
      </p>
      <a
        href="https://x.com/EbenZergaw"
        target="_blank"
        rel="noopener noreferrer"
        className="text-base lg:text-lg underline underline-offset-4 hover:dark:text-white"
      >
        X
      </a>
    </main>
  );
}
