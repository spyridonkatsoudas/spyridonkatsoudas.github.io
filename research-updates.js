/* Selected research locations and automatically maintained research news.
   Article affiliations are those reported at publication, not inferred current jobs. */
(function () {
  "use strict";
  const NS = "http://www.w3.org/2000/svg";
  const $ = id => document.getElementById(id);
  const el = (tag, cls, txt) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (txt !== undefined) node.textContent = txt;
    return node;
  };
  const svgEl = (tag, attrs, txt) => {
    const node = document.createElementNS(NS, tag);
    Object.entries(attrs).forEach(([k,v])=>node.setAttribute(k,String(v)));
    if (txt !== undefined) node.textContent=txt;
    return node;
  };
  const plain = s => s.replace(/<[^>]*>/g,"").replace(/&amp;/g,"&");
  function link(label, url, cls) {
    const a=el("a",cls,label); a.href=url;
    if (url.startsWith("https://")) {a.target="_blank";a.rel="noopener";}
    return a;
  }
  const CAREER = [
    {date:"October 2026",sort:"2026-10-01",title:"Second research stay at Politecnico di Torino",description:"Erasmus+ short-term mobility with DIMEAS, investigating thrombus growth and faster initialisation of patient-specific simulations.",url:"#collaborations",linkLabel:"Explore collaboration"},
    {date:"July 2026",sort:"2026-07-01",title:"IEEE and GRACM student memberships",description:"Joined the IEEE Engineering in Medicine and Biology Society and the Greek Association of Computational Mechanics.",url:"#cv",linkLabel:"Academic background"},
    {date:"January 2026",sort:"2026-01-01",title:"Quality Assurance Unit (MODIP) assistant",description:"Started work supporting academic programme evaluation and accreditation at the University of Ioannina.",url:"#cv",linkLabel:"Academic background"},
    {date:"March – June 2025",sort:"2025-03-01",title:"Visiting doctoral researcher in Turin",description:"Erasmus+ traineeship with the biomedical engineering team at DIMEAS, Politecnico di Torino, on multiscale patient-specific CFD.",url:"#collaborations",linkLabel:"Explore collaboration"},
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

  /* Each record is supported by a public article or the research visit listed
     in the academic CV. City-level coordinates are intentionally approximate. */
  const CITIES=[
    {id:"ioannina",name:"Ioannina",country:"Greece",lat:39.665,lon:20.853,type:"home",institutions:["University of Ioannina · Department of Mathematics"],details:"PhD research base. Computational haemodynamics, numerical analysis and scientific machine learning with Prof. Michalis Xenos.",sources:[["Academic background","#cv"],["ORCID record","https://orcid.org/0009-0006-7700-7261"]]},
    {id:"turin",name:"Turin",country:"Italy",lat:45.070,lon:7.686,type:"visit",institutions:["Politecnico di Torino · DIMEAS"],details:"Research visits in March–June 2025 and October 2026 with Prof. Umberto Morbiducci and Assoc. Prof. Diego Gallo, exploring patient-specific CFD, thrombus growth and simulation initialisation.",sources:[["Research visit details","#cv"],["ORCID record","https://orcid.org/0009-0006-7700-7261"]]},
    {id:"hamburg",name:"Hamburg",country:"Germany",lat:53.550,lon:9.993,type:"paper",institutions:["University Hospital Hamburg-Eppendorf · German Aortic Center"],details:"Co-authorship with Petroula Nana, as affiliated in the 2026 Journal of Clinical Medicine study comparing haemodynamics after endovascular aneurysm repair.",sources:[["Shared paper · DOI","https://doi.org/10.3390/jcm15051914"],["Article affiliations","https://pubmed.ncbi.nlm.nih.gov/41827332/"]]},
    {id:"ariccia",name:"Ariccia",country:"Italy",lat:41.720,lon:12.672,type:"paper",institutions:["ASL Roma 6 · Clinical Engineering Department"],details:"Co-authorship with Laura Fazzini, as affiliated in the 2026 Journal of Clinical Medicine study comparing haemodynamics after endovascular aneurysm repair.",sources:[["Shared paper · DOI","https://doi.org/10.3390/jcm15051914"],["Article affiliations","https://pubmed.ncbi.nlm.nih.gov/41827332/"]]},
    {id:"patras",name:"Patras",country:"Greece",lat:38.246,lon:21.735,type:"paper",institutions:["University of the Peloponnese"],details:"Co-authorship in computational haemodynamics and applied mathematics with Grigorios Chrimatopoulos and Efstratios Tzirtzilakis, among others.",sources:[["Physics of Fluids · DOI","https://doi.org/10.1063/5.0315857"],["Article affiliations","https://pubmed.ncbi.nlm.nih.gov/41709049/"]]},
    {id:"larissa",name:"Larissa",country:"Greece",lat:39.639,lon:22.419,type:"paper",institutions:["University of Thessaly · Department of Vascular Surgery"],details:"Co-authored vascular haemodynamics studies with Stavros Malatos, George Kouvelos, Athanasios Giannoukas and Miltiadis Matsagkas, among others.",sources:[["Shared paper · DOI","https://doi.org/10.3390/jcm15051914"],["Article affiliations","https://pubmed.ncbi.nlm.nih.gov/41827332/"]]},
    {id:"athens",name:"Athens",country:"Greece",lat:37.984,lon:23.728,type:"paper",institutions:["National Technical University of Athens · Biofluid Mechanics & Biomedical Technology","National and Kapodistrian University of Athens · Attikon University Hospital"],details:"Co-authored abdominal aortic aneurysm studies with researchers in biofluid mechanics and vascular surgery, including Anastasios Raptis, Christos Manopoulos, Konstantinos Moulakakis and John Kakisis.",sources:[["Physics of Fluids · DOI","https://doi.org/10.1063/5.0315857"],["Article affiliations","https://pubmed.ncbi.nlm.nih.gov/41709049/"]]}
  ];
  const typeNames={home:"Home institution",visit:"Research visit",paper:"Co-authorship"};
  const W=820,H=520;
  const MERC=lat=>Math.log(Math.tan(Math.PI/4+Math.max(-85,Math.min(85,lat))*Math.PI/360))*180/Math.PI;
  function projection(scope) {
    const bounds=scope==="greece"?[18.5,35.9,25.9,41.8]:[-9.3,34.8,31.7,56.8];
    const [west,south,east,north]=bounds, ymin=MERC(south),ymax=MERC(north);
    const scale=Math.min((W-20)/(east-west),(H-20)/(ymax-ymin));
    const dx=(W-(east-west)*scale)/2,dy=(H-(ymax-ymin)*scale)/2;
    return (lon,lat)=>[dx+(lon-west)*scale,dy+(ymax-MERC(lat))*scale];
  }
  function pathFor(rings,project) {
    return rings.map(r=>r.map(([lon,lat],i)=>{
      const [x,y]=project(lon,lat);
      return (i===0?"M":"L")+x.toFixed(1)+","+y.toFixed(1);
    }).join("")+"Z").join("");
  }
  const OFFSETS={ioannina:[-18,-20],turin:[-16,-17],hamburg:[18,-15],ariccia:[-16,23],patras:[-18,24],larissa:[18,-16],athens:[18,23]};
  function initMap() {
    const map=$("collaboration-map"),list=$("collaboration-city-list"),detail=$("collaboration-detail"),viewport=$("collaboration-map-viewport");
    if (!map||!list||!detail||!Array.isArray(window.COLLAB_COUNTRIES)) return;
    const filters=[...document.querySelectorAll("[data-map-scope]")];
    const cityCount=new Set(CITIES.map(c=>c.name)).size,countryCount=new Set(CITIES.map(c=>c.country)).size;
    $("collaboration-cities").textContent=cityCount;
    $("collaboration-countries").textContent=countryCount;
    $("collaboration-institutions").textContent=CITIES.reduce((n,c)=>n+c.institutions.length,0);
    let scope="international", selected="turin";
    let view=[], markers=new Map(),lines=new Map(),chips=new Map();
    function selectCity(id) {
      if (!view.some(c=>c.id===id)) return;
      selected=id;
      markers.forEach((g,key)=>{
        g.classList.toggle("map-selected",key===id);
        g.setAttribute("aria-pressed",String(key===id));
      });
      lines.forEach((p,key)=>p.classList.toggle("map-selected-route",key===id));
      chips.forEach((b,key)=>b.setAttribute("aria-pressed",String(key===id)));
      const c=view.find(c=>c.id===id);
      detail.replaceChildren();
      detail.append(el("div","collaboration-detail-type type-"+c.type,typeNames[c.type]),
        el("h3","",c.name+", "+c.country));
      const institutions=el("ul","collaboration-institutions");c.institutions.forEach(t=>institutions.append(el("li","",t)));
      detail.append(institutions,el("p","collaboration-description",c.details));
      const sourceList=el("div","collaboration-source-links");c.sources.forEach(([label,url])=>sourceList.append(link(label,url,"collaboration-source-link")));
      detail.append(sourceList);
    }
    function rebuild() {
      view=CITIES.filter(c=>scope==="all"||c.type==="home"||(scope==="greece"?c.country==="Greece":c.country!=="Greece"));
      if (!view.some(c=>c.id===selected)) selected=scope==="greece"?"ioannina":"turin";
      map.replaceChildren();list.replaceChildren();markers=new Map();lines=new Map();chips=new Map();
      const p=projection(scope);
      const defs=svgEl("defs",{});const clip=svgEl("clipPath",{id:"collab-map-clip"});clip.append(svgEl("rect",{width:W,height:H,rx:14}));defs.append(clip);map.append(defs);
      const content=svgEl("g",{"clip-path":"url(#collab-map-clip)"});
      content.append(svgEl("rect",{width:W,height:H,class:"map-sea"}));
      const land=svgEl("g",{"aria-hidden":"true"});
      window.COLLAB_COUNTRIES.forEach(country=>{
        land.append(svgEl("path",{d:pathFor(country.rings,p),class:"map-country"+(["GRC","ITA","DEU"].includes(country.id)?" map-country-focus":""),"fill-rule":"evenodd"}));
      });
      content.append(land);
      // Country labels are deliberately sparse; city names carry the data.
      const countryLabels=scope==="greece"?[["GREECE",23.5,39.0],["ALBANIA",20.0,41.2],["TÜRKIYE",26.3,39.8]]:
        [["GERMANY",10.9,51.25],["FRANCE",2.4,46.6],["SPAIN",-3.5,40.5],["ITALY",11.4,44.1],["GREECE",24.2,38.5],["AUSTRIA",14.2,47.7],["POLAND",19.1,52.2]];
      const labels=svgEl("g",{"aria-hidden":"true"});
      countryLabels.forEach(([name,lon,lat])=>{const [x,y]=p(lon,lat);labels.append(svgEl("text",{x,y,class:"map-country-label","text-anchor":"middle"},name));});
      content.append(labels);
      const home=p(CITIES[0].lon,CITIES[0].lat);
      const routes=svgEl("g",{"aria-hidden":"true"});
      view.filter(c=>c.type!=="home").forEach(c=>{
        const to=p(c.lon,c.lat),mx=(home[0]+to[0])/2,my=(home[1]+to[1])/2,offset=Math.min(60,Math.hypot(home[0]-to[0],home[1]-to[1])*.16);
        const path=svgEl("path",{d:"M"+home.join(",")+" Q"+(mx+offset)+","+(my-offset)+" "+to.join(","),class:"map-route route-"+c.type});
        routes.append(path);lines.set(c.id,path);
      });
      content.append(routes);
      const markerLayer=svgEl("g",{class:"map-markers"});
      view.forEach(c=>{
        const [x,y]=p(c.lon,c.lat), [ox,oy]=OFFSETS[c.id];
        const g=svgEl("g",{class:"map-marker marker-"+c.type,transform:"translate("+x.toFixed(1)+" "+y.toFixed(1)+")",tabindex:0,role:"button","aria-label":c.name+", "+c.country+", "+typeNames[c.type],"aria-pressed":"false"});
        g.append(svgEl("title",{},c.name+" · "+c.institutions.join("; ")),
          svgEl("circle",{r:18,class:"map-marker-hit"}),
          svgEl("circle",{r:13,class:"map-marker-halo"}),
          svgEl("circle",{r:7.5,class:"map-marker-dot"}),
          svgEl("line",{x1:Math.sign(ox)*7,y1:Math.sign(oy)*7,x2:ox*.75,y2:oy*.75,class:"map-label-line"}),
          svgEl("text",{x:ox,y:oy,class:"map-marker-label","text-anchor":ox<0?"end":"start","dominant-baseline":"middle"},c.name));
        g.addEventListener("click",()=>selectCity(c.id));
        g.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();selectCity(c.id);}});
        markerLayer.append(g);markers.set(c.id,g);
        const b=el("button","collaboration-city-button");b.type="button";b.setAttribute("aria-pressed","false");
        const dot=el("i","city-dot city-dot-"+c.type);dot.setAttribute("aria-hidden","true");
        const name=el("span","",c.name);b.append(dot,name);b.addEventListener("click",()=>selectCity(c.id));list.append(b);chips.set(c.id,b);
      });
      content.append(markerLayer);map.append(content);
      selectCity(selected);
      viewport?.scrollTo({left:0,top:0});
    }
    filters.forEach(b=>b.addEventListener("click",()=>{
      scope=b.dataset.mapScope;filters.forEach(x=>x.setAttribute("aria-pressed",String(x===b)));rebuild();
    }));
    rebuild();
  }
  initMap();
})();
