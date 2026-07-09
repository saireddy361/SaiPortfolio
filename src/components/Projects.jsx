const projects=[

{
title:"Code Arena",
stack:"Spring Boot • React • PostgreSQL • JWT • Docker",
description:"Programming skill development platform with online coding, authentication and automated evaluation."
},

{
title:"NASA Space Apps Project",
stack:"Python • Flask • FastAPI • Node.js • MongoDB",
description:"Machine Learning powered solution with secure backend and Twilio integration."
},

{
title:"Online Assignment Submitter",
stack:"Java • JDBC • Oracle",
description:"Web platform for assignment submission and centralized grading."
},

{
title:"PlayMuzic",
stack:"Python • Tkinter • Pygame",
description:"Desktop music player with custom themes and multithreaded playback."
}

]

export default function Projects(){

return(

<section id="projects" className="projects">

<div className="section-title">

<h2>

Projects

</h2>

</div>

<div className="project-grid">

{

projects.map(project=>(

<div
className="project-card"
key={project.title}
>

<h3>

{project.title}

</h3>

<p className="stack">

{project.stack}

</p>

<p>

{project.description}

</p>

</div>

))

}

</div>

</section>

)

}