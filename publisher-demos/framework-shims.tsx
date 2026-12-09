import {
  createContext,
  useContext,
  type ComponentProps,
  type Key,
  type ReactNode,
} from "react";
import { createPortal as createReactPortal } from "react-dom";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export const DemoPortalContext = createContext<HTMLElement | null>(null);

export function useDemoPortal() {
  return useContext(DemoPortalContext);
}

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

function DemoPortal({
  children,
  container,
}: {
  children: ReactNode;
  container: Element | DocumentFragment;
}) {
  const host = useDemoPortal();
  return createReactPortal(
    children,
    container === document.body && host ? host : container,
  );
}

export function createPortal(
  children: ReactNode,
  container: Element | DocumentFragment,
  key?: Key | null,
) {
  return (
    <DemoPortal key={key} container={container}>
      {children}
    </DemoPortal>
  );
}

type ImageProps = Omit<ComponentProps<"img">, "src"> & {
  src?: string | { src: string };
  fill?: boolean;
  priority?: boolean;
  preload?: boolean;
  unoptimized?: boolean;
  quality?: number;
};

export function PreviewImage({
  src,
  fill,
  style,
  priority,
  preload,
  unoptimized: _unoptimized,
  quality: _quality,
  alt = "",
  ...props
}: ImageProps) {
  return (
    <img
      {...props}
      alt={alt}
      src={typeof src === "object" ? src.src : src}
      loading={priority || preload ? "eager" : (props.loading ?? "lazy")}
      style={
        fill
          ? {
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              ...style,
            }
          : style
      }
    />
  );
}

export function PreviewLink({ href, ...props }: ComponentProps<"a">) {
  return <a href={href} {...props} />;
}
