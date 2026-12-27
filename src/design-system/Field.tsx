import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react'

const control = 'w-full rounded border border-edge bg-surface px-3.5 text-base'

const Labelled = ({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) => (
  <label className="flex flex-col gap-1.5">
    <span className="font-medium">{label}</span>
    {children}
    {hint && <span className="text-[15px] text-muted">{hint}</span>}
  </label>
)

interface Labels { label: string; hint?: string }

export const TextField = ({ label, hint, ...rest }: Labels & InputHTMLAttributes<HTMLInputElement>) =>
  <Labelled label={label} hint={hint}><input className={`${control} h-12`} {...rest} /></Labelled>

export const TextArea = ({ label, hint, ...rest }: Labels & TextareaHTMLAttributes<HTMLTextAreaElement>) =>
  <Labelled label={label} hint={hint}><textarea className={`${control} min-h-28 py-3`} {...rest} /></Labelled>

export const SelectField = ({ label, hint, ...rest }: Labels & SelectHTMLAttributes<HTMLSelectElement>) =>
  <Labelled label={label} hint={hint}><select className={`${control} h-12`} {...rest} /></Labelled>

export const CheckField = ({ label, ...rest }: { label: string } & InputHTMLAttributes<HTMLInputElement>) => (
  <label className="flex min-h-11 items-center gap-3">
    <input type="checkbox" className="size-5 accent-gold" {...rest} />{label}
  </label>
)
