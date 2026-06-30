import type { HTMLAttributes } from "react";

export function Container({
  className = "",
  ...rest
}: HTMLAttributes<HTMLDivElement>) {
  return <div className={`container ${className}`.trim()} {...rest} />;
}
