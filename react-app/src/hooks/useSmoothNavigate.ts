import { useCallback } from 'react'
import { useNavigate, type NavigateOptions, type To } from 'react-router-dom'
import { runNavigationTransition } from '../lib/viewTransition'

/** Come `useNavigate`, ma con la dissolvenza tra le pagine. */
export function useSmoothNavigate() {
  const navigate = useNavigate()
  return useCallback(
    (to: To, options?: NavigateOptions) => runNavigationTransition(() => navigate(to, options)),
    [navigate],
  )
}
