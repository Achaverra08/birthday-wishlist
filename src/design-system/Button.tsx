import type { ButtonHTMLAttributes } from 'react'

const looks = {
  primary: 'btn btn-primary min-h-12 px-6 font-semibold text-ground',
  outline: 'btn btn-outline min-h-12 px-5 border border-gold/60 text-champagne',
  quiet: 'transition-colors min-h-11 px-3.5 text-[15px] border border-line hover:border-gold hover:text-champagne',
  danger: 'transition-colors min-h-11 px-3.5 text-[15px] border border-danger text-danger hover:bg-danger hover:text-ground',
}

export type ButtonLook = keyof typeof looks

export const buttonClass = (look: ButtonLook) =>
  `inline-flex items-center justify-center gap-2 rounded font-medium disabled:opacity-50 disabled:pointer-events-none ${looks[look]}`

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> { look?: ButtonLook }

export const Button = ({ look = 'outline', className = '', type = 'button', ...rest }: ButtonProps) =>
  <button type={type} className={`${buttonClass(look)} ${className}`} {...rest} />
