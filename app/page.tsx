export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Nav */}
      <nav className="border-b border-[#21262d] px-6 py-4 flex items-center justify-between max-w-5xl mx-auto">
        <span className="text-[#58a6ff] font-bold text-lg">FlagAudit</span>
        <a href={checkoutUrl} className="bg-[#58a6ff] text-[#0d1117] text-sm font-semibold px-4 py-2 rounded-md hover:bg-[#79b8ff] transition-colors">Get Started</a>
      </nav>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-6 py-24 text-center">
        <div className="inline-block bg-[#161b22] border border-[#21262d] text-[#58a6ff] text-xs font-medium px-3 py-1 rounded-full mb-6">
          Developer Tools
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6">
          Audit Unused Feature Flags<br />
          <span className="text-[#58a6ff]">Across Your Codebase</span>
        </h1>
        <p className="text-[#8b949e] text-lg md:text-xl max-w-2xl mx-auto mb-10">
          Scan your repos for stale flags, quantify technical debt, and get a prioritized removal plan — before dead code slows your team down.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href={checkoutUrl} className="bg-[#58a6ff] text-[#0d1117] font-bold px-8 py-3 rounded-md hover:bg-[#79b8ff] transition-colors text-base">Start Auditing — $11/mo</a>
          <a href="#faq" className="border border-[#30363d] text-[#c9d1d9] font-semibold px-8 py-3 rounded-md hover:border-[#58a6ff] hover:text-[#58a6ff] transition-colors text-base">Learn More</a>
        </div>

        {/* Feature highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20 text-left">
          {[
            { title: 'Static Analysis', desc: 'Deep scans across JS, TS, Python, Go, and Ruby codebases to surface every flag reference.' },
            { title: 'Debt Scoring', desc: 'Calculates complexity cost per flag so you know exactly which ones hurt your velocity most.' },
            { title: 'Removal Roadmap', desc: 'Prioritized, actionable cleanup tickets ready to drop into your sprint backlog.' },
          ].map((f) => (
            <div key={f.title} className="bg-[#161b22] border border-[#21262d] rounded-lg p-6">
              <h3 className="text-white font-semibold mb-2">{f.title}</h3>
              <p className="text-[#8b949e] text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-5xl mx-auto px-6 py-16 text-center">
        <h2 className="text-3xl font-bold text-white mb-4">Simple Pricing</h2>
        <p className="text-[#8b949e] mb-12">One plan. Everything included. Cancel anytime.</p>
        <div className="max-w-sm mx-auto bg-[#161b22] border-2 border-[#58a6ff] rounded-xl p-8">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro</div>
          <div className="text-5xl font-extrabold text-white mb-1">$11<span className="text-xl font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-[#8b949e] text-sm mb-8">Per workspace, unlimited repos</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Unlimited repository scans',
              'Multi-language support',
              'Technical debt scoring',
              'Prioritized removal roadmap',
              'GitHub & GitLab integration',
              'CSV & JSON export',
              'Email support',
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold">✓</span>{item}
              </li>
            ))}
          </ul>
          <a href={checkoutUrl} className="block w-full bg-[#58a6ff] text-[#0d1117] font-bold py-3 rounded-md hover:bg-[#79b8ff] transition-colors text-center">Get Started Now</a>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-3xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-white text-center mb-12">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {[
            {
              q: 'Which languages and flag systems are supported?',
              a: 'FlagAudit supports JavaScript, TypeScript, Python, Go, and Ruby. It detects flags from LaunchDarkly, Unleash, Flagsmith, Split.io, and custom boolean flag patterns out of the box.',
            },
            {
              q: 'How does the technical debt score work?',
              a: 'Each flag is scored based on age, number of code references, cyclomatic complexity of surrounding code, and how many engineers have touched it. Higher scores mean higher removal priority.',
            },
            {
              q: 'Is my source code stored on your servers?',
              a: 'No. Analysis runs ephemerally — your code is scanned in memory and never persisted. Only the resulting flag metadata and metrics are stored in your account.',
            },
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#21262d] rounded-lg p-6">
              <h3 className="text-white font-semibold mb-2">{item.q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#21262d] py-8 text-center text-[#8b949e] text-sm">
        <p>© {new Date().getFullYear()} FlagAudit. Built for engineering teams who ship fast.</p>
      </footer>
    </main>
  )
}
