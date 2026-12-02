import { useEffect } from 'react';

/**
 * Locks body scroll and binds Escape (plus optional custom key handlers)
 * whenever a modal or lightbox is open.
 */
export function useModalEffects(isOpen, onClose, onKeyDown) {
  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose?.();
        return;
      }
      onKeyDown?.(event);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, onKeyDown]);
}
