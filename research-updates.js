/* Automatically maintained research news and selected career milestones. */
(function () {
  "use strict";
  const $ = id => document.getElementById(id);
  const el = (tag, cls, txt) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (txt !== undefined) node.textContent = txt;
    return node;
  };
  const plain = s => s.replace(/<[^>]*>/g,"").replace(/&amp;/g,"&");
  function link(label, url, cls) {
    const a=el("a",cls,label); a.href=url;
    if (url.startsWith("https://")) {a.target="_blank";a.rel="noopener";}
    return a;
  }
  const CAREER = [
    {date:"October 2026",sort:"2026-10-01",title:"Second research stay at Politecnico di Torino",description:"Erasmus+ short-term mobility with DIMEAS, investigating thrombus growth and faster initialisation of patient-specific simulations.",url:"#cv",linkLabel:"Academic background"},
    {date:"July 2026",sort:"2026-07-01",title:"IEEE and GRACM student memberships",description:"Joined the IEEE Engineering in Medicine and Biology Society and the Greek Association of Computational Mechanics.",url:"#cv",linkLabel:"Academic background"},
    {date:"January 2026",sort:"2026-01-01",title:"Quality Assurance Unit (MODIP) assistant",description:"Started work supporting academic programme evaluation and accreditation at the University of Ioannina.",url:"#cv",linkLabel:"Academic background"},
    {date:"March – June 2025",sort:"2025-03-01",title:"Visiting doctoral researcher in Turin",description:"Erasmus+ traineeship with the biomedical engineering team at DIMEAS, Politecnico di Torino, on multiscale patient-specific CFD.",url:"#cv",linkLabel:"Academic background"},
    {date:"November 2024",sort:"2024-11-01",title:"SAFE-AORTA PhD research grant",description:"Awarded a competitive €13,200 research grant for computational haemodynamics and machine learning, running November 2024 to November 2025.",url:"#cv",linkLabel:"Funding and background"},
    {date:"September 2024",sort:"2024-09-01",title:"Started PhD in Applied Mathematics",description:"Department of Mathematics, University of Ioannina, under the supervision of Prof. Michalis Xenos.",url:"#cv",linkLabel:"Academic background"},
    {date:"June 2024",sort:"2024-06-01",title:"Completed MSc in Applied Mathematics and Informatics",description:"University of Ioannina. Thesis on numerical solutions of turbulent flow in internal and external flows.",url:"https://olympias.lib.uoi.gr/jspui/handle/123456789/38155",linkLabel:"Master's thesis"}
  ];
  const MONTHS=["January","February","March","April","May","June","July","August","September","October","November","December"];
  const dateSort = (date,year) => {
    if (!Number.isInteger(year)) return null;
    const match=date.match(new RegExp(MONTHS.join("|"),"i"));
    if (!match) return null;
    const m=MONTHS.findIndex(x=>x.toLowerCase()===match[0].toLowerCase())+1;
    const dayRaw=date.slice(0,match.index).match(/\d{1,2}/);
    const day=dayRaw?Number(dayRaw[0]):1;
    return year+"-"+String(m).padStart(2,"0")+"-"+String(Math.min(31,Math.max(1,day))).padStart(2,"0");
  };
  function makeNews(pubs) {
    const labels={journal:"Journal article",book:"Book chapter",conf:"Conference",talk:"Invited talk"};
    const items=pubs.filter(p=>Object.hasOwn(labels,p.type)).map(p=>{
      const sort=dateSort(p.date,p.year);
      if (!sort) return null; // Accepted chapters carry no dated event.
      const category=p.type==="journal"||p.type==="book"?"publication":"conference";
      return {sort,date:p.date,title:p.title,description:plain(p.venue),category,label:labels[p.type],
        url:p.link||"#publications",linkLabel:p.link?(p.linkLabel||(p.link.includes("doi.org")?"Open DOI":"Open publication")):"Publication list"};
    }).filter(Boolean);
    return [...items,...CAREER.map(c=>({...c,category:"career",label:"Career & funding"}))].sort((a,b)=>b.sort.localeCompare(a.sort));
  }
  window.initResearchUpdates=function(pubs) {
    const list=$("news-list"), more=$("news-more"), count=$("news-count");
    if (!list||!more||!count) return;
    const all=makeNews(pubs), buttons=[...document.querySelectorAll("[data-news-filter]")];
    let filter="all", limit=4;
    function render() {
      const shown=all.filter(n=>filter==="all"||n.category===filter);
      list.replaceChildren();
      shown.slice(0,limit).forEach(n=>{
        const item=el("li","news-item news-item-"+n.category);
        const date=el("time","news-item-date",n.date);date.dateTime=n.sort;
        const main=el("div","news-item-main");
        const meta=el("span","news-item-type",n.label);
        const title=el("h3","",n.title);
        const description=el("p","news-item-description",n.description);
        main.append(meta,title,description);
        const action=link(n.linkLabel,n.url,"news-item-link");
        item.append(date,main,action);list.append(item);
      });
      if (!shown.length) list.append(el("li","news-empty","No dated milestones in this category."));
      count.textContent="Showing "+Math.min(limit,shown.length)+" of "+shown.length+" updates";
      more.hidden=shown.length<=4;
      more.textContent=limit>=shown.length?"Show fewer milestones":"Show more milestones";
      more.setAttribute("aria-expanded",String(limit>4));
    }
    buttons.forEach(b=>b.addEventListener("click",()=>{
      filter=b.dataset.newsFilter;limit=4;
      buttons.forEach(x=>x.setAttribute("aria-pressed",String(x===b)));
      render();
    }));
    more.addEventListener("click",()=>{
      const count=all.filter(n=>filter==="all"||n.category===filter).length;
      limit=limit>=count?4:limit+5;render();
    });
    render();
  };

})();
