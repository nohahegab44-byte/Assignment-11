 //================================= sidebar mobile ===================================
 const toggleBtn = document.getElementById("sidebar-toggle");
 const sidebar = document.getElementById("sidebar");

  toggleBtn.addEventListener("click", (e) => {
     e.stopPropagation(); // stop body click
    sidebar.classList.toggle("sidebar-open")
  });
// -------------------- when click on body close sidebar --------------------------

  //if click out sidebar close sidebar
 document.addEventListener("click" ,(e) =>{
    //check if click on sidebar (true) out
  if (sidebar.contains(e.target)) return;
    //if false close sidebar
  sidebar.classList.remove("sidebar-open")
})
//=============================== show data sections ================================

// all links
const navLinks = document.querySelectorAll('.nav-link');

// all sections
const sections = document.querySelectorAll('.app-section');

navLinks.forEach(link =>{
    link.addEventListener("click" , ()=>{
       
        const dataSection = link.getAttribute("data-section");

        sections.forEach(section =>{
            if (section.getAttribute("data-section") === dataSection){
                section.style.display = "block"; //show section 
            }else{
                section.style.display = "none"; //hide section
            }
        })
    })
})
//=============================================== section ( to day in space ) ==========================================
getApod();
const API_KEY = "vthfaCsJf6Lexd3NvzqJkcZWAZm19ai3iD2QgQR6"; 
let apod;

function getApod() {
  let myHttp = new XMLHttpRequest();
  myHttp.open(
    "GET",
    `https://api.nasa.gov/planetary/apod?api_key=vthfaCsJf6Lexd3NvzqJkcZWAZm19ai3iD2QgQR6`
  );

  myHttp.responseType = "json";
  myHttp.send();

  myHttp.addEventListener("load", function () {
    if (myHttp.status >= 200 && myHttp.status < 300) {
      apod = myHttp.response;

     displaydata()
    }
  });
}

//-------------------------------------------- update current date ------------------------------------------------------
const todayApodBtn = document.getElementById("today-apod-btn");
const apodDateInput = document.getElementById("apod-date-input");
const dateSpan = apodDateInput.nextElementSibling; // the span next element (Dec 17, 2025)in html
const apodDateDetail = document.getElementById("apod-date-detail")
const apodDateInfo = document.getElementById("apod-date-info")
const apodDateElem = document.getElementById("apod-date");
let today;

todayApodBtn.addEventListener("click", () => {
   today =  apod.date;
  // update date 
  dateSpan.textContent = today;
  apodDateDetail.textContent =  today;
  apodDateInfo.textContent = today;
   apodDateElem.textContent = `Astronomy Picture of the Day - ${today}`;

  localStorage.setItem("apodTodayDate", today);
 

})

//---------------------------------------------- today image ------------------------------------------------
let apodImage = document.getElementById("apod-image");
let apodLoading = document.getElementById("apod-loading")

function displaydata(){
     if (apod) {
      let todayImage = apod.url;
      apodImage.src = todayImage;
     } else{
       apodImage.parentElement.remove();
      apodLoading.style.display = "block";
     }
}
//------------------------------------------- zoom image btn ------------------------------------------------
let fullResBtn = document.getElementById("fullResBtn");
    fullResBtn.addEventListener("click",  () =>{
    window.open(apod.url);
    })

//======================================== section launches =================================================
let launches = [];

function getUpcomingLaunches() {
  fetch("https://ll.thespacedevs.com/2.3.0/launches/upcoming/?limit=10")
    .then(response => response.json())//transfare response from text to object //=> arrow function
    .then(data => {
      launches = data.results; //save data in variable
  
      getLaunch(); 
      getLaunchGrid()
    })
   
}
//call function before html loaded
document.addEventListener("DOMContentLoaded", getUpcomingLaunches);


function getLaunch() {
  
  let launch = launches[0]; // first index in array
  if (!launch) return; //if no data =>stop function

  /* ---------- IMAGE ---------- */
  let imageDiv = document.getElementById("icon-image");//div parent
  imageDiv.innerHTML = "";//child empty

  if (launch.image && launch.image.image_url) {
    const img = document.createElement("img");
    img.src = launch.image.image_url;
    img.alt = launch.name;
    img.className = "max-w-full max-h-full object-contain";
    imageDiv.appendChild(img);//add img as child in div parent
  } else {
    imageDiv.innerHTML = `
      <i class="fas fa-rocket text-9xl text-slate-700/50"></i> 
    `;
  }

  /* ---------- DATE & TIME ---------- */
  let dateEl = document.getElementById("date-launch");
  let timeEl = document.getElementById("time-launch");
  let locationEl = document.getElementById("location");
  let countryEl = document.getElementById("country-launch");
  

  let launchDate = new Date(launch.net);//transform date from string to object
  
  //show date as December 26, 2025
  dateEl.textContent = launchDate.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  //show time as 11:26 PM UTC
  timeEl.textContent =
    launchDate.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "UTC",
    }) + " UTC";

  locationEl.textContent =
    launch.pad?.name ?? "Unknown Location"; //?. = Optional Chaining - if not exist 

  countryEl.textContent =
    launch.pad?.location?.country_code ?? "N/A";
}


