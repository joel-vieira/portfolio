export default function Footer() {
  return (
    <footer className="border-t border-zinc-800/50 light:border-zinc-200/50 py-8 px-6">
      <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="font-mono text-sm text-zinc-500">
          &copy; {new Date().getFullYear()} Joel Vieira
        </span>
      </div>
    </footer>
  )
}
