import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Certifications from "./components/Certifications";
import Achievements from "./components/Achievements";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ThemeToggle from "./components/ThemeToggle";
import BackToTop from "./components/BackToTop";
import ScrollProgress from "./components/ScrollProgress";

export default function App(){
return(
<>
<ScrollProgress/>
<Navbar/>
<Hero/>
<About/>
<Skills/>
<Projects/>
<Education/>
<Certifications/>
<Achievements/>
<Contact/>
<Footer/>
<ThemeToggle/>
<BackToTop/>
</>
);
}