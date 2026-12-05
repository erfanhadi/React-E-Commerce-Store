
import * as TooltipPrimitive from "@radix-ui/react-tooltip";

export function TooltipProvider({ children }) {
    return (
        <TooltipPrimitive.Provider delayDuration={300}>
            {children}
        </TooltipPrimitive.Provider>
    );
}

export default function Tooltip({
    children,
    content,
    side = "top",
}) {
    return (
        <TooltipPrimitive.Root>
            <TooltipPrimitive.Trigger asChild>
                {children}
            </TooltipPrimitive.Trigger>

            <TooltipPrimitive.Portal>
                <TooltipPrimitive.Content
                    side={side}
                    sideOffset={5}
                    className="z-50 rounded-md bg-gray-900/75 px-3 py-1.5 text-xs text-green-500 shadow-md animate-in fade-in duration-200"
                >
                    {content}
                    <TooltipPrimitive.Arrow className="fill-gray-900/75" />
                </TooltipPrimitive.Content>
            </TooltipPrimitive.Portal>
        </TooltipPrimitive.Root>
    );
}
