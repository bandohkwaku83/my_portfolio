import { cn } from "@/lib/utils";

export type FlowBridgeVariant = "hero-to-canvas" | "canvas-to-accent";

type FlowBridgeProps = {
  variant: FlowBridgeVariant;
  className?: string;
};

export function FlowBridge({ variant, className }: FlowBridgeProps) {
  return <div className={cn("flow-bridge", `flow-bridge--${variant}`, className)} aria-hidden />;
}
