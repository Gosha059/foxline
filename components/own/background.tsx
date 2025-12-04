export function BgSoftAI() {
  return (
    <>
      {/* Soft diagonal gradient */}
      <div
        className="pointer-events-none absolute inset-0 opacity-90"
        style={{
          background:
            "linear-gradient(135deg, rgba(126,48,225,0.08) 0%, rgba(243,248,255,0.2) 40%, rgba(226,110,229,0.06) 80%)",
        }}
      />

      {/* Noise texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-10 mix-blend-soft-light"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(73,16,139,0.4) 1px, transparent 0)",
          backgroundSize: "12px 12px",
        }}
      />

      {/* Orbs */}
      <div
        className="pointer-events-none absolute -right-10 -top-10 h-72 w-72 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(226,110,229,0.25) 0%, rgba(243,248,255,0) 70%)",
        }}
      />

      <div
        className="pointer-events-none absolute -bottom-20 -left-24 h-96 w-96 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(126,48,225,0.22) 0%, rgba(243,248,255,0) 70%)",
        }}
      />
    </>
  );
}
