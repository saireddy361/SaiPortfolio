import {useState} from "react";

export default function MobileMenu(){

const [open,setOpen]=useState(false);

return(

<>

<button
className="hamburger"
onClick={()=>setOpen(!open)}
>
☰
</button>

<div className={open?"mobile-menu open":"mobile-menu"}>

<a href="#hero">Home</a>
<a href="#about">About</a>
<a href="#skills">Skills</a>
<a href="#projects">Projects</a>
<a href="#education">Education</a>
<a href="#contact">Contact</a>

</div>

</>

);

}