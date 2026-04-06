export default function HomePage() {
  return (
    <main>
      <section className="shell">
        <span className="eyebrow">Workspace Platform</span>
        <h1 style={{ marginTop: 20, fontSize: 48, lineHeight: 1.05 }}>Next.js starter ready for your product surface.</h1>
        <p className="muted" style={{ marginTop: 16, fontSize: 18, lineHeight: 1.6 }}>
          This template ships with App Router, TypeScript, a devcontainer config, and a lightweight landing page you can replace.
        </p>

        <div className="grid">
          <article className="card">
            <h2>App Router</h2>
            <p className="muted">Start in `app/page.tsx` and add product routes without extra setup.</p>
          </article>
          <article className="card">
            <h2>Devcontainer</h2>
            <p className="muted">Open it in Codespaces or VS Code Dev Containers and run `npm run dev`.</p>
          </article>
          <article className="card">
            <h2>TypeScript</h2>
            <p className="muted">Strict typings are enabled from day one for safer UI iteration.</p>
          </article>
        </div>
      </section>
    </main>
  )
}
