"use client"
import { Input } from "@/components/ui/park/input";
import type { PinInputProps } from "@/components/ui/park/pin-input";
import { PinInput } from "@/components/ui/park/pin-input";

export const Demo = (props: PinInputProps) => (
  <PinInput.Root
    placeholder="0"
    onValueComplete={(e) => alert(e.valueAsString)}
    {...props}
  >
    <PinInput.Label>Pin Input</PinInput.Label>
    <PinInput.Control>
      {[0, 1, 2, 3].map((id, index) => (
        <PinInput.Input key={id} index={index} asChild>
          <Input size="lg" />
        </PinInput.Input>
      ))}
    </PinInput.Control>
  </PinInput.Root>
);
