const jobs = [
    {title:"Frontend Developer Intern", company:"TechNova", location:"Bangalore", type:"Internship"},
    {title:"Backend Engineer", company:"CodeCraft", location:"Hyderabad", type:"Full-Time"},
    {title:"UI/UX Designer", company:"DesignHub", location:"Remote", type:"Part-Time"},
    {title:"Data Analyst", company:"DataWorks", location:"Chennai", type:"Full-Time"}
];

const container = document.getElementById("jobContainer");

function displayJobs(list){
    container.innerHTML="";
    list.forEach(job=>{
        const card=document.createElement("div");
        card.className="job-card";
        card.innerHTML=`
            <h4>${job.title}</h4>
            <p>${job.company}</p>
            <p>📍 ${job.location}</p>
            <span class="tag">${job.type}</span>
        `;
        card.onclick=()=>openModal(job);
        container.appendChild(card);
    });
}

function filterJobs(){
    const search=document.getElementById("searchInput").value.toLowerCase();
    const category=document.getElementById("categoryFilter").value;

    const filtered=jobs.filter(job=>{
        return (
            job.title.toLowerCase().includes(search) &&
            (category==="All" || job.type===category)
        );
    });

    displayJobs(filtered);
}

function openModal(job){
    document.getElementById("modalTitle").innerText=job.title;
    document.getElementById("modalCompany").innerText="Company: "+job.company;
    document.getElementById("modalLocation").innerText="Location: "+job.location;
    document.getElementById("modalType").innerText="Type: "+job.type;
    document.getElementById("jobModal").classList.add("active");
}

function closeModal(){
    document.getElementById("jobModal").classList.remove("active");
}

function toggleTheme(){
    document.body.classList.toggle("dark");
}

displayJobs(jobs);
