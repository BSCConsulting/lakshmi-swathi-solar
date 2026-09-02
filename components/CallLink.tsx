"use client";

import { useState, type ComponentProps } from "react";
import { BRAND } from "@/lib/constants";
import { initiatePhoneCall, isMobilePhoneDevice, phoneTelUri } from "@/lib/phone";

type CallLinkProps = ComponentProps<"a">;

export function CallLink({ onClick, children, ...props }: CallLinkProps) {
  const [copied, setCopied] = useState(false);

  return (
    <a
      href={phoneTelUri()}
      onClick={async (e) => {
        onClick?.(e);
        if (e.defaultPrevented) return;
        if (!isMobilePhoneDevice()) {
          e.preventDefault();
          const result = await initiatePhoneCall();
          if (result === "copied") {
            setCopied(true);
            window.setTimeout(() => setCopied(false), 2500);
          }
        }
      }}
      {...props}
    >
      {copied ? `Copied ${BRAND.phoneDisplay}` : children}
    </a>
  );
}
