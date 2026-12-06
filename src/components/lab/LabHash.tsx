"use client";

import { useEffect, useState } from "react";

async function sha256Hex(text: string) {
  const data = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return [...new Uint8Array(digest)]
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export function LabHash({ seed = "" }: { seed?: string }) {
  const [input, setInput] = useState(seed);
  const [hash, setHash] = useState("");

  useEffect(() => {
    if (seed) setInput(seed);
  }, [seed]);

  useEffect(() => {
    let cancelled = false;
    void sha256Hex(input || " ").then((hex) => {
      if (!cancelled) setHash(input ? hex : "");
    });
    return () => {
      cancelled = true;
    };
  }, [input]);

  return (
    <div className="lab-panel">
      <div className="lab-panel__bar">
        <span className="lab-panel__title">sha-256</span>
        <span className="lab-panel__meta">Web Crypto</span>
      </div>
      <label className="lab-hash__label">
        <span className="sr-only">Text to hash</span>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="lab-hash__input"
          rows={3}
          placeholder="type anything — audit trails love digests"
          spellCheck={false}
        />
      </label>
      <pre className="lab-hash__out" aria-live="polite">
        {hash || "—"}
      </pre>
      <p className="lab-hash__note">
        Same input → same digest. Tiny change → totally different hex. Useful for
        integrity checks without storing the original.
      </p>
    </div>
  );
}
