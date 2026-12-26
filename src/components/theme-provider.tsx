'use client'

import { ThemeProvider as NextThemesProvidet } from 'next-themes'
import type { ComponentProps } from 'react'

// Выводим все пропсы из NextThemesProvider — типобезопасно и расширяемо
type ThemeProviderProps = ComponentProps<typeof NextThemesProvidet>

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return (
    <NextThemesProvidet
      attribute="class"
      defaultTheme="dark"
      enableSystem
      disableTransitionOnChange // Убирает мерцание при смене темы
      storageKey="app-theme" // Кастомный ключ в localStorage (избегаем конфликтов)
      {...props} // Позволяет переопределять пропсы при использовании
    >
      {children}
    </NextThemesProvidet>
  )
}
