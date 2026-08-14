import React from 'react';
import { User } from 'lucide-react';

export default function Header() {
  return (
    <header className="tp-navbar">
      <div className="tp-nav-left">
        <button className="tp-hamburger-btn" aria-label="Toggle navigation menu">
          <span className="tp-hamburger-bar"></span>
          <span className="tp-hamburger-bar"></span>
          <span className="tp-hamburger-bar"></span>
        </button>
      </div>

      <div className="tp-nav-right">
        <div className="tp-user-avatar" title="Admin User">
          <User size={20} />
        </div>
      </div>
    </header>
  );
}
