const socialProfiles = [
  { name: "Instagram", url: "https://www.instagram.com/aravind_lucky13/", className: "social-instagram" },
  { name: "YouTube", url: "https://youtube.com/@ai_beast-qe4pc?si=6TP79fuoLQa3M_9g", className: "social-youtube" },
  { name: "GitHub", url: "https://github.com/Aravind0413", className: "social-github" },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/bhuvanagiri-aravind-734041239/", className: "social-linkedin" }
];

const socialMarks = {
  Instagram: '<defs><linearGradient id="instagram-gradient" x1="3" y1="21" x2="21" y2="3"><stop stop-color="#feda75"></stop><stop offset=".35" stop-color="#fa7e1e"></stop><stop offset=".62" stop-color="#d62976"></stop><stop offset="1" stop-color="#4f5bd5"></stop></linearGradient></defs><rect x="3.25" y="3.25" width="17.5" height="17.5" rx="5.2" stroke="url(#instagram-gradient)" stroke-width="2"></rect><circle cx="12" cy="12" r="4.1" stroke="url(#instagram-gradient)" stroke-width="2"></circle><circle cx="17.8" cy="6.4" r="1.2" fill="#d62976" stroke="none"></circle>',
  YouTube: '<rect x="3" y="5.5" width="18" height="13" rx="4" fill="#fff" stroke="none"></rect><path d="m10.2 8.8 5.2 3.2-5.2 3.2z" fill="#ff0033" stroke="none"></path>',
  GitHub: '<path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.53v-1.88c-3.1.67-3.75-1.31-3.75-1.31-.49-1.28-1.24-1.63-1.24-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1.01 1.71 2.63 1.22 3.27.93.1-.72.4-1.21.71-1.49-2.48-.29-5.08-1.23-5.08-5.49 0-1.21.43-2.21 1.15-2.99-.12-.29-.5-1.43.11-2.99 0 0 .93-.3 3.07 1.15a10.65 10.65 0 0 1 5.58 0c2.13-1.45 3.06-1.15 3.06-1.15.61 1.56.23 2.7.12 2.99.72.78 1.15 1.78 1.15 2.99 0 4.27-2.61 5.2-5.1 5.47.4.35.76 1.03.76 2.07v3.06c0 .3.2.64.77.53A11.1 11.1 0 0 0 12 .9Z" fill="currentColor" stroke="none"></path>',
  LinkedIn: '<path d="M6.2 9.4h2.7v8.5H6.2zm1.35-4.1a1.57 1.57 0 1 1 0 3.14 1.57 1.57 0 0 1 0-3.14Zm3.1 4.1h2.6v1.16h.04a2.85 2.85 0 0 1 2.57-1.42c2.75 0 3.26 1.8 3.26 4.13v4.63h-2.7v-4.1c0-.98-.02-2.23-1.36-2.23-1.36 0-1.57 1.06-1.57 2.16v4.17h-2.7z" fill="#fff" stroke="none"></path>'
};

