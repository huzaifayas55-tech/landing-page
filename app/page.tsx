const features = [
  {
    title: "One list for everything",
    text: "Tasks, notes and files live together, so nobody asks where something went.",
  },
  {
    title: "Conversations stay attached",
    text: "Comment on the work itself. Decisions stay next to the thing they were about.",
  },
  {
    title: "Quiet by default",
    text: "You get one summary each morning instead of a stream of notifications.",
  },
  {
    title: "Ready in ten minutes",
    text: "Import from a spreadsheet, invite your team, and start working today.",
  },
  {
    title: "Deploys on every push",
    text: "Every change you save is built, tested and live within minutes.",
  },
];

const plans = [
  {
    name: "Starter",
    price: "$0",
    note: "For individuals and tiny teams",
    items: ["Up to 3 people", "5 projects", "1 GB of files"],
    cta: "Start free",
    featured: false,
  },
  {
    name: "Team",
    price: "$15",
    note: "per person, per month",
    items: ["Unlimited people", "Unlimited projects", "100 GB of files", "Daily summaries"],
    cta: "Try Team free for 14 days",
    featured: true,
  },
  {
    name: "Business",
    price: "$28",
    note: "per person, per month",
    items: ["Everything in Team", "Single sign-on", "Audit history", "Priority support"],
    cta: "Talk to us",
    featured: false,
  },
];

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>

      <header className="nav">
        <a href="#top" className="logo">Harbor Pro</a>
        <nav aria-label="Main">
          <a href="#features">Features</a>
          <a href="#pricing">Pricing</a>
          <a href="#contact">Contact</a>
        </nav>
        <a href="#contact" className="btn btn-small">Get started</a>
      </header>

      <main id="main">
        <section id="top" className="hero">
          <div className="hero-text">
            <h1>Your team’s work, now deployed automatically.</h1>
            <p className="lead">
              Harbor brings tasks, files and conversations together so small teams
              spend less time searching and more time finishing.
            </p>
            <div className="actions">
              <a href="#contact" className="btn">Start free</a>
              <a href="#features" className="btn btn-ghost">See how it works</a>
            </div>
            <p className="fine">v2 deployed via GitHub Actions. No credit card needed.</p>
          </div>

          <div className="board" aria-hidden="true">
            <div className="col col-a">
              <span className="col-title">To do</span>
              <div className="chip">Write launch notes</div>
              <div className="chip">Review pricing page</div>
            </div>
            <div className="col col-b">
              <span className="col-title">In progress</span>
              <div className="chip chip-hot">Send invoices</div>
              <div className="chip">Update onboarding</div>
              <div className="chip">Fix signup email</div>
            </div>
            <div className="col col-c">
              <span className="col-title">Done</span>
              <div className="chip chip-done">Book team offsite</div>
            </div>
          </div>
        </section>

        <section id="features" className="section">
          <h2>What you get</h2>
          <ul className="feature-list">
            {features.map((f) => (
              <li key={f.title}>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="pricing" className="section">
          <h2>Pricing that stays simple</h2>
          <div className="plans">
            {plans.map((p) => (
              <article key={p.name} className={p.featured ? "plan plan-featured" : "plan"}>
                <h3>{p.name}</h3>
                <p className="price">{p.price}</p>
                <p className="note">{p.note}</p>
                <ul>
                  {p.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
                <a href="#contact" className={p.featured ? "btn" : "btn btn-ghost"}>
                  {p.cta}
                </a>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="section contact">
          <div>
            <h2>Say hello</h2>
            <p className="lead">
              Questions, demo requests or feedback? Send a message and we’ll reply
              within one working day.
            </p>
          </div>
          <form action="mailto:hello@yourdomain.com" method="post" encType="text/plain">
            <label>
              Your name
              <input name="name" type="text" required autoComplete="name" />
            </label>
            <label>
              Email address
              <input name="email" type="email" required autoComplete="email" />
            </label>
            <label>
              Message
              <textarea name="message" rows={4} required />
            </label>
            <button type="submit" className="btn">Send message</button>
          </form>
        </section>
      </main>

      <footer className="footer">
        <span>© {new Date().getFullYear()} Harbor Pro. All rights reserved.</span>
        <a href="mailto:hello@yourdomain.com">hello@yourdomain.com</a>
      </footer>
    </>
  );
}