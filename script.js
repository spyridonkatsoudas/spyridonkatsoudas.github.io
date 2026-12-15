/* Spyridon Katsoudas, personal academic site */
(function () {
  "use strict";

  const ME = /^(S\. ?C?\.? ?Katsoudas|S\. Katsoudas)$/;

  /* ------------------------------------------------------------------
     Project galleries
     ------------------------------------------------------------------ */
  const PROJECTS = {
    aaa: {
      title: "How aneurysm shape drives wall shear stress",
      papers: "Physics of Fluids 38(3), 2026; Cardiovascular Engineering and Technology, 2026",
      figures: [
        ["assets/images/pof_streamlines.webp", "Systolic velocity streamlines in a patient-specific aneurysm, showing a large recirculating vortex in the sac."],
        ["assets/images/pof_tawss.webp", "Time-averaged wall shear stress (TAWSS) on the same aneurysm."],
        ["assets/images/pof_lnh_systole.webp", "Local normalised helicity (LNH) at peak systole: counter-rotating helical structures."],
        ["assets/images/pof_heatmaps.webp", "Correlations between geometric descriptors (diameter, curvature, torsion) and TAWSS, OSI and RRT."],
        ["assets/images/pof_multiscale_model.webp", "Boundary conditions: measured inflow waveform Q(t) at the inlet and three-element Windkessel (RCR) outlets."],
        ["assets/images/cvet_workflow.webp", "Workflow from 3D reconstruction and 0D–1D modelling to the SimVascular solver and ParaView."],
        ["assets/images/cvet_aortas_comparison.webp", "Reconstructed patient-specific abdominal aortas from the cohort."]
      ]
    },
    topology: {
      title: "Wall shear stress topology and thrombus growth",
      papers: "Politecnico di Torino collaboration; FLOW 2026, Third Congress of Greek Mathematicians, IOCMA 2026",
      figures: [
        ["assets/images/topo_fixed_points.webp", "Fixed points of the wall shear stress vector field on three aneurysms (front and back), over TAWSS."],
        ["assets/images/topo_tawss_osi.webp", "TAWSS and oscillatory shear index (OSI) on the three aneurysms."],
        ["assets/images/topo_rrt_tsvi.webp", "Relative residence time (RRT) and Topological Shear Variation Index (TSVI)."],
        ["assets/images/topo_growth.webp", "Local intraluminal thrombus growth rate G (mm/month) mapped onto the sac."],
        ["assets/images/topo_3aortas.webp", "The three aneurysm geometries: B2-P1, B2-P6 and B2-P7."],
        ["assets/animations/aaa_hemodynamics_loop.webp", "Wall shear stress vectors through the cardiac cycle, drawn with line integral convolution."]
      ]
    },
    evar: {
      title: "Blood flow after endovascular aneurysm repair",
      papers: "Mathematics 13(9), 2025; Journal of Clinical Medicine 15(5), 2026",
      figures: [
        ["assets/images/evar_3d_wss.webp", "TAWSS after fenestrated (A) and branched (B) repair, with the SMA and renal branches."],
        ["assets/images/evar_3d_flow.webp", "Velocity at peak systole in the aorta and its visceral and renal branches."],
        ["assets/images/evar_stenotic_bifurcation.webp", "Velocity and streamlines in a stenotic bifurcation model."]
      ]
    },
    ml: {
      title: "Neural networks for pulsatile flow in stenotic arteries",
      papers: "Meccanica 61, 93 (2026); 1st HICOMP Conference, 2025",
      figures: [
        ["assets/images/ann_curved_velocity.webp", "Velocity from the neural network (top) against CFD (bottom) in a curved stenotic artery."],
        ["assets/images/ann_architecture.webp", "Network: inputs x, y, z, t and Re; two hidden layers of 256 neurons; outputs q and p."],
        ["assets/images/ann_asymmetric.webp", "Training and validation loss (MSE) across 11-fold cross-validation over 1000 epochs."],
        ["assets/images/ann_predictions.webp", "Computational meshes for the straight (A) and curved (B) stenotic geometries."]
      ]
    },
    mhd: {
      title: "Magnetohydrodynamic and turbulent separated flows",
      papers: "Mathematics 13(18), 2025",
      figures: [
        ["assets/images/mhd_re_comparison.webp", "Reattachment length against Reynolds number, hydrodynamic and magnetohydrodynamic cases."],
        ["assets/images/mhd_vortex.webp", "Velocity and streamlines at Re = 300 under magnetic fields inclined at π/3 and π/2."],
        ["assets/images/mhd_3d_velocity.webp", "Three-dimensional velocity field over the backward-facing step."]
      ]
    }
  };

  /* ------------------------------------------------------------------
     Publications and talks (from the December 2026 CV)
     ------------------------------------------------------------------ */
  const PUBS = [
    { type: "journal", year: 2026, date: "July 2026",
      title: "Artificial neural networks for predicting pulsatile hemodynamics in stenotic arteries",
      authors: "S. C. Katsoudas, T. I. Aravanis, K. D. Blekas, E. E. Tzirtzilakis, M. A. Xenos",
      venue: "<em>Meccanica</em> 61, 93", link: "https://doi.org/10.1007/s11012-026-02155-x", project: "ml",
      summary: "A multilayer perceptron, trained on finite-volume simulations of pulsatile flow in straight and curved stenotic arteries, predicts velocity and pressure from position, time and Reynolds number. Training used 11-fold cross-validation." },
    { type: "journal", year: 2026, date: "March 2026",
      title: "Linking aneurysmal geometry and hemodynamics using computational fluid dynamics",
      authors: "S. Katsoudas, K. Kyriakoudi, G. Chrimatopoulos, P. Linardopoulos, C. Chrimatopoulos, A. Raptis, K. Moulakakis, J. Kakisis, C. Manopoulos, M. Xenos, E. Tzirtzilakis",
      venue: "<em>Physics of Fluids</em> 38(3)", link: "https://doi.org/10.1063/5.0315857", project: "aaa",
      summary: "Hemodynamic analysis of 74 patient-specific abdominal aortas, one of the largest CFD cohorts reported. TAWSS, OSI, RRT and LNH are related to diameter, curvature and torsion, separately for the sac and the iliac arteries. Large sacs show higher RRT, larger recirculation zones and lower TAWSS." },
    { type: "journal", year: 2026, date: "February 2026",
      title: "Hemodynamic shear stress patterns in abdominal aortic aneurysms and healthy aortas: a CFD study",
      authors: "S. Katsoudas, P. Linardopoulos, A. Raptis, K. Moulakakis, J. Kakisis, K. Spanos, M. Matsagkas, A. Giannoukas, C. Manopoulos, E. Tzirtzilakis, M. Xenos",
      venue: "<em>Cardiovascular Engineering and Technology</em>", link: "https://doi.org/10.1007/s13239-026-00823-3", project: "aaa",
      summary: "Patient-specific simulations of aneurysmal and healthy aortas. Aneurysms show larger areas of low TAWSS, elevated OSI and high RRT, especially in the infrarenal sac and at the bifurcation." },
    { type: "journal", year: 2026, date: "February 2026",
      title: "Comparison of hemodynamics after fenestrated, branched, and chimney endovascular aneurysm repair employing computational fluid dynamics",
      authors: "S. Malatos, S. Katsoudas, A. Raptis, L. Fazzini, P. Nana, G. Kouvelos, A. Giannoukas, M. Xenos, M. Matsagkas",
      venue: "<em>Journal of Clinical Medicine</em> 15(5), 1914", link: "https://doi.org/10.3390/jcm15051914", project: "evar",
      summary: "Compares velocity and wall shear stress in the visceral and renal target branches after three endovascular repair techniques: fenestrated, branched and chimney." },
    { type: "journal", year: 2025, date: "September 2025",
      title: "A finite volume and Levenberg–Marquardt optimization framework for benchmarking MHD flows over backward-facing steps",
      authors: "S. Katsoudas, G. Chrimatopoulos, M. Xenos, E. Tzirtzilakis",
      venue: "<em>Mathematics</em> 13(18), 2953", link: "https://www.mdpi.com/2227-7390/13/18/2953", project: "mhd",
      summary: "A finite-volume solver with Levenberg–Marquardt optimisation for hydrodynamic and magnetohydrodynamic flow over backward-facing steps. A magnetic field shortens the recirculation zone; at Re = 800 the reattachment length falls from 11.55 to 6.30 step heights." },
    { type: "journal", year: 2025, date: "April 2025",
      title: "Blood flow simulation in bifurcating arteries: a multiscale approach after fenestrated and branched endovascular aneurysm repair",
      authors: "S. Katsoudas, S. Malatos, A. Raptis, M. Matsagkas, A. Giannoukas, M. Xenos",
      venue: "<em>Mathematics</em> 13(9), 1362", link: "https://doi.org/10.3390/math13091362", project: "evar",
      summary: "A multiscale approach for pulsatile flow in bifurcating arteries after fenestrated and branched endovascular repair." },

    { type: "book", year: 2025, date: "September 2025",
      title: "Laminar and turbulent boundary layer theory with applications",
      authors: "G. Chrimatopoulos, S. Katsoudas, M. Xenos",
      venue: "In <em>Global Optimization, Computation, Approximation and Applications</em>", link: "https://doi.org/10.1142/9789819802074_0005" },
    { type: "book", year: "press", date: "Invited chapter, accepted",
      title: "Nonlinear wave phenomena in turbulent boundary layer and shock waves in nozzle flows",
      authors: "S. C. Katsoudas, M. A. Xenos, T. P. Horikis, D. J. Frantzeskakis",
      venue: "In <em>Mathematical Analysis, Optimization, Control and Inverse Problems</em>" },
    { type: "book", year: "press", date: "Invited chapter, accepted",
      title: "Numerical solutions for turbulent channel flow",
      authors: "S. Katsoudas, E. E. Tzirtzilakis, M. A. Xenos",
      venue: "In <em>Trends in Applied Mathematical Analysis</em>" },
    { type: "book", year: "press", date: "Invited chapter, accepted",
      title: "Mathematical modeling of temporal turbulence and the phenomenon of intermittency",
      authors: "M. Karantonis, S. Katsoudas, A. Paparsenos, G. Kanellopoulos, M. Xenos",
      venue: "In <em>Nonlinear Analysis, Geometry and Differential Equations</em>" },
    { type: "book", year: "press", date: "Invited chapter, accepted",
      title: "Vector solitons of a nonlocal Gross–Pitaevskii system",
      authors: "G. N. Koutsokostas, S. C. Katsoudas, N. J. Ossi, B. Prinari, T. P. Horikis, M. A. Xenos, D. J. Frantzeskakis",
      venue: "In <em>An Analytic Path to Stability, Approximation, Optimization and Functional Equations</em> (in honor of T. H. Rassias)" },

    { type: "conf", year: 2026, date: "4–5 December 2026",
      title: "Topological analysis of the wall shear stress field in abdominal aortic aneurysms",
      authors: "S. C. Katsoudas, A. A. Raptis, C. G. Manopoulos, E. E. Tzirtzilakis, M. A. Xenos",
      venue: "13th Panhellenic Conference on Fluid Flow Phenomena (FLOW 2026), Volos", project: "topology" },
    { type: "conf", year: 2026, date: "1–4 July 2026",
      title: "Influence of aneurysmal morphology on hemodynamic patterns: a computational fluid dynamics study",
      authors: "M. A. Xenos, S. C. Katsoudas, K. C. Kyriakoudi, E. E. Tzirtzilakis, G. T. Chrimatopoulos, A. A. Raptis, K. G. Moulakakis, J. D. Kakisis, C. G. Manopoulos",
      venue: "12th International Conference from Scientific Computing to Computational Engineering", project: "aaa" },
    { type: "conf", year: 2026, date: "29 June – 4 July 2026",
      title: "Topological skeleton based identification of wall shear stress fixed points in abdominal aortic aneurysms",
      authors: "S. Katsoudas, M. Xenos",
      venue: "Third Congress of Greek Mathematicians", project: "topology" },
    { type: "conf", year: 2026, date: "10–12 June 2026",
      title: "Mathematical modeling and surface-based quantification of hemodynamics in abdominal aortic aneurysms (poster)",
      authors: "S. C. Katsoudas, P. D. Linardopoulos, A. A. Raptis, K. G. Moulakakis, J. D. Kakisis, K. T. Spanos, M. I. Matsagkas, A. D. Giannoukas, C. G. Manopoulos, E. E. Tzirtzilakis, M. A. Xenos",
      venue: "2nd International Online Conference on Mathematics and Applications" },
    { type: "conf", year: 2026, date: "15–16 May 2026",
      title: "Quantitative hemodynamic comparison of healthy and aneurysmal aortas with topological skeleton based identification of wall shear stress fixed points",
      authors: "S. Katsoudas, M. Xenos",
      venue: "4th Conference of Young Researchers in the Fields of Mathematical Science, Ioannina", project: "topology" },
    { type: "conf", year: 2025, date: "19–21 June 2025",
      title: "Predictive modeling of blood flow in stenotic geometries using CFD and machine learning",
      authors: "S. Katsoudas, T. Aravanis, M. Xenos, E. Tzirtzilakis",
      venue: "1st HICOMP Conference, Rhodes", project: "ml" },
    { type: "conf", year: 2025, date: "19–21 June 2025",
      title: "Simulation of blood flow in pathological vessels: a finite volume approach",
      authors: "K. Kyriakoudi, S. Katsoudas, G. Chrimatopoulos, M. Xenos, E. Tzirtzilakis",
      venue: "1st HICOMP Conference, Rhodes" },
    { type: "conf", year: 2025, date: "28–29 March 2025",
      title: "Blood flow simulation in bifurcated and stenotic geometries using advanced numerical methods",
      authors: "S. Katsoudas, M. Xenos",
      venue: "13th Panhellenic Biomaterials Conference, Ioannina" },

    { type: "talk", year: 2026, date: "17 February 2026",
      title: "Modeling blood flow in abdominal aortic aneurysms",
      authors: "S. Katsoudas",
      venue: "University of the Peloponnese, hosted by <a href=\"https://scholar.google.com/citations?hl=en&amp;user=X_eyICIAAAAJ\" target=\"_blank\" rel=\"noopener\">Prof. E. Tzirtzilakis</a>" },
    { type: "talk", year: 2025, date: "12 November 2025",
      title: "Modeling blood flow in abdominal aortic aneurysms",
      authors: "S. Katsoudas",
      venue: "University of the Peloponnese, hosted by <a href=\"https://scholar.google.com/citations?hl=en&amp;user=X_eyICIAAAAJ\" target=\"_blank\" rel=\"noopener\">Prof. E. Tzirtzilakis</a>" },
    { type: "talk", year: 2025, date: "8 May 2025",
      title: "Numerical solutions in biomedical applications",
      authors: "S. Katsoudas, M. Xenos",
      venue: "DIMEAS, Politecnico di Torino" },
    { type: "talk", year: 2023, date: "19 October 2023",
      title: "From birds to airplanes: the role of drag and lift in aviation and sports",
      authors: "S. Katsoudas, M. Xenos",
      venue: "<a href=\"https://www.math.uoi.gr/index.php/gr/2016-03-08-21-07-39\" target=\"_blank\" rel=\"noopener\">Mathematics Society “Methodios Anthracite”</a>, Ioannina",
      link: "https://cloud.math.uoi.gr/index.php/s/y4pADRMbgc6M42q", linkLabel: "Slides" }
  ];


  /* ------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------ */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const stripTags = s => s.replace(/<[^>]+>/g, "");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function boldMe(authors) {
    return authors.split(", ").map(a => ME.test(a.trim()) ? `<b>${a}</b>` : a).join(", ");
  }

  /* ------------------------------------------------------------------
     Publications list
     ------------------------------------------------------------------ */
  const listEl = $("#pub-list");
  const searchEl = $("#pub-search");
  const filterBtns = $$(".pub-filter");
  let filter = "all";
  let query = "";

  filterBtns.forEach(btn => {
    const t = btn.dataset.filter;
    const n = t === "all" ? PUBS.length : PUBS.filter(p => p.type === t).length;
    $(".count", btn).textContent = n;
    btn.addEventListener("click", () => {
      filter = t;
      filterBtns.forEach(b => b.setAttribute("aria-pressed", String(b === btn)));
      renderPubs();
    });
  });
  searchEl.addEventListener("input", e => { query = e.target.value.trim().toLowerCase(); renderPubs(); });

  function renderPubs() {
    const items = PUBS.filter(p => {
      if (filter !== "all" && p.type !== filter) return false;
      if (!query) return true;
      return stripTags([p.title, p.authors, p.venue, p.date, p.summary || ""].join(" ")).toLowerCase().includes(query);
    });

    if (!items.length) {
      listEl.innerHTML = `<p class="pub-empty">Nothing matches “${query.replace(/[<>&]/g, "")}”. Try a journal, a co-author or a topic such as “aneurysm”.</p>`;
      return;
    }

    const GROUP_LABEL = { journal: "Journal articles", book: "Book chapters", conf: "Conference presentations", talk: "Invited talks" };
    const groups = ["journal", "book", "conf", "talk"].map(t => [t, items.filter(p => p.type === t)]).filter(([, g]) => g.length);

    listEl.innerHTML = groups.map(([type, entries]) => `
      <div class="pub-group">
        <h3 class="pub-group-title"><i class="dot dot-${type}"></i>${GROUP_LABEL[type]}</h3>
        <div class="pub-entries">
          ${entries.map(p => {
            const i = PUBS.indexOf(p);
            const actions = [];
            if (p.link) actions.push(`<a href="${p.link}" target="_blank" rel="noopener">${p.linkLabel || (p.link.includes("doi.org") ? "DOI" : "Article")}</a>`);
            if (p.summary) actions.push(`<button type="button" data-summary="${i}" aria-expanded="false" aria-controls="sum-${i}">Summary</button>`);
            if (p.project) actions.push(`<button type="button" data-project="${p.project}">Figures</button>`);
            return `
              <article class="pub">
                <p class="pub-date">${p.year === "press" ? "In press. " : ""}${p.date}</p>
                <h4 class="pub-title">${p.title}</h4>
                <p class="pub-authors">${boldMe(p.authors)}</p>
                <p class="pub-venue">${p.venue}</p>
                ${actions.length ? `<div class="pub-actions">${actions.join("")}</div>` : ""}
                ${p.summary ? `<p class="pub-summary" id="sum-${i}" hidden>${p.summary}</p>` : ""}
              </article>`;
          }).join("")}
        </div>
      </div>`).join("");
  }
  renderPubs();
  if (typeof window.initResearchNetwork === "function") window.initResearchNetwork(PUBS, ME);
  if (typeof window.initResearchUpdates === "function") window.initResearchUpdates(PUBS);

  listEl.addEventListener("click", e => {
    const s = e.target.closest("[data-summary]");
    if (s) {
      const box = document.getElementById("sum-" + s.dataset.summary);
      const open = box.hidden;
      box.hidden = !open;
      s.setAttribute("aria-expanded", String(open));
      s.textContent = open ? "Hide summary" : "Summary";
    }
  });

  /* ------------------------------------------------------------------
     Gallery and lightbox
     ------------------------------------------------------------------ */
  const gallery = $("#gallery");
  const lightbox = $("#lightbox");
  const lbImg = $("#lightbox-img");
  const lbCap = $("#lightbox-caption");
  const lbCount = $("#lightbox-count");
  const lbPrev = $("#lightbox-prev");
  const lbNext = $("#lightbox-next");
  let lbSet = [];
  let lbIndex = 0;

  function openDialog(d) {
    if (typeof d.showModal === "function") d.showModal(); else d.setAttribute("open", "");
    document.documentElement.style.overflow = "hidden";
  }
  function closeDialog(d) {
    if (typeof d.close === "function") d.close(); else d.removeAttribute("open");
  }
  [gallery, lightbox].forEach(d => {
    d.addEventListener("close", () => {
      if (!gallery.open && !lightbox.open) document.documentElement.style.overflow = "";
    });
    d.addEventListener("click", e => {
      if (e.target === d || e.target.closest("[data-close]")) closeDialog(d);
    });
  });
  lightbox.addEventListener("click", e => {
    if (e.target.tagName === "FIGURE" || e.target.classList.contains("lightbox-controls")) closeDialog(lightbox);
  });

  function openProject(id) {
    const p = PROJECTS[id];
    if (!p) return;
    $("#gallery-title").textContent = p.title;
    $("#gallery-papers").textContent = p.papers;
    $("#gallery-grid").innerHTML = p.figures.map(([src, cap], i) => `
      <figure>
        <button class="figure-button" type="button" data-gallery-index="${i}">
          <img src="${src}" alt="${cap.replace(/"/g, "&quot;")}" loading="lazy" />
        </button>
        <figcaption>${cap}</figcaption>
      </figure>`).join("");
    $$("[data-gallery-index]", gallery).forEach(btn => {
      btn.addEventListener("click", () => openLightbox(p.figures, Number(btn.dataset.galleryIndex)));
    });
    openDialog(gallery);
    $("[data-close]", gallery).focus();
  }

  function showLightbox() {
    const [src, cap] = lbSet[lbIndex];
    lbImg.src = src;
    lbImg.alt = cap;
    lbCap.textContent = cap;
    const many = lbSet.length > 1;
    lbPrev.hidden = lbNext.hidden = !many;
    lbCount.textContent = many ? `${lbIndex + 1} of ${lbSet.length}` : "";
  }
  function openLightbox(set, index) {
    lbSet = set; lbIndex = index || 0;
    showLightbox();
    if (!lightbox.open) openDialog(lightbox);
  }
  lbPrev.addEventListener("click", () => { lbIndex = (lbIndex - 1 + lbSet.length) % lbSet.length; showLightbox(); });
  lbNext.addEventListener("click", () => { lbIndex = (lbIndex + 1) % lbSet.length; showLightbox(); });
  lightbox.addEventListener("keydown", e => {
    if (lbSet.length < 2) return;
    if (e.key === "ArrowLeft") lbPrev.click();
    if (e.key === "ArrowRight") lbNext.click();
  });

  document.addEventListener("click", e => {
    const proj = e.target.closest("[data-project]");
    if (proj) { openProject(proj.dataset.project); return; }
    const fig = e.target.closest("[data-lightbox]");
    if (fig) openLightbox([[fig.dataset.lightbox, fig.dataset.caption || ""]], 0);
  });

  /* ------------------------------------------------------------------
     Header: border on scroll, current section, mobile menu
     ------------------------------------------------------------------ */
  const header = $("#site-header");
  const nav = $("#site-nav");
  const menuBtn = $("#menu-button");
  const navLinks = $$('.site-nav a[href^="#"]');

  menuBtn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.textContent = open ? "Close" : "Menu";
  });
  navLinks.forEach(a => a.addEventListener("click", () => {
    nav.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.textContent = "Menu";
  }));

  const sections = navLinks.map(a => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  function onScroll() {
    header.classList.toggle("scrolled", window.scrollY > 8);
    let current = null;
    const y = window.scrollY + 120;
    sections.forEach(s => { if (s.offsetTop <= y) current = s.id; });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = sections[sections.length - 1].id;
    navLinks.forEach(a => a.classList.toggle("current", a.getAttribute("href") === "#" + current));
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ------------------------------------------------------------------
     Pulsatile flow through an aneurysmal segment
     Stream function ψ = Q(t)·(3η − η³)/4 + Γ(t)·g(x)·η(1 − η²)²,
     with η = (y − yc(x)) / w(x). The walls η = ±1 are streamlines,
     and the second term adds a recirculating pair inside the sac.
     ------------------------------------------------------------------ */
  (function flow() {
    const canvas = $("#flow-canvas");
    const toggle = $("#flow-toggle");
    const speed = $("#flow-speed");
    const wavePath = $("#flow-wave-path");
    const waveDot = $("#flow-wave-dot");
    const phaseSlider = $("#flow-phase");
    const phaseReadout = $("#flow-readout");
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Infrarenal inflow waveform, normalised to a peak of 1 (one cycle, t in [0,1))
    const G = (t, c, s) => Math.exp(-(((t - c) / s) ** 2));
    function inflow(t) {
      t = ((t % 1) + 1) % 1;
      return 0.075 + 0.86 * G(t, 0.125, 0.058) + 0.3 * G(t, 0.205, 0.06) - 0.16 * G(t, 0.36, 0.045) + 0.2 * G(t, 0.47, 0.05) + 0.02 * G(t, 0.75, 0.12);
    }
    let fMax = 0;
    for (let i = 0; i < 200; i++) fMax = Math.max(fMax, inflow(i / 200));

    // Waveform inset
    const WW = 160, WH = 52, fMin = -0.12;
    const wx = t => t * WW;
    const wy = f => WH - ((f / fMax - fMin) / (1 - fMin)) * WH;
    let d = "";
    for (let i = 0; i <= 120; i++) { const t = i / 120; d += (i ? "L" : "M") + wx(t).toFixed(1) + " " + wy(inflow(t)).toFixed(1); }
    wavePath.setAttribute("d", d);

    // Colour map (cool to warm, without the pale middle)
    const STOPS = [[0, [47, 63, 168]], [0.35, [110, 142, 232]], [0.7, [232, 121, 90]], [1, [180, 4, 38]]];
    const BINS = 18;
    const palette = [];
    for (let b = 0; b < BINS; b++) {
      const v = b / (BINS - 1);
      let k = 0; while (k < STOPS.length - 2 && v > STOPS[k + 1][0]) k++;
      const [v0, c0] = STOPS[k], [v1, c1] = STOPS[k + 1];
      const u = (v - v0) / (v1 - v0);
      palette.push(`rgb(${c0.map((c, j) => Math.round(c + (c1[j] - c) * u)).join(",")})`);
    }

    let W = 0, H = 0, dpr = 1, w0 = 1, xc = 0, sx = 1, A = 1.05, lift = 0;
    let particles = [];
    const TRAIL = 14;

    const width = x => w0 * (1 + A * G(x, xc, sx));
    const centre = x => H / 2 - lift * G(x, xc, sx * 0.9);

    let Q = 0, Gam = 0;
    function psi(x, y) {
      const w = width(x);
      const e = (y - centre(x)) / w;
      const e2 = e * e;
      const sac = G(x, xc + sx * 0.1, sx * 0.85);
      return Q * (3 * e - e * e2) / 4 + Gam * sac * e * (1 - e2) * (1 - e2);
    }
    function velocity(x, y) {
      const h = 0.5;
      const u = (psi(x, y + h) - psi(x, y - h)) / (2 * h);
      const v = -(psi(x + h, y) - psi(x - h, y)) / (2 * h);
      return [u, v];
    }

    // New tracers enter weighted by the inlet velocity profile, so density stays even;
    // tracers placed inside the domain are spread evenly by area.
    function spawn(p, anywhere) {
      let e;
      if (anywhere) {
        const wMax = w0 * (1 + A);
        do { p.x = Math.random() * W; } while (Math.random() > width(p.x) / wMax);
        e = (Math.random() * 2 - 1) * 0.97;
      } else {
        p.x = -2 - Math.random() * 14;
        do { e = Math.random() * 2 - 1; } while (Math.random() > 1 - e * e);
        e *= 0.97;
      }
      p.y = centre(p.x) + e * width(p.x);
      p.life = 160 + Math.random() * 320;
      p.trail = [];
      p.speed = 0;
    }

    function resize() {
      const rect = canvas.getBoundingClientRect();
      W = Math.max(280, rect.width); H = Math.max(180, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      w0 = H * 0.155;
      A = Math.min(1.25, (H * 0.39) / w0 - 1);
      xc = W * (W > 700 ? 0.56 : 0.5);
      sx = Math.max(56, Math.min(W * 0.13, 190));
      lift = w0 * 0.28;
      const n = Math.round(Math.min(1500, Math.max(420, (W * H) / 190)));
      particles = Array.from({ length: n }, () => { const p = {}; spawn(p, true); return p; });
    }

    let phase = 0;              // cardiac phase in [0,1)
    const PERIOD = 1.7;         // seconds per displayed cycle
    let running = !reduceMotion;
    let visible = true;
    let last = 0;
    let animationFrame = 0;

    function step(dtFrames) {
      const f = inflow(phase) / fMax;
      Q = 8 * w0 * f * 0.75;
      Gam = w0 * (2.3 + 1.9 * (inflow(phase - 0.16) / fMax));
      const vmax = 4.2;
      for (const p of particles) {
        // midpoint integration
        const [u1, v1] = velocity(p.x, p.y);
        const [u2, v2] = velocity(p.x + u1 * dtFrames * 0.5, p.y + v1 * dtFrames * 0.5);
        p.x += u2 * dtFrames; p.y += v2 * dtFrames;
        p.speed = Math.min(1, Math.sqrt(Math.hypot(u2, v2) / vmax));
        p.trail.push(p.x, p.y);
        if (p.trail.length > TRAIL * 2) p.trail.splice(0, 2);
        p.life -= dtFrames;
        const e = (p.y - centre(p.x)) / width(p.x);
        if (p.x > W + 6 || p.x < -30 || Math.abs(e) > 1.02 || p.life <= 0 || !isFinite(p.x)) spawn(p, p.life <= 0 && p.x > 0 && p.x < W);
      }
    }

    // The projected depth of the cutaway is illustrative; the inner lumen and
    // tracers use exactly the same width/centre and analytical stream function.
    function vesselOutline(inset = 0, dy = 0) {
      ctx.beginPath();
      for (let x = 0; x <= W; x += 3) ctx.lineTo(x, centre(x) - width(x) - inset + dy);
      ctx.lineTo(W, centre(W) - width(W) - inset + dy);
      ctx.lineTo(W, centre(W) + width(W) + inset + dy);
      for (let x = W; x >= 0; x -= 3) ctx.lineTo(x, centre(x) + width(x) + inset + dy);
      ctx.lineTo(0, centre(0) + width(0) + inset + dy);
      ctx.closePath();
    }
    function drawWalls() {
      const wall = Math.max(5, H * .025);
      const depth = Math.max(6, H * .03);
      // Back edge and lower wall create a readable section through a solid vessel.
      ctx.fillStyle = "#99b0a7";
      vesselOutline(wall, depth);
      ctx.fill();
      ctx.strokeStyle = "#4e7067";
      ctx.lineWidth = 1;
      ctx.stroke();
      const wallShade = ctx.createLinearGradient(0, H * .15, 0, H * .85);
      wallShade.addColorStop(0, "#e1ece4");
      wallShade.addColorStop(.55, "#b8cfc0");
      wallShade.addColorStop(1, "#89a89a");
      ctx.fillStyle = wallShade;
      vesselOutline(wall);
      ctx.fill();
      ctx.strokeStyle = "#627e72";
      ctx.stroke();
      const lumen = ctx.createLinearGradient(0, H * .2, 0, H * .8);
      lumen.addColorStop(0, "#f5f8f6");
      lumen.addColorStop(.45, "#ffffff");
      lumen.addColorStop(1, "#eff5f1");
      ctx.fillStyle = lumen;
      vesselOutline();
      ctx.fill();
      ctx.strokeStyle = "#45655d";
      ctx.lineWidth = 1.15;
      ctx.stroke();
      // The visible vessel wall follows the same shape, with shallow depth and
      // fine highlights along the rim rather than decorative texture.
      for (const sign of [-1, 1]) {
        ctx.beginPath();
        for (let x = 0; x <= W; x += 3) ctx.lineTo(x, centre(x)+sign*(width(x)+wall*.55));
        ctx.strokeStyle = sign===-1 ? "#f5faf5" : "#7f9d90";
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }

    function draw() {
      ctx.clearRect(0, 0, W, H);
      drawWalls();
      ctx.save();
      vesselOutline();
      ctx.clip();
      ctx.lineCap = "round";
      ctx.lineWidth = W < 600 ? 1.2 : 1.5;
      const buckets = Array.from({ length: BINS }, () => []);
      for (const p of particles) if (p.trail.length >= 4) buckets[Math.round(p.speed * (BINS - 1))].push(p);
      // older half of each trail drawn fainter, so tracers read as moving streaks
      for (const [from, alpha] of [[0, 0.35], [0.5, 1]]) {
        ctx.globalAlpha = alpha;
        for (let b = 0; b < BINS; b++) {
          if (!buckets[b].length) continue;
          ctx.strokeStyle = palette[b];
          ctx.beginPath();
          for (const p of buckets[b]) {
            const t = p.trail;
            const n = t.length / 2;
            const i0 = from ? Math.floor(n / 2) : 0;
            const i1 = from ? n - 1 : Math.floor(n / 2);
            ctx.moveTo(t[i0 * 2], t[i0 * 2 + 1]);
            for (let i = i0 + 1; i <= i1; i++) ctx.lineTo(t[i * 2], t[i * 2 + 1]);
          }
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;
      ctx.restore();
      if (phaseSlider && !phaseSlider.matches(":active")) phaseSlider.value = String(Math.round(phase*1000));
      if (phaseReadout) {
        const pct = Math.round(phase*100), q = Math.round(100*inflow(phase)/fMax);
        phaseReadout.textContent = pct + "% of cycle / inflow " + q + "% of peak";
      }
      waveDot.setAttribute("cx", wx(phase).toFixed(1));
      waveDot.setAttribute("cy", wy(inflow(phase)).toFixed(1));
    }

    function frame(now) {
      animationFrame = 0;
      if (!running || !visible) { last = 0; return; }
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
      last = now;
      const rate = speed ? Number(speed.value) : 1;
      phase = (phase + dt * rate / PERIOD) % 1;
      step(dt * 60 * rate);
      draw();
      start();
    }

    function start() { if (running && visible && !animationFrame) animationFrame = requestAnimationFrame(frame); }

    function prewarm(frames) {
      for (let i = 0; i < frames; i++) { phase = (phase + 1 / 60 / PERIOD) % 1; step(1); }
    }

    function setRunning(value) {
      running = value;
      toggle.textContent = running ? "Pause" : "Play";
      toggle.setAttribute("aria-pressed", String(!running));
      last = 0;
      start();
    }
    toggle.addEventListener("click", () => setRunning(!running));
    if (!running) setRunning(false);
    if (phaseSlider) {
      let pending = 0;
      phaseSlider.addEventListener("input", () => {
        setRunning(false);
        phase = Number(phaseSlider.value) / 1000;
        phaseSlider.setAttribute("aria-valuetext", Math.round(phase*100) + "% of cardiac cycle");
        if (phaseReadout) phaseReadout.textContent = Math.round(phase*100) + "% of cycle / inflow " + Math.round(100*inflow(phase)/fMax) + "% of peak";
        if (!pending) pending = requestAnimationFrame(() => {
          pending = 0;
          if (running) return;
          particles.forEach(p => spawn(p,true));
          for (let i=0;i<20;i++) step(1);
          draw();
        });
      });
    }

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(entries => {
        visible = entries[entries.length-1].isIntersecting;
        start();
      }).observe(canvas);
    }

    let resizeTimer;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        const r = canvas.getBoundingClientRect();
        if (Math.abs(r.width - W) < 2 && Math.abs(r.height - H) < 2) return;
        resize(); prewarm(90); draw();
      }, 150);
    });

    resize();
    prewarm(reduceMotion ? 150 : 90);
    draw();
    start();

    // exposed for testing only
    window.__flow = { prewarm, draw, setPhase: v => { phase = v; } };
  })();
})();
