import './Header.css'

function Header() {
  return (
    <header className="filesure-header">
      <div className="filesure-header__container">
        <a className="filesure-brand" href="/" aria-label="FileSure home">
          <span className="filesure-brand__logo" aria-hidden="true">
            <svg viewBox="0 0 48 48" role="img">
              <path
                d="M24 4.5 40 10v11.2c0 10.2-6.4 18.2-16 22.3C14.4 39.4 8 31.4 8 21.2V10l16-5.5Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <path
                d="m16.5 24.1 5.1 5.1 10.4-11"
                fill="none"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>

          <span className="filesure-brand__text">
            <span className="filesure-brand__name">FileSure</span>
            <span className="filesure-brand__subtitle">
              Business Identification Checker
            </span>
          </span>
        </a>

        <nav className="filesure-nav" aria-label="Primary navigation">
          <a className="filesure-nav__link filesure-nav__link--active" href="/">
            Home
          </a>
          <a className="filesure-nav__link" href="/about">
            About
          </a>
        </nav>
      </div>
    </header>
  )
}

export default Header
