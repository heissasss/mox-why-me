import { Component, type ReactNode } from 'react'

/** Если что-то упало — показываем понятный экран и сбрасываем сохранённый прогресс, а не белую страницу. */
export class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  private restart = () => {
    try {
      localStorage.removeItem('zveno-journey-v1')
    } catch {
      /* storage недоступен — просто перезагружаем */
    }
    window.location.hash = '#/'
    window.location.reload()
  }

  render() {
    if (!this.state.failed) return this.props.children
    return (
      <div className="grid min-h-dvh place-items-center p-6 text-center">
        <div>
          <p className="display text-6xl">Звено выпало</p>
          <p className="mt-4 text-muted">Что-то пошло не так. Прогресс сброшу — займёт секунду.</p>
          <button type="button" onClick={this.restart} className="mt-8 rounded-full bg-ink px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white">
            Начать заново
          </button>
        </div>
      </div>
    )
  }
}
