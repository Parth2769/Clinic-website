import { createContext, useContext, useEffect, useState, ReactNode } from 'react'

export type TextSize = 'sm' | 'md' | 'lg' | 'xl'
const SIZES: TextSize[] = ['sm', 'md', 'lg', 'xl']
const STORAGE_KEY = 'clinic_text_size'

interface AccessibilityContextValue {
  textSize: TextSize
  increase: () => void
  decrease: () => void
  canIncrease: boolean
  canDecrease: boolean
}

const AccessibilityContext = createContext<AccessibilityContextValue | undefined>(undefined)

export function AccessibilityProvider({ children }: { children: ReactNode }) {
  const [textSize, setTextSize] = useState<TextSize>(() => {
    const saved = localStorage.getItem(STORAGE_KEY) as TextSize | null
    return saved ?? 'md'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-text-size', textSize)
    localStorage.setItem(STORAGE_KEY, textSize)
  }, [textSize])

  const idx = SIZES.indexOf(textSize)

  const increase = () => setTextSize(SIZES[Math.min(idx + 1, SIZES.length - 1)])
  const decrease = () => setTextSize(SIZES[Math.max(idx - 1, 0)])

  return (
    <AccessibilityContext.Provider
      value={{ textSize, increase, decrease, canIncrease: idx < SIZES.length - 1, canDecrease: idx > 0 }}
    >
      {children}
    </AccessibilityContext.Provider>
  )
}

export function useAccessibility() {
  const ctx = useContext(AccessibilityContext)
  if (!ctx) throw new Error('useAccessibility must be used within AccessibilityProvider')
  return ctx
}
