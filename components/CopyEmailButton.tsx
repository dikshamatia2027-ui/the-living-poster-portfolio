"use client";
import { useEffect, useRef, useState } from "react";

export function CopyEmailButton({
  email,
  className = "btn paper",
  label = "Copy email",
}: {
  email: string;
  className?: string;
  label?: string;
}) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    };
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const box = document.createElement("textarea");
      box.value = email;
      box.setAttribute("readonly", "");
      box.style.position = "fixed";
      box.style.opacity = "0";
      document.body.appendChild(box);
      box.select();
      document.execCommand("copy");
      box.remove();
    }
    setCopied(true);
    if (timer.current !== null) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <button
      type="button"
      onClick={copy}
      className={className}
      aria-live="polite"
      data-copied={copied || undefined}
      style={{ border: 0, background: "none", cursor: "pointer" }}
    >
      {copied ? "Copied!" : label}
    </button>
  );
}
