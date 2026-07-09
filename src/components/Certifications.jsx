const certifications=[

"AWS Certified Cloud Practitioner",

"Python Essentials",

"Data Structures Using Java",

"Database Management Systems",

"Full Stack Development"

]

export default function Certifications(){

return(

<section
id="certifications"
className="certifications"
>

<div className="section-title">

<h2>

Certifications

</h2>

</div>

<div className="cert-grid">

{

certifications.map(cert=>(

<div
className="cert-card"
key={cert}
>

{cert}

</div>

))

}

</div>

</section>

)

}