//grid cards
function getLaunchGrid() {
  const grid = document.getElementById("launches-grid");
  grid.innerHTML = ""; 

  for (let i = 1; i < launches.length; i++) {
    let launch = launches[i];
    let launchDate = new Date(launch.net);

    let todaydate = launchDate.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

    let time =
      launchDate.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        timeZone: "UTC",
      }) + " UTC";

    let location = launch.pad?.name ?? "Unknown Location";
    let country = launch.pad?.location?.country_code ?? "N/A";
    let image = launch.image?.image_url ?? "https://via.placeholder.com/150";
    let name = launch.name ?? "Unknown Launch";
    let provider = launch.launch_service_provider?.name ?? "Unknown";

    grid.innerHTML += `
      <div class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer">
        <div class="relative h-48 bg-slate-900/50 flex items-center justify-center">
          <img src="${image}" alt="${name}" class="max-h-full object-contain"/>
          <div class="absolute top-3 right-3">
            <span class="px-3 py-1 bg-green-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold">
              ${launch.status?.abbrev ?? "TBD"}
            </span>
          </div>
        </div>

        <div class="p-5">
          <div class="mb-3">
            <h4 class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors">
              ${name}
            </h4>
            <p class="text-sm text-slate-400 flex items-center gap-2">
              <i class="fas fa-building text-xs"></i>
              ${provider}
            </p>
          </div>

          <div class="space-y-2 mb-4">
            <div class="flex items-center gap-2 text-sm">
              <i class="fas fa-calendar text-slate-500 w-4"></i>
              <span class="text-slate-300">${todaydate}</span>
            </div>

            <div class="flex items-center gap-2 text-sm">
              <i class="fas fa-clock text-slate-500 w-4"></i>
              <span class="text-slate-300">${time}</span>
            </div>

            <div class="flex items-center gap-2 text-sm">
              <i class="fas fa-rocket text-slate-500 w-4"></i>
              <span class="text-slate-300">${location}</span>
            </div>

            <div class="flex items-center gap-2 text-sm">
              <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
              <span class="text-slate-300 line-clamp-1">${country}</span>
            </div>
          </div>

          <div class="flex items-center gap-2 pt-4 border-t border-slate-700">
            <button class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold">
              Details
            </button>
            <button class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors">
              <i class="far fa-heart"></i>
            </button>
          </div>
        </div>
      </div>
    `;
  }
}
//=============================================== section planets ======================================================
let planetsData = [];//empty array to save data from api

async function getPlanets() {
  try {
    const response = await fetch("https://solar-system-opendata-proxy.vercel.app/api/planets");
    if (response.ok){

    const data = await response.json();

    // planet array
    const allBodies = data.bodies; 

    // filter (only planets)
    planetsData = allBodies.filter(body => body.isPlanet);

    displayPlanetsGrid(planetsData);
    }
  } catch (error) {
    console.error("Error fetching planets:", error);
  }
}
//show data
function displayPlanetsGrid(planets) {
  const grid = document.getElementById("planets-grid");
  grid.innerHTML = "";//في كل مره هنفضي الداتاعشان نحط داتا لكوكب تاني 

  planets.forEach(planet => {
    const card = document.createElement("div");//create div to have all data to show 
    card.className = "planet-card bg-slate-800/50 border border-slate-700 rounded-2xl p-4 cursor-pointer group";
    card.dataset.planetId = planet.id;//get id for each planet

    card.innerHTML = `
      <div class="relative mb-3 h-24 flex items-center justify-center">
        <img src="${planet.image}" alt="${planet.name}" class="w-20 h-20 object-contain group-hover:scale-110 transition-transform" />
      </div>
      <h4 class="font-semibold text-center text-sm">${planet.name}</h4>
      <p class="text-xs text-slate-400 text-center">${planet.semimajorAxis} AU</p>
    `;

    card.addEventListener("click", () => showPlanetDetails(planet));
    grid.appendChild(card);
  });
}
//get data
function showPlanetDetails(planet) {
  document.getElementById("planet-detail-image").src = planet.image;
  document.getElementById("planet-detail-name").textContent = planet.name;
  document.getElementById("planet-detail-description").textContent = planet.description ;
  document.getElementById("planet-distance").textContent = planet.semimajorAxis ;
  document.getElementById("planet-radius").textContent = planet.meanRadius ;
  document.getElementById("planet-mass").textContent = planet.mass ? `${planet.mass.massValue} × 10^${planet.mass.massExponent} kg` : " ";
  document.getElementById("planet-density").textContent = planet.density ;
  document.getElementById("planet-orbital-period").textContent = planet.sideralOrbit;
  document.getElementById("planet-rotation").textContent = planet.sideralRotation ;
  document.getElementById("planet-moons").textContent = planet.moons?.length ?? "0";
  document.getElementById("planet-gravity").textContent = planet.gravity ;
}
//show fun before html loaded
document.addEventListener("DOMContentLoaded", getPlanets);
