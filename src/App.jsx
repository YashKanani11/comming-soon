export default function App() {
  return (
    <div className="relative flex items-center justify-center min-h-screen overflow-hidden animate-gradient text-white">
      {/* Noise overlay */}
      <div className="absolute inset-0 bg-noise pointer-events-none"></div>

      {/* Floating bubbles */}
      <div className="bubble w-72 h-72 top-10 left-10" data-variant="v1"></div>
      <div className="bubble w-80 h-80 bottom-20 right-20" data-variant="v2"></div>
      <div className="bubble w-64 h-64 top-1/3 left-1/2" data-variant="v3"></div>
      <div className="bubble w-56 h-56 bottom-1/4 left-1/4" data-variant="v4"></div>
      <div className="bubble w-96 h-96 top-1/2 right-1/3" data-variant="v5"></div>

      {/* Content */}

      <section className="max-w-4xl w-full px-6 md:px-12 py-24">
        <div className="backdrop-blur-sm bg-white/30 rounded-3xl p-8 md:p-12 shadow-2xl border border-white/10">
          <header className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">Coming Soon</h1>
              <p className="mt-1 text-slate-900">A beautiful billing experience is on its way. Quick, lightweight & offline-first.</p>
            </div>
            <div className="text-right">

              <strong className="text-lg">BrewNTell</strong>
            </div>
          </header>


          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            <div className="md:col-span-2">
              <p className="text-slate-200/90 mb-6">Get notified when we launch. Designed for cafés, restaurants and quick billing on thermal printers.</p>


              <form className="flex gap-3 max-w-lg">
                <label htmlFor="email" className="sr-only">Email</label>
                <input id="email" type="email" placeholder="Your email" className="flex-1 rounded-lg px-4 py-3 bg-white/10 placeholder:text-slate-300 outline-none focus:ring-2 focus:ring-white/20 border border-white/6" />
                <button type="submit" className="rounded-lg px-4 py-3 bg-gradient-to-r from-emerald-400 to-sky-400 text-[#042028] font-semibold shadow hover:scale-[1.01] transition">Notify Me</button>
              </form>


              <div className="mt-6 text-sm text-slate-300/80">
                <strong className="text-orange-950">Features:</strong>
                <ul className="list-inside list-disc ml-2 mt-2 marker:text-orange-950">
                  <li>Offline-first receipts & thermal printing</li>
                  <li>Fast POS-like UI</li>
                  <li>PDF invoices & email export</li>
                </ul>
              </div>
            </div>


            <div className="flex flex-col items-center text-center">
              <div className="w-36 h-36 rounded-2xl bg-gradient-to-tr from-white/6 to-white/3 border border-white/8 flex items-center justify-center mb-4">
                <img src="/BNT_logo.png" alt="" />
              </div>
              <p className="text-sm text-slate-300/80">Join early access for free beta and API access.</p>
            </div>
          </div>


          <footer className="mt-8 flex items-center justify-between text-sm text-orange-950">
            <div>© {new Date().getFullYear()} BrewNTell</div>
            <div className="flex items-center gap-4">
              <a className="hover:underline">Privacy</a>
              <a className="hover:underline">Terms</a>
            </div>
          </footer>
        </div>
      </section>
    </div>
  );
}
