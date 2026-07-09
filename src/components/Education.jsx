const education=[

{
degree:"B.Tech Computer Science and Engineering",
college:"Lakireddy Balireddy College of Engineering",
year:"2022 - Present"
},

{
degree:"Diploma",
college:"Sir C.R. Reddy Polytechnic College",
year:"2019 - 2022"
}

]

export default function Education(){

return(

<section id="education" className="education">

<div className="section-title">

<h2>

Education

</h2>

</div>

<div className="timeline">

{

education.map(item=>(

<div
className="timeline-card"
key={item.degree}
>

<h3>

{item.degree}

</h3>

<h4>

{item.college}

</h4>

<p>

{item.year}

</p>

</div>

))

}

</div>

</section>

)

}