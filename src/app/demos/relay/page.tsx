const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export default function RelayDemo() {
  // Back bar is py-2.5 (1.25rem) + text-sm line (1.25rem) + 1px border.
  // Match the layout's 100vh so the paper background does not show underneath.
  return (
    <div className="h-[calc(100vh-2.5rem-1px)] bg-white">
      <iframe
        title="Relay landing"
        src={`${basePath}/static-demos/relay/index.html`}
        className="block h-full w-full border-0 bg-white"
      />
    </div>
  );
}
