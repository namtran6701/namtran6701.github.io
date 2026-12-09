// @ts-nocheck
"use client"

import * as React from "react"
import { cn } from "../../../../../framework-shims.tsx"
import { Label as LabelPrimitive } from "../../../../../radix-shims.tsx"

function Label({
  className,
  ...props
}: React.ComponentProps<typeof LabelPrimitive.Root>) {
  return (
    <LabelPrimitive.Root
      data-slot="label"
      className={cn(
        "cn-label flex items-center select-none group-data-[disabled=true]:pointer-events-none peer-disabled:cursor-not-allowed",
        className
      )}
      {...props}
    />
  )
}

export { Label }
