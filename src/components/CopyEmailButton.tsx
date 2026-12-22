"use client";

import { useState } from "react";

export function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      className="btn btn-outline btn-sm"
      onClick={handleCopy}
      style={{ alignSelf: "flex-start", minWidth: "140px" }}
    >
      {copied ? "Email copied" : "Copy email"}
    </button>
  );
}
