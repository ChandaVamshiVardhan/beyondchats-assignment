import { Link } from 'react-router-dom';

function Header() {
  return (
    <header className="header">
      <div className="container">
        <Link to="/" className="logo">
          <div className="logo-icon">BC</div>
          <span className="logo-text">BeyondChats</span>
        </Link>
        <nav>
          <ul className="nav-links">
            <li><Link to="/">Articles</Link></li>
            <li><a href="https://beyondchats.com" target="_blank" rel="noopener noreferrer">Main Site</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;


