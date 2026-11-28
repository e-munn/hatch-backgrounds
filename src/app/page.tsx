import { hatchItems } from "./items";

export default async function Page() {
  const items = await hatchItems();
  return (
    <main>
      <header><h1>Hatch Backgrounds</h1><p>25 background patterns. Pure CSS. Ready for any website.</p>
        <p>Choose a pattern, copy its CSS, then apply its class to your element.</p></header>
      <div className="pattern-grid">
        {items.filter(item => !item.deps.length).map(item => (
          <section key={item.name}>
            <h2>{item.name}</h2>
            {item.preview}
            <details><summary>Get CSS</summary>
              <p>Apply <code>class="{item.name}"</code> to an element with content or a height.</p>
              <pre tabIndex={0}><code>{item.source}</code></pre>
            </details>
          </section>
        ))}
      </div>
      <h2 style={{ marginTop: 48 }}>A few basics, with texture</h2>
      <p>Button, Badge, and Card examples built on shadcn.</p>
      <div className="pattern-grid">
        {items.filter(item => item.deps.length).map(item => (
          <section key={item.name}><h2>{item.name}</h2>{item.preview}
            <details><summary>Get component code</summary><p>{item.usage}</p>
              <p>Dependencies: {item.deps.join(", ")}. Requires Tailwind and the demo theme.</p>
              <pre tabIndex={0}><code>{item.source}</code></pre>
            </details>
          </section>
        ))}
      </div>
    </main>
  );
}
