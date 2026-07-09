import {useEffect,useState} from "react";

const roles=[
"Full Stack Developer",
"AWS Cloud Enthusiast",
"React Developer",
"Java Programmer"
];

export default function TypingText(){

const [index,setIndex]=useState(0);

useEffect(()=>{
 const id=setInterval(()=>{
   setIndex(v=>(v+1)%roles.length);
 },2500);
 return ()=>clearInterval(id);
},[]);

return <span className="typing">{roles[index]}</span>;

}