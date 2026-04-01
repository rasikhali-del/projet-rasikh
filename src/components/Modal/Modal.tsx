import React, { useEffect, useRef } from 'react';
import './Modal.css';

export interface ModalProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Whether the modal is open
   * @default false
   */
  isOpen: boolean;
  
  /**
   * Callback when the modal should be closed
   */
  onClose: () => void;
  
  /**
   * Title of the modal
   */
  title?: string;
  
  /**
   * Whether the modal can be closed by clicking outside
   * @default true
   */
  closeOnClickOutside?: boolean;
  
  /**
   * Whether the modal can be closed by pressing Escape
   * @default true
   */
  closeOnEscape?: boolean;
  
  /**
   * Size of the modal
   * @default "md"
   */
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  
  /**
   * Content of the modal
   */
  children: React.ReactNode;
}

/**
 * Modal Component
 * A dialog component for displaying content in a modal overlay
 */
export const Modal = React.forwardRef<HTMLDivElement, ModalProps>(
  (
    {
      isOpen,
      onClose,
      title,
      closeOnClickOutside = true,
      closeOnEscape = true,
      size = 'md',
      className = '',
      children,
      ...props
    },
    ref
  ) => {
    const modalRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
      if (!isOpen) return;

      const handleEscape = (event: KeyboardEvent) => {
        if (closeOnEscape && event.key === 'Escape') {
          onClose();
        }
      };

      const handleClickOutside = (event: MouseEvent) => {
        if (
          closeOnClickOutside &&
          modalRef.current &&
          event.target === modalRef.current
        ) {
          onClose();
        }
      };

      // Prevent body scroll when modal is open
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';

      document.addEventListener('keydown', handleEscape);
      modalRef.current?.addEventListener('click', handleClickOutside);

      return () => {
        document.removeEventListener('keydown', handleEscape);
        modalRef.current?.removeEventListener('click', handleClickOutside);
        document.body.style.overflow = originalOverflow;
      };
    }, [isOpen, closeOnEscape, closeOnClickOutside, onClose]);

    if (!isOpen) return null;

    const sizeClass = `modal--${size}`;
    const classes = ['modal', sizeClass, className].filter(Boolean).join(' ');

    return (
      <div ref={modalRef} className="modal__overlay">
        <div ref={ref || contentRef} className={classes} {...props}>
          {title && (
            <div className="modal__header">
              <h2 className="modal__title">{title}</h2>
              <button
                className="modal__close"
                onClick={onClose}
                aria-label="Close modal"
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>
          )}
          <div className="modal__content">{children}</div>
        </div>
      </div>
    );
  }
);

Modal.displayName = 'Modal';

/**
 * ModalBody Component
 * Body section for a modal
 */
export interface ModalBodyProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const ModalBody = React.forwardRef<HTMLDivElement, ModalBodyProps>(
  ({ className = '', children, ...props }, ref) => (
    <div ref={ref} className={`modal__body ${className}`} {...props}>
      {children}
    </div>
  )
);

ModalBody.displayName = 'ModalBody';

/**
 * ModalFooter Component
 * Footer section for a modal
 */
export interface ModalFooterProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const ModalFooter = React.forwardRef<HTMLDivElement, ModalFooterProps>(
  ({ className = '', children, ...props }, ref) => (
    <div ref={ref} className={`modal__footer ${className}`} {...props}>
      {children}
    </div>
  )
);

ModalFooter.displayName = 'ModalFooter';
