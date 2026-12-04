import { useRef, useState, type ReactNode } from 'react';

type MobileNavProps = {
  children: ReactNode;
};

export default function MobileNav({ children }: MobileNavProps) {
  const [isOpen, setIsOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  return (
    <div
      className="mobile-nav"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && isOpen) {
          setIsOpen(false);
          buttonRef.current?.focus();
        }
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        className="mobile-nav__toggle"
        aria-label={isOpen ? 'Close navigation' : 'Open navigation'}
        aria-expanded={isOpen}
        aria-controls="main-nav-links"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span aria-hidden="true">{isOpen ? '×' : '☰'}</span>
      </button>

      <ul
        id="main-nav-links"
        className={`nav-links${isOpen ? ' nav-links--open' : ''}`}
        onClick={(event) => {
          if (event.target instanceof Element && event.target.closest('a')) {
            setIsOpen(false);
          }
        }}
      >
        {children}
      </ul>
    </div>
  );
}