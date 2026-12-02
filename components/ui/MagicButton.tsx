import React from "react";

interface MagicButtonProps {
  title: string;
  icon: React.ReactNode;
  position: "left" | "right";
  handleClick?: () => void;
  otherClasses?: string;
  href?: string;
  download?: boolean;
  target?: string;
  rel?: string;
}

const BUTTON_CLASS =
  "relative inline-flex h-12 overflow-hidden rounded-lg p-px focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:ring-offset-slate-50 md:w-60 md:mt-10";

export const MagicButton = ({
  title,
  icon,
  position,
  handleClick,
  otherClasses,
  href,
  download,
  target,
  rel,
}: MagicButtonProps) => {
  const inner = (
    <>
      <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)]" />
      <span
        className={`inline-flex h-full w-full cursor-pointer items-center justify-center rounded-lg bg-slate-950 px-3 py-1 text-sm font-medium text-white backdrop-blur-3xl gap-2 ${otherClasses ?? ""}`}
      >
        {position === "left" && icon}
        {title}
        {position === "right" && icon}
      </span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        download={download}
        target={target}
        rel={rel ?? (target === "_blank" ? "noopener noreferrer" : undefined)}
        className={BUTTON_CLASS}
      >
        {inner}
      </a>
    );
  }

  return (
    <button type="button" onClick={handleClick} className={BUTTON_CLASS}>
      {inner}
    </button>
  );
};
