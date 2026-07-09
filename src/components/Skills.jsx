const skills=[
"Java",
"Python",
"React",
"Node.js",
"AWS",
"Spring Boot",
"MongoDB",
"PostgreSQL",
"Git",
"Docker"
]

export default function Skills(){

return(

<section id="skills" className="skills">

<div className="section-title">

<h2>Technical Skills</h2>

</div>

<div className="skills-grid">

{
skills.map(skill=>(
<div className="skill-card" key={skill}>
{skill}
</div>
))
}

</div>

</section>

)

}