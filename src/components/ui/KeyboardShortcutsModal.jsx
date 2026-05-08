import { FaXmark } from 'react-icons/fa6'

function KeyboardShortcutsModal({ isOpen, onClose }) {
  if (!isOpen) {
    return null
  }

  const shortcuts = [
    { key: '/', description: 'Focus search bar' },
    { key: 'T', description: 'Jump to today' },
    { key: '← Arrow', description: 'Previous month' },
    { key: '→ Arrow', description: 'Next month' },
    { key: 'Esc', description: 'Clear selection' },
    { key: '?', description: 'Show this help' },
  ]

  return (
    <>
      <div
        className="fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-sm transition"
        onClick={onClose}
      />
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="w-full max-w-md rounded-3xl border border-white/12 bg-slate-950/95 shadow-[0_24px_80px_rgba(8,15,35,0.55)] backdrop-blur-xl">
          <div className="flex items-center justify-between border-b border-white/10 p-4 sm:p-6">
            <h2 className="text-lg sm:text-xl font-semibold text-white">Keyboard Shortcuts</h2>
            <button
              type="button"
              onClick={onClose}
              className="text-slate-400 transition hover:text-white"
              aria-label="Close"
            >
              <FaXmark className="text-lg" />
            </button>
          </div>

          <div className="space-y-3 p-4 sm:p-6">
            {shortcuts.map((shortcut) => (
              <div key={shortcut.key} className="flex items-center justify-between gap-3">
                <span className="text-sm text-slate-300/75">{shortcut.description}</span>
                <kbd className="rounded-lg border border-white/20 bg-white/8 px-2.5 py-1.5 text-xs font-semibold text-slate-100">
                  {shortcut.key}
                </kbd>
              </div>
            ))}
          </div>

          <div className="border-t border-white/10 p-4 sm:p-6">
            <p className="text-xs text-slate-400">
              💡 Tip: Press <kbd className="rounded bg-white/10 px-1.5 py-0.5 text-xs font-semibold text-slate-100">?</kbd> anytime to open this menu
            </p>
          </div>
        </div>
      </div>
    </>
  )
}

export default KeyboardShortcutsModal
