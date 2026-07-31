const links = [
  { href: "#about", idx: "01", label: "about" },
  { href: "#education", idx: "02", label: "education" },
  { href: "#stack", idx: "03", label: "skills" },
  { href: "#projects", idx: "04", label: "projects" },
  { href: "#contact", idx: "05", label: "contact" },
];

export default function Nav() {
  return (
    <nav>
      <div className="wrap">
        <div className="nav-logo">ali_shozab.dev</div>
        <ul className="nav-links">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href}>
                <span className="idx">{link.idx}</span>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
