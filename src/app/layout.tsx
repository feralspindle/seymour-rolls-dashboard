import './globals.css';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-neutral-950 text-neutral-100">
        <div className="mx-auto max-w-7xl p-6">
          <header className="mb-6 flex items-center justify-between">
            <h1 className="text-2xl font-semibold">playing w dice</h1>
            <nav className="text-sm opacity-80 space-x-4">
              <a href="/" className="hover:underline">Overview</a>
              <a href="/compare" className="hover:underline">Compare</a>
              <a href="/table" className="hover:underline">Table</a>
              <a href="/histograms" className="hover:underline">Histograms</a>
            </nav>
          </header>
          {children}
        </div>
      </body>
    </html>
  );
}
