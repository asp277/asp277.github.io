const activities = [
  {
    title: "Moffat Distillery",
    tag: "near",
    address: "Hearthlands, Old Carlisle Road, Moffat DG10 9FE",
    distance: "About 3 miles from Auchen Castle",
    time: "10 minutes by car",
    description: "A local whisky and gin stop with tours and tastings. Book ahead if guests want a tasting before or after the wedding stay.",
    link: "https://www.moffatdistillery.com/tours/",
    map: "https://maps.google.com/?q=Moffat+Distillery+DG10+9FE"
  },
  {
    title: "Moffat Museum",
    tag: "near",
    address: "Churchgate, Moffat DG10 9EG",
    distance: "About 2 miles from Auchen Castle",
    time: "5-10 minutes by car",
    description: "A compact local history museum for guests who want a gentle indoor activity in town.",
    link: "https://moffatmuseum.co.uk/planning-your-visit/",
    map: "https://maps.google.com/?q=Moffat+Museum"
  },
  {
    title: "Devil's Beef Tub",
    tag: "near",
    address: "A701 north of Moffat",
    distance: "About 8 miles from Auchen Castle",
    time: "15-20 minutes by car",
    description: "A dramatic hollow in the hills north of Moffat, tied to local border history and scenic viewpoints.",
    link: "https://www.visitscotland.com/info/towns-villages/moffat-p244851",
    map: "https://maps.google.com/?q=Devil%27s+Beef+Tub"
  },
  {
    title: "Grey Mare's Tail Nature Reserve",
    tag: "near",
    address: "Moffat Water Valley",
    distance: "About 17 miles from Auchen Castle",
    time: "30 minutes by car",
    description: "One of Scotland's favorite waterfalls, with a 60m drop, upland walks, and big scenery. Bring sturdy shoes.",
    link: "https://www.nts.org.uk/visit/places/grey-mares-tail",
    map: "https://maps.google.com/?q=Grey+Mare%27s+Tail+Nature+Reserve"
  },
  {
    title: "Drumlanrig Castle",
    tag: "day",
    address: "Thornhill DG3 4AQ",
    distance: "About 29 miles from Auchen Castle",
    time: "45-55 minutes by car",
    description: "A grand castle estate with tours, gardens, tearoom, and grounds. Check opening days before planning around it.",
    link: "https://www.drumlanrigcastle.co.uk/plan-a-visit/",
    map: "https://maps.google.com/?q=Drumlanrig+Castle"
  },
  {
    title: "Caerlaverock Castle",
    tag: "day",
    address: "Castle Road End, Dumfries DG1 4RU",
    distance: "About 32 miles from Auchen Castle",
    time: "50-60 minutes by car",
    description: "A distinctive moated triangular castle managed by Historic Environment Scotland.",
    link: "https://www.historicenvironment.scot/visit-a-place/places/caerlaverock-castle/",
    map: "https://maps.google.com/?q=Caerlaverock+Castle"
  },
  {
    title: "Edinburgh Castle & Royal Mile",
    tag: "edinburgh",
    address: "Castlehill, Edinburgh EH1 2NG",
    distance: "About 50 miles from Auchen Castle",
    time: "1 hour 15 minutes by car",
    description: "The classic first Edinburgh day: castle views, Old Town, closes, shops, cafes, and historic streets.",
    link: "https://www.edinburghcastle.scot/",
    map: "https://maps.google.com/?q=Edinburgh+Castle"
  },
  {
    title: "The Potter Trail",
    tag: "edinburgh",
    address: "4 Greyfriars Place, Edinburgh EH1 2QQ",
    distance: "About 50 miles from Auchen Castle",
    time: "1 hour 15 minutes by car",
    description: "An Edinburgh walking tour for Harry Potter fans, with public and private tour options.",
    link: "https://www.pottertrail.com/",
    map: "https://maps.google.com/?q=4+Greyfriars+Place+Edinburgh"
  },
  {
    title: "National Museum of Scotland",
    tag: "edinburgh",
    address: "Chambers Street, Edinburgh EH1 1JF",
    distance: "About 50 miles from Auchen Castle",
    time: "1 hour 15 minutes by car",
    description: "A strong rainy-day choice with Scottish history, culture, science, design, and family-friendly galleries.",
    link: "https://www.nms.ac.uk/scotland",
    map: "https://maps.google.com/?q=National+Museum+of+Scotland"
  },
  {
    title: "Kelvingrove Art Gallery and Museum",
    tag: "glasgow",
    tags: ["day", "glasgow"],
    address: "Argyle Street, Glasgow G3 8AG",
    distance: "About 56 miles from Auchen Castle",
    time: "1 hour 10 minutes by car",
    description: "A favorite Glasgow museum for art, architecture, history, and an easy city day.",
    link: "https://www.glasgowlife.org.uk/museums/venues/kelvingrove-art-gallery-and-museum",
    map: "https://maps.google.com/?q=Kelvingrove+Art+Gallery+and+Museum"
  },
  {
    title: "Riverside Museum & Tall Ship",
    tag: "glasgow",
    tags: ["day", "glasgow"],
    address: "100 Pointhouse Road, Glasgow G3 8RS",
    distance: "About 57 miles from Auchen Castle",
    time: "1 hour 10-20 minutes by car",
    description: "A striking riverfront transport museum beside the Tall Ship, with vintage cars, trams, trains, and family-friendly exhibits.",
    link: "https://www.glasgowlife.org.uk/museums/venues/riverside-museum",
    map: "https://maps.google.com/?q=Riverside+Museum+Glasgow"
  },
  {
    title: "Glasgow Cathedral & Necropolis",
    tag: "glasgow",
    tags: ["day", "glasgow"],
    address: "Castle Street, Glasgow G4 0QZ",
    distance: "About 54 miles from Auchen Castle",
    time: "1 hour 5-15 minutes by car",
    description: "A memorable historic pairing: the medieval cathedral and the atmospheric hilltop Necropolis with sweeping views over the city.",
    link: "https://www.historicenvironment.scot/visit-a-place/places/glasgow-cathedral/",
    map: "https://maps.google.com/?q=Glasgow+Cathedral+and+Necropolis"
  },
  {
    title: "Glasgow Botanic Gardens",
    tag: "glasgow",
    tags: ["day", "glasgow"],
    address: "730 Great Western Road, Glasgow G12 0UE",
    distance: "About 60 miles from Auchen Castle",
    time: "1 hour 15-25 minutes by car",
    description: "A relaxed West End stop with glasshouses, gardens, and nearby cafes. Good for guests who want a gentler city day.",
    link: "https://www.glasgow.gov.uk/botanicgardens",
    map: "https://maps.google.com/?q=Glasgow+Botanic+Gardens"
  },
  {
    title: "The Clydeside Distillery",
    tag: "glasgow",
    tags: ["day", "glasgow"],
    address: "100 Stobcross Road, Glasgow G3 8QQ",
    distance: "About 57 miles from Auchen Castle",
    time: "1 hour 10-20 minutes by car",
    description: "A whisky distillery on the River Clyde with tours and tastings, easy to combine with Kelvingrove or Riverside Museum.",
    link: "https://www.theclydeside.com/",
    map: "https://maps.google.com/?q=The+Clydeside+Distillery"
  }
];

