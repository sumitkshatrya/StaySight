import { useEffect } from 'react'

export function useKeyboardShortcuts({
  onToday,
  onPreviousMonth,
  onNextMonth,
  onFocusSearch,
  onClearSelection,
  onShowHelp,
}) {
  useEffect(() => {
    const handleKeyDown = (event) => {
      const target = event.target
      const isEditable =
        target instanceof HTMLElement &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)

      if (event.key === '/' && !isEditable) {
        event.preventDefault()
        onFocusSearch?.()
      }

      if (event.key === '?' && !isEditable) {
        event.preventDefault()
        onShowHelp?.()
      }

      if (isEditable) {
        return
      }

      if (event.key.toLowerCase() === 't') {
        onToday?.()
      }

      if (event.key === 'ArrowLeft') {
        onPreviousMonth?.()
      }

      if (event.key === 'ArrowRight') {
        onNextMonth?.()
      }

      if (event.key === 'Escape') {
        onClearSelection?.()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClearSelection, onFocusSearch, onNextMonth, onPreviousMonth, onToday, onShowHelp])
}
