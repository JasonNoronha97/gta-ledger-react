import * as CheckboxPrimitive from '@radix-ui/react-checkbox';

export function Checkbox({ checked, onCheckedChange, disabled }) {
  return (
    <CheckboxPrimitive.Root
      checked={checked}
      onCheckedChange={onCheckedChange}
      disabled={disabled}
      className={`h-[18px] w-[18px] shrink-0 rounded border flex items-center justify-center
        ${checked ? 'bg-ready border-ready' : 'bg-transparent border-line'}
        ${disabled ? 'opacity-60 cursor-default' : 'cursor-pointer'}`}
    >
      <CheckboxPrimitive.Indicator>
        <span className="icon text-[14px] text-panel leading-none">check</span>
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
}
