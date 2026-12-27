import type { ButtonHTMLAttributes } from 'react'

const looks = {
  primary: 'btn btn-primary min-h-12 px-6 bg-ink text-ivory hover:bg-gold-ink',
  outline: 'btn btn-outline min-h-12 px-5 border border-ink hover:bg-photo',
  quiet: 'min-h-11 px-3.5 text-[15px] border border-line hover:border-ink',
  danger: 'min-h-11 px-3.5 text-[15px] border border-danger text-danger hover:bg-danger hover:text-ivory',
}

export type ButtonLook = keyof typeof looks

export const buttonClass = (look: ButtonLook) =>
  `inline-flex items-center justify-center gap-2 rounded font-medium transition-colors disabled:opacity-50 disabled:pointer-events-none ${looks[look]}`

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> { look?: ButtonLook }

export const Button = ({ look = 'outline', className = '', type = 'button', ...rest }: ButtonProps) =>
  <button type={type} className={`${buttonClass(look)} ${className}`} {...rest} />
