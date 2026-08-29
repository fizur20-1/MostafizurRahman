export const Navbar = () => {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <a className="brand" href="#home" aria-label="Go to home">
          Mostafizur
        </a>

        <nav className="nav" aria-label="Primary navigation">
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#achievements">Awards</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  );
};