const calendarEvents = {
  welcome: {
    filename: "sofi-ashton-welcome-dinner.ics",
    title: "Sofi & Ashton Welcome Dinner",
    start: "20270721T180000",
    end: "20270721T210000",
    location: "Auchen Castle, Beattock, Near Moffat, Dumfriesshire DG10 9SH, Scotland",
    description: "Welcome dinner before Sofi and Ashton's wedding. Final details to be confirmed."
  },
  wedding: {
    filename: "sofi-ashton-wedding.ics",
    title: "Sofi & Ashton Wedding",
    start: "20270722T140000",
    end: "20270722T235900",
    location: "Auchen Castle, Beattock, Near Moffat, Dumfriesshire DG10 9SH, Scotland",
    description: "Guest arrival at 1:00 PM. Outdoor ceremony at 2:00 PM, followed by indoor dinner and reception."
  },
  rsvp: {
    filename: "sofi-ashton-rsvp-reminder.ics",
    title: "RSVP Due for Sofi & Ashton's Wedding",
    start: "20270522T160000",
    end: "20270522T161500",
    location: "Online",
    description: "Reminder to submit your RSVP for Sofi and Ashton's wedding by May 22, 2027."
  }
};

const navToggle = document.querySelector("#navToggle");
const mainNav = document.querySelector("#mainNav");
const activityGrid = document.querySelector("#activityGrid");

navToggle?.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

mainNav?.addEventListener("click", () => {
  mainNav.classList.remove("open");
  navToggle.setAttribute("aria-expanded", "false");
});

function renderActivities(filter = "all") {
  if (!activityGrid) return;
  const visible = filter === "all"
    ? activities
    : activities.filter((item) => item.tag === filter || item.tags?.includes(filter));
  activityGrid.innerHTML = visible.map((item) => `
    <article class="activity-card">
      <p class="activity-meta">${item.distance} · ${item.time}</p>
      <h3>${item.title}</h3>
      <p>${item.description}</p>
      <p class="activity-meta">${item.address}</p>
      <div class="link-row">
        <a href="${item.link}" target="_blank" rel="noreferrer">Details</a>
        <a href="${item.map}" target="_blank" rel="noreferrer">Map</a>
      </div>
    </article>
  `).join("");
}

renderActivities();

document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    renderActivities(button.dataset.filter);
  });
});

function formatIcsDate(value) {
  return `${value}Z`;
}

function downloadCalendar(eventData) {
  const body = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Sofi and Ashton Wedding//EN",
    "BEGIN:VEVENT",
    `UID:${eventData.filename}@richards.wedding`,
    `DTSTAMP:${formatIcsDate("20260526T120000")}`,
    `DTSTART:${formatIcsDate(eventData.start)}`,
    `DTEND:${formatIcsDate(eventData.end)}`,
    `SUMMARY:${eventData.title}`,
    `LOCATION:${eventData.location}`,
    `DESCRIPTION:${eventData.description}`,
    "END:VEVENT",
    "END:VCALENDAR"
  ].join("\r\n");

  const blob = new Blob([body], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = eventData.filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

document.querySelectorAll("[data-calendar]").forEach((button) => {
  button.addEventListener("click", () => downloadCalendar(calendarEvents[button.dataset.calendar]));
});
