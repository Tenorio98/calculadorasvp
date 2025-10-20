import * as React from "react"
import * as SwitchPrimitives from "@radix-ui/react-switch"

import { cn } from "@/lib/utils"

const Switch = React.forwardRef(({ className, ...props }, ref) => (
  <SwitchPrimitives.Root
    className={cn(
      "peer inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=unchecked]:bg-input",
      className
    )}
    {...props}
    ref={ref}>
    <SwitchPrimitives.Thumb
      className={cn(
        "pointer-events-none block h-5 w-5 rounded-full bg-background shadow-lg ring-0 transition-transform data-[state=checked]:translate-x-5 data-[state=unchecked]:translate-x-0"
      )} />
  </SwitchPrimitives.Root>
))
Switch.displayName = SwitchPrimitives.Root.displayName

const CustomSwitch = React.forwardRef(({ label, className, ...props }, ref) => (
  <div className={cn("flex items-center justify-between p-4 bg-white/80 backdrop-blur-sm rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-all duration-200", className)}>
    <label htmlFor={props.id} className="text-gray-800 font-medium text-sm leading-tight cursor-pointer flex-1 pr-4">
      {label}
    </label>
    <Switch
      ref={ref}
      id={props.id}
      className="data-[state=checked]:bg-gradient-to-r from-blue-500 to-blue-600 data-[state=unchecked]:bg-gray-200 data-[state=unchecked]:hover:bg-gray-300"
      {...props}
    />
  </div>
));
CustomSwitch.displayName = "CustomSwitch";

export { Switch, CustomSwitch };