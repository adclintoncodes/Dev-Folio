const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export default function CrimsonMartDemo() {
  return (
    <div className="h-[calc(100vh-2.5rem-1px)] bg-[#FFF1F3]">
      <iframe
        title="Crimson Mart catalogue"
        src={`${basePath}/static-demos/crimson-mart/index.html`}
        className="block h-full w-full border-0 bg-[#FFF1F3]"
      />
    </div>
  );
}
