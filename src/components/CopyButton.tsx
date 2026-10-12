import { useState } from "react";

export default function CopyButton({ text, title }: { text: string; title: string }) {
  const [copied, setCopied] = useState<boolean>(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };
  return (
    <button
      onClick={handleCopy}
      className={`w-full py-4 rounded-xl font-bold text-white transition-all shadow-md flex items-center justify-center gap-2 ${copied
        ? 'bg-emerald-600 shadow-emerald-600/20'
        : 'bg-emerald-500 hover:bg-emerald-600 shadow-emerald-500/20 active:scale-[0.99]'
        }`}
    >
      {copied ? '✅ クリップボードにコピーしました！' : title}
    </button>
  );
}
