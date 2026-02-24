
let jobs = [
    { id: 1, company: "TechFlow", position: "Frontend Developer", location: "Remote", type: "Full-time", salary: "$80k - $100k", desc: "Build modern UIs using React and Tailwind CSS.", status: "none" },
    { id: 2, company: "DataSync", position: "Backend Engineer", location: "New York", type: "Contract", salary: "$60/hr", desc: "Scale Node.js microservices and optimize SQL queries.", status: "none" },
    { id: 3, company: "Creative Co", position: "UI/UX Designer", location: "London", type: "Part-time", salary: "$40k - $50k", desc: "Design user-centric wireframes and interactive prototypes.", status: "none" },
    { id: 4, company: "Swift App", position: "Mobile Developer", location: "Remote", type: "Full-time", salary: "$90k - $120k", desc: "Develop high-performance iOS and Android apps using Flutter.", status: "none" },
    { id: 5, company: "GreenTech", position: "Data Scientist", location: "Berlin", type: "Full-time", salary: "€70k - €85k", desc: "Analyze environmental data using Python and Machine Learning.", status: "none" },
    { id: 6, company: "SecureNet", position: "DevOps Engineer", location: "Austin", type: "On-site", salary: "$110k - $140k", desc: "Manage AWS infrastructure and CI/CD pipelines.", status: "none" },
    { id: 7, company: "CloudScale", position: "Cloud Architect", location: "Seattle", type: "Full-time", salary: "$130k+", desc: "Design scalable cloud solutions for enterprise clients.", status: "none" },
    { id: 8, company: "EduLearn", position: "QA Engineer", location: "Remote", type: "Contract", salary: "$45/hr", desc: "Ensure software quality through automated and manual testing.", status: "none" }
];

let currentFilter = 'all';

function renderJobs() {
    const container = document.getElementById('jobs-container');
    const emptyState = document.getElementById('empty-state');
    const filteredJobs = jobs.filter(job => currentFilter === 'all' || job.status === currentFilter);
    
    container.innerHTML = '';
    document.getElementById('section-count').innerText = filteredJobs.length;

    if (filteredJobs.length === 0) {
        container.classList.add('hidden');
        emptyState.classList.remove('hidden');
    } else {
        container.classList.remove('hidden');
        emptyState.classList.add('hidden');
        
        filteredJobs.forEach(job => {
            const card = document.createElement('div');
            card.className = "bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between";
            card.innerHTML = `
                <div>
                    <div class="flex justify-between items-start mb-4">
                        <h3 class="font-bold text-lg text-indigo-900">${job.company}</h3>
                         
                         <button onclick="deleteJob(${job.id})"
                         class="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center 
                          text-gray-600 hover:bg-red-100 hover:text-red-600 transition">
                          <i class="fa-solid fa-trash"></i>
                        </button>
                    </div>
                    <p class="font-semibold text-gray-700">${job.position}</p>
                    <div class="flex gap-2 my-2 flex-wrap">
                        <span class="badge badge-ghost text-xs">${job.location}</span>
                        <span class="badge badge-primary badge-outline text-xs">${job.type}</span>
                        <span class="text-green-600 font-bold text-sm">${job.salary}</span>
                    </div>
                    <p class="text-gray-500 text-sm mb-6">${job.desc}</p>
                </div>
                <div class="">
                    <button onclick="updateStatus(${job.id}, 'interview')" class="btn btn-sm flex-1 text-green-500 ${job.status === 'interview' ? 'btn-success' : 'btn-outline'}">Interview</button>
                    <button onclick="updateStatus(${job.id}, 'rejected')" class="btn btn-sm flex-1 text-red-500 ${job.status === 'rejected' ? 'btn-error' : 'btn-outline'}">Rejected</button>
                </div>
            `;
            container.appendChild(card);
        });
    }
    updateDashboard();
}

function updateStatus(id, newStatus) {
    const job = jobs.find(j => j.id === id);
    job.status = (job.status === newStatus) ? 'none' : newStatus;
    renderJobs();
}

function deleteJob(id) {
    jobs = jobs.filter(j => j.id !== id);
    renderJobs();
}

function updateDashboard() {
    document.getElementById('total-count').innerText = jobs.length;
    document.getElementById('interview-count').innerText = jobs.filter(j => j.status === 'interview').length;
    document.getElementById('rejected-count').innerText = jobs.filter(j => j.status === 'rejected').length;
}

function filterJobs(filter) {
    currentFilter = filter;
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('tab-active'));
    document.getElementById(`tab-${filter}`).classList.add('tab-active');
    renderJobs();
}

renderJobs();