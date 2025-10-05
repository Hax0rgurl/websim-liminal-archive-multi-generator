import { h, render } from "preact";
import { useEffect, useRef, useState } from "preact/hooks";
import htm from "htm";
import { generateArtifact } from "./generator.js";
/* ...existing code... */

const html = htm.bind(h);

function App() {
  const [artifact, setArtifact] = useState(generateArtifact(null));
  const lastTypeRef = useRef(artifact.type);
  const audioRef = useRef(null);

  useEffect(() => {
    audioRef.current = new Audio("./glitch-soft.mp3");
    audioRef.current.volume = 0.35;
  }, []);

  function handleGenerate() {
    const next = generateArtifact(lastTypeRef.current);
    lastTypeRef.current = next.type;
    setArtifact(next);
    audioRef.current && audioRef.current.currentTime !== undefined && audioRef.current.play().catch(() => {});
  }

  return html`
    <div>
      <div class="header">
        <div class="title">Liminal Archive</div>
        <button class="btn" onClick=${handleGenerate}>Generate Artifact</button>
      </div>

      <article class="artifact scanlines fade-in" aria-label="Recovered artifact">
        ${artifact.meta ? html`<div class="meta">${artifact.meta}</div>` : null}
        ${artifact.title ? html`<h2 class="block">${artifact.title}</h2>` : null}
        <div class=${artifact.monospace ? "mono" : ""}>${artifact.body}</div>
      </article>
    </div>
  `;
}

render(html`<${App} />`, document.getElementById("app"));
/* ...existing code... */

