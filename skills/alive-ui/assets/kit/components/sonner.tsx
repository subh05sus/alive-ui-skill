"use client";

import { CircleCheckIcon, InfoIcon, Loader2Icon, OctagonXIcon, TriangleAlertIcon } from "lucide-react";
import { useTheme } from "next-themes";
import { Toaster as Sonner, type ToasterProps } from "sonner";
import { useIsPhone } from "@/hooks/use-media-query";

/**
 * Toasts as Apple's compact pills on a solid elevated surface: one icon, one short line, an optional action. Top
 * centre on phones (the tab bar owns the bottom), bottom centre on desktop. Async results only; validation stays
 * inline.
 */
function Toaster(props: ToasterProps) {
  const { resolvedTheme } = useTheme();
  const phone = useIsPhone();

  return (
    <Sonner
      theme={resolvedTheme === "dark" ? "dark" : "light"}
      position={phone ? "top-center" : "bottom-center"}
      offset={phone ? "max(env(safe-area-inset-top, 0px), 12px)" : 24}
      gap={8}
      className="toaster group"
      icons={{
        success: <CircleCheckIcon className="size-[18px] text-success" />,
        info: <InfoIcon className="size-[18px] text-info" />,
        warning: <TriangleAlertIcon className="size-[18px] text-warning" />,
        error: <OctagonXIcon className="size-[18px] text-destructive" />,
        loading: <Loader2Icon className="size-[18px] animate-spin text-muted-foreground" />,
      }}
      style={
        {
          "--normal-bg": "var(--popover)",
          "--normal-text": "var(--popover-foreground)",
          "--normal-border": "var(--border)",
          "--border-radius": "22px",
          zIndex: 300,
        } as React.CSSProperties
      }
      toastOptions={{
        classNames: {
          toast: "min-h-11 gap-2.5 px-4 py-2.5 shadow-[var(--shadow-pop)] text-subhead",
          title: "font-medium",
          description: "text-footnote text-muted-foreground",
          actionButton: "rounded-full! bg-primary! text-primary-foreground! font-semibold!",
        },
      }}
      {...props}
    />
  );
}

export { Toaster };
