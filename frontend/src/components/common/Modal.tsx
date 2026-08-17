interface ModalProps {
  isOpen: boolean
  onClose: () => void
  children: React.ReactNode
}

function Modal({ isOpen, onClose, children }: ModalProps) {
  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 bg-black/55 z-[200] flex items-center justify-center p-5 opacity-100 transition-opacity duration-250"
      onClick={e => { if (e.target === e.currentTarget) onClose() }}
    >
      <div className="bg-bg-card rounded-[20px] p-9 max-w-[420px] w-full border border-borde scale-100 transition-transform duration-250">
        <div className="flex items-center justify-between mb-5">
          <button
            onClick={onClose}
            className="w-[30px] h-[30px] rounded-full border border-borde bg-transparent cursor-pointer text-base text-texto-muted flex items-center justify-center hover:bg-[#f0ebe5] transition-colors"
          >
            ✕
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}

export default Modal