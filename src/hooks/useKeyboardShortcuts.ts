import { useEffect } from 'react'
import { useBoardStore } from '../store/boardStore'

export function useKeyboardShortcuts() {
  const removeComponent = useBoardStore(s => s.removeComponent)
  const selectedId = useBoardStore(s => s.selectedComponentId)
  const rotateComponent = useBoardStore(s => s.rotateComponent)
  const cancelWire = useBoardStore(s => s.cancelWire)
  const setMode = useBoardStore(s => s.setMode)

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return

      if ((e.key === 'Delete' || e.key === 'Backspace') && selectedId) {
        removeComponent(selectedId)
      }
      if (e.key === 'r' && selectedId) {
        rotateComponent(selectedId)
      }
      if (e.key === 'Escape') {
        cancelWire()
        setMode('select')
      }
      if (e.key === 'w') setMode('wire')
      if (e.key === 'd') setMode('delete')
      if (e.key === 's') setMode('select')
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [selectedId])
}
