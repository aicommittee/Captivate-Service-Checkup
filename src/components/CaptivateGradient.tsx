"use client";

export function CaptivateGradient({ size = 48, className = "" }: { size?: number; className?: string }) {
  return (
    <div
      className={`rounded-full captivate-gradient flex-shrink-0 ${className}`}
      style={{ width: size, height: size }}
    />
  );
}

export function CaptivateLogo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const dims = { sm: 32, md: 44, lg: 72 };
  const textSize = { sm: "text-lg", md: "text-2xl", lg: "text-4xl" };
  const d = dims[size];

  return (
    <div className="flex items-center gap-3">
      <CaptivateGradient size={d} />
      <div className="flex flex-col">
        <span className={`${textSize[size]} font-semibold tracking-tight text-slate-900`}>
          Captivate
        </span>
        {size !== "sm" && (
          <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-slate-400">
            Elevated Home Technology
          </span>
        )}
      </div>
    </div>
  );
}
