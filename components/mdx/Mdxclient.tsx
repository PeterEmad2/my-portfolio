"use client";

import React, { useState, useEffect, useRef } from "react";
import { Check, Copy } from "lucide-react";

interface CopyButtonProps {
  text: string;
}

interface PreProps extends React.HTMLAttributes<HTMLPreElement> {
  children: React.ReactNode;
}

export const CopyButton: React.FC<CopyButtonProps> = ({ text }) => {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch {
      console.error("Failed to copy");
    }
  };

  return (
    <button
      onClick={handleCopy}
      className="absolute right-3 top-3 z-20 rounded-md border border-white/10 bg-black/40 p-1.5 transition hover:bg-black/60"
      aria-label="Copy code"
    >
      {isCopied ? (
        <Check className="h-4 w-4 text-green-400" />
      ) : (
        <Copy className="h-4 w-4 text-gray-300" />
      )}
    </button>
  );
};

export const Pre: React.FC<PreProps> = ({ children, ...props }) => {
  const preRef = useRef<HTMLPreElement>(null);
  const [content, setContent] = useState("");
  const [language, setLanguage] = useState("");

  useEffect(() => {
    if (!preRef.current) return;

    const codeElement = preRef.current.querySelector("code");

    if (codeElement) {
      setContent(codeElement.textContent || "");

      const langClass = codeElement.className
        .split(" ")
        .find((cls) => cls.startsWith("language-"));

      if (langClass) {
        setLanguage(langClass.replace("language-", ""));
      }
    }
  }, [children]);

  return (
    <div className="relative my-8 overflow-hidden rounded-xl border border-white/10 bg-[#0d1117]">
      {/* Language label */}
      {language && (
        <div className="absolute left-3 top-3 z-20 text-xs text-gray-400">
          {language}
        </div>
      )}

      <CopyButton text={content} />

      <pre
        ref={preRef}
        {...props}
        className="overflow-x-auto p-5 pt-8 font-mono text-sm leading-relaxed"
      >
        {children}
      </pre>
    </div>
  );
};
