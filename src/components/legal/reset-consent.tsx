"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export function ResetConsent() {
  const [done, setDone] = useState(false);
  return (
    <div className="mt-6 flex flex-wrap items-center gap-4">
      <Button
        variant="secondary"
        onClick={() => {
          try {
            localStorage.removeItem("po-cookie-consent");
          } catch {}
          setDone(true);
          setTimeout(() => location.reload(), 600);
        }}
      >
        Change my cookie choice
      </Button>
      {done && (
        <p role="status" className="text-[15px] text-muted">
          Choice cleared. Reloading…
        </p>
      )}
    </div>
  );
}
