import type { ButtonHTMLAttributes } from 'react'

type BotaoProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variante?: 'principal' | 'perigo'
}

const estilos = {
  principal:
    'rounded-md bg-emerald-900 px-5 py-2.5 font-semibold text-white hover:bg-emerald-800',
  perigo:
    'rounded-md border border-red-300 px-3 py-1.5 text-sm font-medium text-red-700 hover:bg-red-50',
}

function Botao({ variante = 'principal', className = '', ...props }: BotaoProps) {
  return (
    <button
      className={`inline-flex items-center justify-center transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 disabled:cursor-not-allowed disabled:opacity-60 ${estilos[variante]} ${className}`}
      {...props}
    />
  )
}

export default Botao
