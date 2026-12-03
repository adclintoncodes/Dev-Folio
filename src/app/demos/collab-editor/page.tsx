"use client";

import { useEffect, useState } from "react";

const STARTER = `Team notes — CollabDocs

Welcome to the real-time collaborative editor demo.

• Type below and watch the document update instantly
• Presence indicators show who else is “in the room”
• In production, Operational Transformation keeps edits conflict-free over WebSockets

Try editing the next line:

Today's focus:`;

type Peer = { id: string; name: string; color: string };

const PEERS: Peer[] = [
  { id: "a", name: "Maya", color: "#5ecf8f" },
  { id: "b", name: "Jordan", color: "#7dd3fc" },
  { id: "c", name: "Sam", color: "#fbbf24" },
];

export default function CollabEditorDemo() {
  const [clientId, setClientId] = useState("client-demo");
  const [name, setName] = useState("You");
  const [doc, setDoc] = useState(STARTER);
  const [activePeers, setActivePeers] = useState<Peer[]>(PEERS.slice(0, 2));
  const [savedFlash, setSavedFlash] = useState(false);

  useEffect(() => {
    setClientId(`client-${Math.random().toString(36).slice(2, 8)}`);
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      setActivePeers((prev) => {
        if (prev.length >= 3) return PEERS.slice(0, 2);
        return PEERS;
      });
    }, 4200);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    setSavedFlash(true);
    const t = setTimeout(() => setSavedFlash(false), 900);
    return () => clearTimeout(t);
  }, [doc]);

  return (
    <div
      className="min-h-[calc(100vh-49px)] text-[#e8f0ea]"
      style={{
        background:
          "radial-gradient(ellipse 80% 55% at 12% 0%, rgba(61,155,106,0.2), transparent 50%), radial-gradient(ellipse 60% 45% at 100% 100%, rgba(30,70,55,0.45), transparent 55%), linear-gradient(165deg,#0f1a14,#1a2e24 55%,#122018)",
      }}
    >
      <div className="mx-auto flex min-h-[calc(100vh-49px)] max-w-5xl flex-col gap-4 px-4 py-6 sm:px-6">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1
              className="text-4xl tracking-tight sm:text-5xl"
              style={{ fontFamily: "Georgia, 'Instrument Serif', serif" }}
            >
              CollabDocs
            </h1>
            <p className="mt-2 max-w-md text-sm text-[#8fa898]">
              Real-time collaborative writing with operational transformation.
            </p>
          </div>
          <label className="grid gap-1 text-xs text-[#8fa898]">
            Your name
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={40}
              className="min-w-[12rem] rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-sm text-[#e8f0ea] outline-none focus:outline focus:outline-2 focus:outline-[#3d9b6a]"
            />
          </label>
        </header>

        <div className="flex flex-wrap items-center gap-3 rounded-[10px] border border-white/10 bg-white/[0.06] px-4 py-3">
          <span className="text-xs uppercase tracking-wider text-[#8fa898]">
            In this doc
          </span>
          <div className="flex items-center -space-x-2">
            <span
              className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#1a2e24] text-xs font-bold text-[#0f1a14]"
              style={{ background: "#3d9b6a" }}
              title={name}
            >
              {(name || "Y").slice(0, 1).toUpperCase()}
            </span>
            {activePeers.map((p) => (
              <span
                key={p.id}
                className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#1a2e24] text-xs font-bold text-[#0f1a14]"
                style={{ background: p.color }}
                title={p.name}
              >
                {p.name.slice(0, 1)}
              </span>
            ))}
          </div>
          <span className="ml-auto text-xs text-[#8fa898]">
            {savedFlash ? "Synced just now" : "All changes saved"} · doc demo-doc
          </span>
        </div>

        <main className="flex-1">
          <div className="mx-auto max-w-[52rem] rounded-[10px] border border-white/10 bg-[#0f1a14]/70 p-1 shadow-2xl">
            <textarea
              value={doc}
              onChange={(e) => setDoc(e.target.value)}
              spellCheck
              className="min-h-[52vh] w-full resize-y rounded-lg bg-transparent px-5 py-6 text-[1.05rem] leading-8 text-[#e8f0ea] outline-none placeholder:text-[#8fa898]/70 sm:px-8 sm:py-8"
              aria-label="Collaborative document"
            />
          </div>
        </main>

        <footer className="flex flex-wrap justify-between gap-2 pb-4 text-xs text-[#8fa898]">
          <span>Client: {clientId}</span>
          <span>Open this page in two tabs to imagine live peers editing together.</span>
        </footer>
      </div>
    </div>
  );
}