const skillGroups = [
  {
    title: "Programming",
    skills: [
      { label: "Python", icon: "python", mark: '<svg class="skill-mark-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M11.8 2.5c-4 0-4.2 1.8-4.2 3.3v2.1h4.3v1.3H5.8c-2.2 0-3.6 1.3-3.6 3.8s1.2 3.8 3.6 3.8h2v-2.2c0-2.1 1.8-3.9 4-3.9h4.1c1.3 0 2.4-1.1 2.4-2.4V5.8c0-2-1.7-3.3-6.5-3.3Zm-2.4 2a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8Z" fill="#3776ab"></path><path d="M12.2 21.5c4 0 4.2-1.8 4.2-3.3v-2.1h-4.3v-1.3h6.1c2.2 0 3.6-1.3 3.6-3.8s-1.2-3.8-3.6-3.8h-2v2.2c0 2.1-1.8 3.9-4 3.9H8.1c-1.3 0-2.4 1.1-2.4 2.4v2.5c0 2 1.7 3.3 6.5 3.3Zm2.4-2a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8Z" fill="#ffd343"></path></svg>' },
      { label: "Java", icon: "java", mark: '<svg class="skill-mark-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3c2 1.5-2 2.2 0 3.7M13 2c2 1.7-2 2.6 0 4.3" fill="none" stroke="#e76f00" stroke-width="1.4" stroke-linecap="round"></path><path d="M5 10c0 2 2.5 3.2 7 3.2s7-1.2 7-3.2" fill="none" stroke="#5382a1" stroke-width="1.5"></path><path d="M5 10v5.5c0 1.7 3.1 2.7 7 2.7s7-1 7-2.7V10" fill="none" stroke="#5382a1" stroke-width="1.5"></path><path d="M8 20c2.4 1 7.4 1 9.5-.2M6 18.5c-.8.8-.3 1.5 1.2 1.8" fill="none" stroke="#e76f00" stroke-width="1.3" stroke-linecap="round"></path></svg>' },
      { label: "Kotlin", icon: "kotlin", mark: '<svg class="skill-mark-svg" viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="kotlin-gradient" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#f88909"></stop><stop offset=".48" stop-color="#d44688"></stop><stop offset="1" stop-color="#7f52ff"></stop></linearGradient></defs><path d="M4 3h5v6.2L15 3h6l-8.2 8.3L21 21h-6l-6-6.2V21H4z" fill="url(#kotlin-gradient)"></path></svg>' }
    ]
  },
  {
    title: "Web",
    skills: [
      { label: "HTML", icon: "html", mark: '<svg class="skill-mark-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="m4 3 1.5 17L12 22l6.5-2L20 3H4Z" fill="#e44d26"></path><path d="M12 5H6.5l.3 3H12v3H7l.7 7 4.3 1.3V16l-2.1-.6-.2-2.4H12v-3H9.5l-.2-2H12V5Z" fill="#f16529"></path><path d="M12 5h5.5l-.3 3H12v3h4.7l-.7 7-4 1.3V16l2-.6.2-2.4H12v-3h2.5l.2-2H12V5Z" fill="#fff"></path></svg>' },
      { label: "CSS", icon: "css", mark: '<svg class="skill-mark-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="m4 3 1.5 17L12 22l6.5-2L20 3H4Z" fill="#1572b6"></path><path d="M12 5H6.5l.3 3H12v3H7l.7 7 4.3 1.3V16l-2.1-.6-.2-2.4H12v-3H9.5l-.2-2H12V5Z" fill="#33a9dc"></path><path d="M12 5h5.5l-.3 3H12v3h4.7l-.7 7-4 1.3V16l2-.6.2-2.4H12v-3h2.5l.2-2H12V5Z" fill="#fff"></path></svg>' },
      { label: "JavaScript", icon: "javascript", mark: '<svg class="skill-mark-svg" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2" fill="#f7df1e"></rect><path d="M12.1 17.3c.4.7.9 1 1.8 1 .8 0 1.3-.4 1.3-1 0-.7-.5-.9-1.4-1.3l-.5-.2c-1.5-.7-2.5-1.5-2.5-3.2 0-1.6 1.2-2.8 3.1-2.8 1.4 0 2.4.5 3.1 1.8l-1.7 1.1c-.4-.7-.8-.9-1.4-.9-.6 0-1 .4-1 .9 0 .6.4.9 1.2 1.2l.5.2c1.8.8 2.8 1.5 2.8 3.3 0 1.9-1.5 3-3.5 3-1.9 0-3.1-.9-3.7-2.2l1.9-.9Zm-6.6.2c.3.5.6.9 1.3.9.6 0 .9-.2.9-1.1v-5.3H10v5.3c0 2.2-1.3 3.2-3.1 3.2-1.6 0-2.6-.8-3.1-1.9l1.7-1.1Z" fill="#292929"></path></svg>' },
      { label: "React.js", icon: "react", mark: '<svg class="skill-mark-svg" viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="#61dafb" stroke-width="1.2"><ellipse cx="12" cy="12" rx="9.2" ry="3.6"></ellipse><ellipse cx="12" cy="12" rx="9.2" ry="3.6" transform="rotate(60 12 12)"></ellipse><ellipse cx="12" cy="12" rx="9.2" ry="3.6" transform="rotate(120 12 12)"></ellipse></g><circle cx="12" cy="12" r="1.55" fill="#61dafb"></circle></svg>' }
    ]
  },
  {
    title: "Cloud",
    skills: [
      { label: "Microsoft Azure", icon: "microsoft-azure", mark: '<svg class="skill-mark-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.2 2.4 4 19.8h5.1l5.4-9.5 3.8 6.7h-4.2l-2 3.4h8.8z" fill="#0078d4"></path><path d="m7.3 18.2 2.1-3.6 2 3.6z" fill="#50e6ff"></path></svg>' }
    ]
  },
  {
    title: "Framework",
    skills: [{ label: ".NET", icon: "dotnet", mark: '<svg class="skill-mark-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6.5 9.5 3 16 6.5v7L9.5 17 3 13.5v-7Z" fill="none" stroke="#512bd4" stroke-width="2"></path><path d="m16 7 5 2.8v5.8l-5 2.8" fill="none" stroke="#512bd4" stroke-width="2"></path><circle cx="6.3" cy="19.2" r="1.2" fill="#512bd4"></circle></svg>' }]
  },
  {
    title: "Apps",
    skills: [
      { label: "Android Studio", icon: "android", mark: '<svg class="skill-mark-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 9.2a5 5 0 0 1 10 0v2.9H7z" fill="#3ddc84"></path><path d="m8.8 5-1.4-2m9.8 2 1.4-2" fill="none" stroke="#3ddc84" stroke-width="1.4" stroke-linecap="round"></path><circle cx="10" cy="8.1" r=".55" fill="#fff"></circle><circle cx="14" cy="8.1" r=".55" fill="#fff"></circle><path d="M4.8 20.5 12 3.5l7.2 17m-11.6-6.3h8.8" fill="none" stroke="#3f6551" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"></path><circle cx="12" cy="4.8" r=".8" fill="#c59c4c"></circle></svg>' }
    ]
  },
  {
    title: "Databases",
    skills: [
      { label: "DBMS", icon: "dbms", mark: '<svg class="skill-mark-svg" viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="5" rx="7" ry="2.8" fill="none" stroke="#4d7660" stroke-width="1.7"></ellipse><path d="M5 5v13c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8V5M5 11.5c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8" fill="none" stroke="#4d7660" stroke-width="1.7"></path></svg>' },
      { label: "MongoDB", icon: "mongodb", mark: '<svg class="skill-mark-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5c-2.9 4-5.1 7-4.6 10.7.3 2.5 2 4.1 4 4.8V22h1.3v-4c2-.7 3.5-2.4 3.7-4.8.4-3.8-1.8-6.8-4.4-10.7Z" fill="#47a248"></path><path d="M12.1 7v12" stroke="#e9f4e7" stroke-width=".9"></path></svg>' },
      { label: "Firebase", icon: "firebase", mark: '<svg class="skill-mark-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.2 2.3c-.4-.5-1.1-.4-1.4.2L3.6 13.3c-.4.9.3 1.8 1.3 1.8h2.8l-.3 5.4c-.1.9.9 1.4 1.6.8l10.6-9.5c.5-.5.3-1.4-.3-1.6l-3.5-1.2-3-7.1c-.3-.7-1.3-.7-1.6 0l-2 4.5z" fill="#f4a900"></path><path d="m10.7 7.5-4 7.6 4.6-.7z" fill="#e87500"></path></svg>' }
    ]
  },
  {
    title: "Operating Systems",
    skills: [
      { label: "Windows", icon: "windows", mark: '<svg class="skill-mark-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="m3 5 8-1.1v7H3V5Zm10-1.4L21 2.5v8.4h-8V3.6ZM3 13h8v7L3 18.9V13Zm10 0h8v8.5L13 20.4V13Z" fill="#4b91e2"></path></svg>' },
      { label: "Linux", icon: "linux", mark: '<svg class="skill-mark-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5c-3 0-4.4 2.6-4.4 5.5v2.2c-1.5 1.2-2.4 3-2.4 5.1 0 1.4.6 2.2 1.5 2.2.7 0 1.2-.5 1.5-1.3h7.6c.3.8.8 1.3 1.5 1.3.9 0 1.5-.8 1.5-2.2 0-2.1-.9-3.9-2.4-5.1V8c0-2.9-1.4-5.5-4.4-5.5Z" fill="#303b35"></path><circle cx="10" cy="7.5" r=".7" fill="#fff"></circle><circle cx="14" cy="7.5" r=".7" fill="#fff"></circle><path d="m11 9 1 1 1-1" fill="none" stroke="#f1c75b" stroke-width=".8" stroke-linecap="round"></path><path d="M6.9 18.2 5.8 20m11.3-1.8 1.1 1.8" stroke="#303b35" stroke-width="1.5" stroke-linecap="round"></path></svg>' },
      { label: "macOS", icon: "macos", mark: '<svg class="skill-mark-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M16.8 12.8c0-2.1 1.7-3.1 1.8-3.2a4 4 0 0 0-3.2-1.7c-1.3-.1-2.5.8-3.2.8s-1.7-.8-2.8-.8a4.2 4.2 0 0 0-3.6 2.2c-1.5 2.6-.4 6.5 1.1 8.7.7 1.1 1.5 2.3 2.6 2.2 1-.1 1.4-.7 2.7-.7s1.7.7 2.8.7c1.2 0 1.9-1.1 2.6-2.2a9.8 9.8 0 0 0 1.2-2.5 3.8 3.8 0 0 1-2-3.5ZM14.7 6.5a3.9 3.9 0 0 0 .9-2.8 4 4 0 0 0-2.6 1.3 3.7 3.7 0 0 0-.9 2.7 3.4 3.4 0 0 0 2.6-1.2Z" fill="#404c44"></path></svg>' }
    ]
  },
  {
    title: "Mapping",
    skills: [
      { label: "Fusion X", icon: "fusion-x", mark: '<svg class="skill-mark-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3.5h14v3.6H9v3.1h8v3.5H9v6.8H5z" fill="#536c58"></path><path d="m14.3 14.6 3.2 3.2m0-3.2-3.2 3.2" fill="none" stroke="#bd9860" stroke-width="1.6" stroke-linecap="round"></path></svg>' },
      { label: "Quip", icon: "quip", mark: '<svg class="skill-mark-svg" viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="quip-gradient" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ff926f"></stop><stop offset="1" stop-color="#ed4c38"></stop></linearGradient></defs><path d="M5.2 3.5h13.6A2.7 2.7 0 0 1 21.5 6v8.7a2.8 2.8 0 0 1-2.8 2.8h-7.2l-5.9 4v-4A2.9 2.9 0 0 1 3 14.7V6a2.5 2.5 0 0 1 2.2-2.5Z" fill="url(#quip-gradient)" stroke="#df4b38" stroke-width=".55"></path><path d="M7.4 8h9.2M7.4 11h9.2M7.4 14h6.1" fill="none" stroke="#fff" stroke-width="1.45" stroke-linecap="round"></path></svg>' },
      { label: "Apple Maps", icon: "apple-maps", mark: '<svg class="skill-mark-svg apple-maps-mark" viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="maps-base" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fff"></stop><stop offset="1" stop-color="#cfe8ff"></stop></linearGradient><linearGradient id="maps-shine" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff" stop-opacity=".85"></stop><stop offset="1" stop-color="#fff" stop-opacity="0"></stop></linearGradient></defs><rect x="1" y="1" width="22" height="22" rx="6" fill="url(#maps-base)" stroke="#fff"></rect><path d="m3 6 5.4-1.7 5.7 1.6L21 4v14l-6.9 2-5.7-1.7L3 20z" fill="#f9fcff"></path><path d="m3.8 6.6 4.2-1.3v12.8l-4.2 1.2zm7.1.1 2.8.8v12.7l-2.8-.8z" fill="#8ad1a9"></path><path d="M4.3 14.5c2.4-3.2 4 2.2 7-1.3 2-2.4 4.1-2.2 7.6-.1" fill="none" stroke="#f3c84b" stroke-width="2.2" stroke-linecap="round"></path><path d="M4.2 16.3c2.8-2.1 4.1 1.4 7.1-1.8 1.9-2 4-1.6 6.4-.2" fill="none" stroke="#1684f8" stroke-width="1.1" stroke-linecap="round"></path><path d="M12.1 8.5c0-2.1 1.6-3.5 3.4-3.5 1.9 0 3.4 1.4 3.4 3.5 0 2.5-3.4 5.8-3.4 5.8s-3.4-3.3-3.4-5.8" fill="#1478f8" stroke="#fff" stroke-width=".65"></path><path d="M2.2 3.5Q3 1.8 5 1.5h12q3.8 0 5 3.4c-3.8-2.4-13.1-2.1-19.8 2z" fill="url(#maps-shine)"></path></svg>' }
    ]
  }
];

