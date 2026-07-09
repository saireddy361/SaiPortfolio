const achievements=[

"Built multiple Full Stack Projects",

"AWS Cloud Practitioner Certified",

"Strong Problem Solving Skills",

"React, Spring Boot & Python Developer"

]

export default function Achievements(){

return(

<section id="achievements" className="achievements">

<div className="section-title">

<h2>

Achievements

</h2>

</div>

<div className="achievement-grid">

{

achievements.map(item=>(

<div
className="achievement-card"
key={item}
>

🏆 {item}

</div>

))

}

</div>

</section>

)

}