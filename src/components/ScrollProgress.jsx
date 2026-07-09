import {useEffect,useState} from "react";

export default function ScrollProgress(){

const [progress,setProgress]=useState(0);

useEffect(()=>{
 const update=()=>{
  const h=document.documentElement;
  const p=(h.scrollTop/(h.scrollHeight-h.clientHeight))*100;
  setProgress(p||0);
 };
 update();
 window.addEventListener("scroll",update);
 return()=>window.removeEventListener("scroll",update);
},[]);

return(
<div
className="scroll-progress"
style={{width:progress+"%"}}
/>
);

}