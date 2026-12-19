import * as React from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

interface CopyButtonProps {
  value: string;
  label?: string;
  copiedLabel?: string;
  className?: string;
  size?: "sm" | "md";
}

export function CopyButton({
  value,
  label = "Copy",
  copiedLabel = "Copied",
  className,
  size = "sm",
}: CopyButtonProps) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement("textarea");
      textarea.value = value;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={cn(
        "inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 rounded-md border border-[#D8DCE3] bg-white font-medium text-[#111315] transition-colors duration-150 hover:bg-[#F6F7F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] dark:border-[#2C323F] dark:bg-[#15181E] dark:text-[#F4F5F7] dark:hover:bg-[#1D222B] cursor-pointer",
        size === "sm" ? "h-8 px-2.5 text-xs" : "h-9 px-3.5 text-xs",
        className
      )}
    >
      {copied ? (
        <Check className="h-3.5 w-3.5 text-[#16A34A]" aria-hidden="true" />
      ) : (
        <Copy className="h-3.5 w-3.5 text-[#5C626D] dark:text-[#9AA1AD]" aria-hidden="true" />
      )}
      <span>{copied ? copiedLabel : label}</span>
    </button>
  );
}
