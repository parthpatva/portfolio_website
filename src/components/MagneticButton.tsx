"use client";

import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  strength?: number;
  href?: string;
  download?: boolean | string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  onClick?: () => void;
  "aria-label"?: string;
};

/** Plain button/link — magnetic tracking removed for snappier UX. */
export function MagneticButton({
  children,
  className = "",
  href,
  download,
  type = "button",
  disabled,
  onClick,
  "aria-label": ariaLabel,
}: Props) {
  if (href) {
    return (
      <a
        href={href}
        download={download}
        aria-label={ariaLabel}
        className={className}
        onClick={onClick}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      aria-label={ariaLabel}
      className={className}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
