const jobs=[
    {
        title: "Frontend developer",
        company: "Google",
        location:"New York",
        salary: "$80k-$120k",
        position: "Full-time",
        Skills:["Html","Css","Javascript"]
}

]



const jobContainer = document.getElementById("job-container")
const jobCard = document.getElementById("job-card")
const company = document.getElementById("company")
const jobInfo = document.getElementById("job-info")
const jobMeta = document.getElementById("job-meta")
const skills = document.getElementById("skills")
const saveBtn = document.getElementById("save-btn")
// jobContainer.style.backgroundColor = "white"


const card = document.createElement("div")
card.setAttribute("id", "job-container")
const card = document.createElement("article")
card.setAttribute("class", "job-card")

jobContainer.append(card)
// card.textContent = "This is a job card"
card.textContent = jobs[0].company;

console.log(jobs);

const jobTitle = document.createElement("h2")
jobTitle.textContent =jobs[0].title
card.append(jobTitle)