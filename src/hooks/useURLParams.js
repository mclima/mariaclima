import { useSearchParams } from 'next/navigation'
import { useEffect, useState } from 'react'

export default function useURLParams() {
  const searchParams = useSearchParams()
  const [source, setSource] = useState('')

  useEffect(() => {
    const src = searchParams.get('src') || 'direct'
    setSource(src)

    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'page_view', {
        source: src,
        page_path: '/lojas',
        page_title: 'Landing Page - Lojas',
      })
    }
  }, [searchParams])

  return { source }
}
