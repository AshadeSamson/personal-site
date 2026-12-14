document.addEventListener("DOMContentLoaded", function () {
  let e = document.getElementById("projects-slider"),
    t = document.getElementById("prev-btn"),
    n = document.getElementById("next-btn"),
    i = document.getElementById("project-modal"),
    a = document.getElementById("close-modal"),
    s = 0, 
    r = [
      {
        title: "A-CDM",
        subtitle: "Airport Operations & Decision Support Platform",
        gradient: "gradient-blue-purple",
        description:
          "An airport operations and collaborative decision-support platform designed to improve coordination among airport stakeholders through aggregated operational data, enhanced counter-slot management, and actionable analytical insights. Adopted by multiple airport agencies to support informed operational planning and more effective resource utilisation.",
        imageUrl: "./assets/acdm.webp",
        link: "https://a-cdm.mma2.ng",
        features: [
          "Collaborative airport operations and decision support",
          "Dynamic counter-slot allocation and management",
          "Operational data aggregation and analytical insights",
          "Improved flight and resource visibility",
          "Multi-agency operational coordination",
        ],
        tech: [
          "Node.js",
          "TypeScript",
          "PostgreSQL",
          "Prisma",
          "Redis",
          "BullMQ",
        ],
        category: "Professional Project",
      },

      {
        title: "Terapeuta",
        subtitle: "AI-Powered Mental Health Platform",
        gradient: "gradient-blue-purple",
        description:
          "A full-stack digital mental health platform designed to improve access to online therapy and support resources. Features an AI-powered conversational assistant, appointment management, secure user authentication, and integrated payment capabilities, delivering an accessible and engaging user experience.",
        imageUrl: "./assets/terapeuta.webp",
        link: "https://terapeuta-2023.web.app/",
        features: [
          "Secure user authentication and account management",
          "Online therapy appointment scheduling",
          "AI-powered conversational mental health assistant",
          "Personalised user dashboard and experience",
          "Integrated payment processing and Firebase backend",
        ],
        tech: [
          "React",
          "Node.js",
          "TypeScript",
          "Firebase",
          "Azure AI",
          "Stripe",
        ],
        category: "Independent Project",
      },

      {
        title: "DDBlings",
        subtitle: "Jewelry E-commerce Platform",
        gradient: "gradient-orange-pink",
        description:
          "An e-commerce platform developed for a jewelry brand to showcase product collections, manage inventory, and facilitate online purchases. The solution combines an intuitive storefront with product management, secure checkout functionality, and a responsive shopping experience designed to support customer engagement and business growth.",
        imageUrl: "./assets/ddblings.webp",
        link: "https://ddblings.com",
        features: [
          "Product catalogue and inventory management",
          "Responsive storefront and product presentation",
          "Optimised product pages and shopping experience",
          "Payment integration and checkout workflow",
          "E-commerce administration and order management",
        ],
        tech: [
          "PHP",
          "WordPress",
          "WooCommerce",
          "MySQL",
        ],
        category: "Client Project",
      },

      {
        title: "MitXSS",
        subtitle: "Machine Learning-Based XSS Detection Extension",
        gradient: "gradient-green-teal",
        description:
          "A browser security extension developed to identify potentially malicious URLs associated with Cross-Site Scripting (XSS) attacks. Combines machine learning-based URL classification with browser-side functionality to support real-time URL analysis and security awareness.",
        imageUrl: "./assets/mit_xss.webp",
        link: "https://github.com/AshadeSamson/Mechanism-against-XSS",
        features: [
          "Machine learning-based malicious URL classification",
          "Chrome browser extension integration",
          "Real-time URL analysis and threat notifications",
          "Python-based model development and processing",
          "TypeScript browser-side detection logic",
        ],
        tech: [
          "TypeScript",
          "Python",
          "Machine Learning",
          "Web Extensions",
        ],
        category: "Independent Project",
      },

      {
        title: "LeadResources",
        subtitle: "Corporate Business Website",
        gradient: "gradient-green-teal",
        description:
          "A corporate website developed to strengthen LeadResources' digital presence and communicate its services effectively to prospective clients. Built with a focus on responsive design, performance, search engine visibility, and clear service presentation to support business engagement and lead generation.",
        imageUrl: "./assets/leadresources.webp",
        link: "https://leadresources.com.ng/",
        features: [
          "Responsive corporate website architecture",
          "Structured service and business information",
          "Search engine optimisation and discoverability",
          "Conversion-focused content and call-to-action sections",
          "Performance optimisation and maintainable implementation",
        ],
        tech: [
          "PHP",
          "JavaScript",
          "HTML5",
          "CSS3",
          "MySQL",
        ],
        category: "Client Project",
      },
    ];

  function o(e, t) {
    Object.assign(e.style, {
      width: t ? "18px" : "6px",
      height: "6px",
      borderRadius: "999px",
      background: t ? "var(--orange, #65a30d)" : "rgba(255,255,255,0.18)",
      border: "none",
      cursor: "pointer",
      padding: "0",
      transition: "all 0.3s ease",
      outline: "none",
    });
  }
  function l() {
    let i = document.querySelector(".projects-wrapper"),
      a = document.querySelectorAll(".project-card"),
      l = a[s];
    (l &&
      i &&
      i.scrollTo({
        left: l.offsetLeft - (i.offsetWidth - l.offsetWidth) / 2,
        behavior: "smooth",
      }),
      [...e.children].forEach((e, t) => e.classList.toggle("active", t === s)),
      (t.style.opacity = 0 === s ? "0.3" : "1"),
      (t.style.pointerEvents = 0 === s ? "none" : "auto"),
      (n.style.opacity = s === r.length - 1 ? "0.3" : "1"),
      (n.style.pointerEvents = s === r.length - 1 ? "none" : "auto"),
      (function e() {
        let t = document.getElementById("project-dots");
        t && [...t.children].forEach((e, t) => o(e, t === s));
      })());
  }
  (n.addEventListener("click", () => {
    s < r.length - 1 && (s++, l());
  }),
    t.addEventListener("click", () => {
      s > 0 && (s--, l());
    }),
    document.addEventListener("keydown", (e) => {
      if ("ArrowRight" === e.key && s < r.length - 1) s++;
      else {
        if ("ArrowLeft" !== e.key || !(s > 0)) return;
        s--;
      }
      l();
    }));
  let c = 0,
    d = document.querySelector(".projects-wrapper");
  (d &&
    (d.addEventListener(
      "touchstart",
      (e) => {
        c = e.changedTouches[0].screenX;
      },
      { passive: !0 },
    ),
    d.addEventListener(
      "touchend",
      (e) => {
        let t = c - e.changedTouches[0].screenX;
        Math.abs(t) > 50 &&
          (t > 0 && s < r.length - 1 ? s++ : t < 0 && s > 0 && s--, l());
      },
      { passive: !0 },
    )),
    a.addEventListener("click", () => i.classList.add("hidden")),
    i.addEventListener("click", (e) => {
      e.target === i && i.classList.add("hidden");
    }),
    document.addEventListener("keydown", (e) => {
      "Escape" !== e.key ||
        i.classList.contains("hidden") ||
        i.classList.add("hidden");
    }),
    (e.innerHTML = ""),
    r.forEach((t, n) => {
      let a = document.createElement("div");
      ((a.className = `project-card ${t.gradient}`),
        a.setAttribute("data-index", n),
        (a.innerHTML = `
        <div class="project-body">
          <button class="view-project">↗ Open</button>
          <h3>${t.title}</h3>
          <p>${t.subtitle}</p>
          <div class="tech-tags">
            ${t.tech.map((e) => `<span class="tech-tag">${e}</span>`).join("")}
          </div>
        </div>
      `),
        a.addEventListener("click", () =>
          (function e(t) {
            let n = r[t];
            ((document.getElementById("modal-title").textContent = n.title),
              (document.getElementById("modal-subtitle").textContent =
                n.subtitle),
              (document.getElementById("modal-content").innerHTML = `
      <div>
        <h4>About This Project</h4>
        <p>${n.description}</p>
        <h4 style="margin-top:1.25rem;">Key Features</h4>
        <ul>${n.features.map((e) => `<li>${e}</li>`).join("")}</ul>
        <p class="live-link">Live Demo <a href="${n.link}" target="_blank" rel="noopener noreferrer" class="project-live-link">Open ↗</a></p>
      </div>
      <div class="modal-image">
        <img class="project-screenshot" src="${n.imageUrl}" alt="${n.title}" loading="lazy" />
      </div>
    `),
              (document.getElementById("modal-tech-tags").innerHTML = n.tech
                .map((e) => `<span class="tech-tag">${e}</span>`)
                .join("")),
              i.classList.remove("hidden"));
          })(n),
        ),
        e.appendChild(a));
    }),
    (function e() {
      let t = document.getElementById("project-dots");
      if (!t) {
        (((t = document.createElement("div")).id = "project-dots"),
          Object.assign(t.style, {
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "6px",
            marginTop: "1.1rem",
          }));
        let n = document.querySelector(".projects-wrapper");
        n && n.parentNode && n.parentNode.insertBefore(t, n.nextSibling);
      }
      ((t.innerHTML = ""),
        r.forEach((e, n) => {
          let i = document.createElement("button");
          (i.setAttribute("aria-label", `Go to project ${n + 1}`),
            o(i, n === s),
            i.addEventListener("click", () => {
              ((s = n), l());
            }),
            t.appendChild(i));
        }));
    })(),
    l());
});
