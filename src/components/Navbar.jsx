import ThemeToggle from "./ThemeToggle";
import MobileMenu from "./MobileMenu";

export default function Navbar(){

return(

<nav className="navbar">

<div className="logo">
SaiPortfolio
</div>

<ul className="nav-links">

<li><a href="#hero">Home</a></li>
<li><a href="#about">About</a></li>
<li><a href="#skills">Skills</a></li>
<li><a href="#projects">Projects</a></li>
<li><a href="#education">Education</a></li>
<li><a href="#contact">Contact</a></li>

</ul>

<div className="nav-actions">
<ThemeToggle/>
<MobileMenu/>
</div>

</nav>

);

}