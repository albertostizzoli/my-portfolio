import type { MouseEvent } from 'react'
import { Link, type LinkProps } from 'react-router-dom'
import { useSmoothNavigate } from '../../hooks/useSmoothNavigate'

/** Come `Link`, ma il passaggio di pagina avviene con la dissolvenza. */
export default function SmoothLink({ to, onClick, ...rest }: LinkProps) {
  const navigate = useSmoothNavigate()

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e)
    // lascia al browser i click "speciali" (nuova scheda, tasto centrale, ecc.)
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    if (rest.target && rest.target !== '_self') return
    e.preventDefault()
    navigate(to, { replace: rest.replace, state: rest.state })
  }

  return <Link to={to} onClick={handleClick} {...rest} />
}
