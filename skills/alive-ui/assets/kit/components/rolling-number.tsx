"use client";

import NumberFlow from "@number-flow/react";
import type { ComponentProps } from "react";

/** A number that rolls to its new value when it changes; server pages too. Pass the app's locale when it has one. */
export function RollingNumber({
  value,
  format,
  locale,
  className,
}: {
  value: number;
  format?: ComponentProps<typeof NumberFlow>["format"];
  locale?: string;
  className?: string;
}) {
  return <NumberFlow value={value} locales={locale} format={format} className={className} />;
}
