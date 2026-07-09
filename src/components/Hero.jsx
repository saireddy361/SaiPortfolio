import profile from "../assets/profile.jpg";
import TypingText from "./TypingText";

export default function Hero(){

return(

<section id="hero" className="hero">

<div className="hero-left">

<p className="hello">Hello, I'm</p>

<h1 className="gradient-text">
SAIBABA REDDY GOGULAMUDI
</h1>

<h2><TypingText/></h2>

<p className="hero-description">
Passionate about building scalable web applications,
cloud solutions, and modern user experiences using
React, Spring Boot, Java, Python and AWS.
</p>

<div className="buttons">

<a href="#projects" className="primary-btn">
View Projects
</a>

<a href="#contact" className="secondary-btn">
Contact Me
</a>

</div>

</div>

<div className="hero-right">

<div className="profile-ring">

<img src={profile} alt="Profile"/>

</div>

</div>

<div className="scroll-indicator">
▼
</div>

</section>

);

}