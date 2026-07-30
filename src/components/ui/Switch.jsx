import * as SwitchPrimitive from '@radix-ui/react-switch';

export function Switch({ checked, onCheckedChange, label }) {
  return (
    <label className="inline-flex items-center gap-2 cursor-pointer select-none">
      <SwitchPrimitive.Root
        checked={checked}
        onCheckedChange={onCheckedChange}
        className={`relative h-5 w-9 rounded-full transition-colors outline-none
          ${checked ? 'bg-warn' : 'bg-panel2 border border-line'}`}
      >
        <SwitchPrimitive.Thumb
          className={`block h-4 w-4 rounded-full bg-ink transition-transform will-change-transform
            ${checked ? 'translate-x-[18px]' : 'translate-x-[2px]'}`}
        />
      </SwitchPrimitive.Root>
      {label && (
        <span className={`text-[10px] font-extrabold uppercase tracking-wide ${checked ? 'text-warn' : 'text-muted'}`}>
          {label}
        </span>
      )}
    </label>
  );
}