function renderSocials() {
  const container = document.getElementById("hero-socials");
  container.innerHTML = socialProfiles.map(function (profile) {
    return '<a class="floating-social ' + profile.className + '" href="' + profile.url + '" target="_blank" rel="noopener noreferrer" aria-label="Bhuvanagiri Aravind on ' + profile.name + '" title="' + profile.name + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + socialMarks[profile.name] + '</svg></a>';
  }).join("");
}

function renderSkills() {
  const container = document.getElementById("skill-groups");
  container.innerHTML = skillGroups.map(function (group) {
    const chips = group.skills.map(function (skill) {
      return '<span class="skill-chip"><span class="skill-icon skill-' + skill.icon + '" aria-hidden="true">' + skill.mark + '</span>' + skill.label + '</span>';
    }).join("");
    return '<section class="skill-group"><h3>' + group.title + '</h3><div class="skill-chip-list">' + chips + '</div></section>';
  }).join("");
}

function initMedia() {
  const video = document.querySelector(".scene-video");
  const portrait = document.querySelector(".portrait img");
  const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (video) {
    if (motionPreference.matches) {
      video.pause();
      video.hidden = true;
    } else {
      video.play().catch(function () {});
    }
    video.addEventListener("error", function () {
      video.hidden = true;
    });
    motionPreference.addEventListener("change", function (event) {
      if (event.matches) {
        video.pause();
        video.hidden = true;
      } else {
        video.hidden = false;
        video.play().catch(function () {});
      }
    });
  }

  if (portrait) {
    portrait.addEventListener("error", function () {
      portrait.hidden = true;
      portrait.parentElement.setAttribute("data-image-error", "true");
    });
  }
}

renderSocials();
renderSkills();
initMedia();
