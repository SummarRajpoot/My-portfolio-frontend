import * as React from "react";
import * as ReactDOM from "react-dom";
import { cn } from "@/lib/utils";

type SheetContextValue = {
  open: boolean;
  setOpen: (open: boolean) => void;
};

const SheetContext = React.createContext<SheetContextValue | undefined>(
  undefined
);

export type SheetProps = {
  children: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

export function Sheet({ children, open, onOpenChange }: SheetProps) {
  const [internalOpen, setInternalOpen] = React.useState(false);

  const isControlled = typeof open === "boolean";
  const currentOpen = isControlled ? open : internalOpen;

  const setOpen = (next: boolean) => {
    if (!isControlled) {
      setInternalOpen(next);
    }
    if (onOpenChange) {
      onOpenChange(next);
    }
  };

  const value = React.useMemo(
    () => ({ open: currentOpen, setOpen }),
    [currentOpen]
  );

  return (
    <SheetContext.Provider value={value}>{children}</SheetContext.Provider>
  );
}

function useSheetContext(component: string): SheetContextValue {
  const context = React.useContext(SheetContext);
  if (!context) {
    throw new Error(`${component} must be used within a Sheet`);
  }
  return context;
}

export type SheetTriggerProps = {
  children: React.ReactElement;
  asChild?: boolean;
};

export function SheetTrigger({ children }: SheetTriggerProps) {
  const { open, setOpen } = useSheetContext("SheetTrigger");

  const child = React.Children.only(children);

  return React.cloneElement(child, {
    "aria-expanded": open,
    onClick: (event: React.MouseEvent<HTMLButtonElement>) => {
      if (child.props.onClick) {
        child.props.onClick(event);
      }
      setOpen(!open);
    },
  });
}

export type SheetContentProps = React.HTMLAttributes<HTMLDivElement> & {
  side?: "right" | "left";
};

export function SheetContent({
  side = "right",
  className,
  children,
  ...props
}: SheetContentProps) {
  const { open, setOpen } = useSheetContext("SheetContent");
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    // Render nothing on the server and on the very first client render
    // so the markup matches and avoids hydration mismatch.
    return null;
  }

  return ReactDOM.createPortal(
    <div
      className={cn(
        "fixed inset-0 z-50 flex bg-background/40 backdrop-blur-sm transition-opacity",
        open ? "opacity-100" : "pointer-events-none opacity-0"
      )}
      onClick={() => setOpen(false)}
    >
      <div
        className={cn(
          "relative h-full w-72 max-w-full border-l border-border bg-background shadow-lg transition-transform duration-200",
          side === "right"
            ? open
              ? "ml-auto translate-x-0"
              : "ml-auto translate-x-full"
            : open
            ? "mr-auto translate-x-0"
            : "mr-auto -translate-x-full",
          className
        )}
        onClick={(event) => event.stopPropagation()}
        {...props}
      >
        {children}
      </div>
    </div>,
    document.body
  );
}

export function SheetHeader({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("space-y-1.5 border-b border-border pb-3", className)} {...props} />
  );
}

export function SheetTitle({
  className,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h2
      className={cn("text-base font-semibold leading-none tracking-tight", className)}
      {...props}
    />
  );
}

