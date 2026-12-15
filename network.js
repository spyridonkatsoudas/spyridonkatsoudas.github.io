/* Research network. No external graph libraries or requests.
   The publication data lives in PUBS; the alias table is deliberately explicit
   so researchers who share a surname or first initial are not merged blindly. */
(function () {
  "use strict";
  const NS = "http://www.w3.org/2000/svg";
  const aliases = {
    "M. A. Xenos": "M. Xenos",
    "T. I. Aravanis": "T. Aravanis",
    "E. E. Tzirtzilakis": "E. Tzirtzilakis",
    "K. C. Kyriakoudi": "K. Kyriakoudi",
    "G. T. Chrimatopoulos": "G. Chrimatopoulos",
    "P. D. Linardopoulos": "P. Linardopoulos",
    "A. A. Raptis": "A. Raptis",
    "K. G. Moulakakis": "K. Moulakakis",
    "J. D. Kakisis": "J. Kakisis",
    "C. G. Manopoulos": "C. Manopoulos",
    "K. T. Spanos": "K. Spanos",
    "M. I. Matsagkas": "M. Matsagkas",
    "A. D. Giannoukas": "A. Giannoukas"
  };
  const labels = {journal:"Journal article", book:"Book chapter", conf:"Conference presentation"};
  const colors = {journal:"#83b9fc", book:"#f5c57f", conf:"#f09d9d"};
  const prefix = {journal:"J",book:"B",conf:"C"};
  const plain = s => s.replace(/<[^>]*>/g, "");
  const element = (tag, cls, value) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (value !== undefined) e.textContent = value;
    return e;
  };
  const svgEl = (tag, attrs, value) => {
    const e = document.createElementNS(NS, tag);
    Object.entries(attrs).forEach(([k,v]) => e.setAttribute(k, v));
    if (value !== undefined) e.textContent = value;
    return e;
  };
  const plural = (n, term) => n + " " + term + (n === 1 ? "" : "s");

  window.initResearchNetwork = function (pubs, mePattern) {
    const graph = document.getElementById("network-graph");
    if (!graph) return;
    const scope = document.getElementById("network-scope");
    const year = document.getElementById("network-year");
    const select = document.getElementById("network-select");
    const detail = document.getElementById("network-detail");
    const viewport = document.getElementById("network-viewport");
    const plus = document.getElementById("network-plus");
    const minus = document.getElementById("network-minus");
    const reset = document.getElementById("network-reset");
    const counts = {journal:0,book:0,conf:0};
    const allPapers = pubs.filter(p => p.type in labels).map((p, i) => ({
      ...p, id:"paper-" + i, code:prefix[p.type] + (++counts[p.type]),
      people:[...new Set(p.authors.split(",").map(a => a.trim()).filter(a => a && !mePattern.test(a)).map(a => aliases[a] || a))]
    }));
    const years = [...new Set(allPapers.map(p => String(p.year)))].filter(y => y !== "press").sort((a,b) => +b - +a);
    if (allPapers.some(p => p.year === "press")) years.push("press");
    years.forEach(y => year.add(new Option(y === "press" ? "Accepted / in press" : y, y)));
    let papers = [], authors = new Map(), nodes = new Map(), edges = [];
    let selected = "me", hovered = null, zoom = 1, drag = null, suppressClick = false;

    function choose(id) {
      if (!nodes.has(id)) return;
      selected = id;
      select.value = id;
      highlight();
      renderDetail();
    }
    function paperButton(p) {
      const row = element("div", "network-output");
      const b = element("button", "network-output-title", p.title);
      b.type = "button";
      b.addEventListener("click", () => choose(p.id));
      row.append(b, element("span", "network-output-meta", p.code + " · " + p.date + " · " + plain(p.venue)));
      return row;
    }
    function authorButton(n) {
      const b = element("button", "network-author-chip", n.name);
      b.type = "button";
      b.addEventListener("click", () => choose(n.id));
      return b;
    }
    function renderDetail() {
      detail.replaceChildren();
      const n = nodes.get(selected);
      if (!papers.length) {
        detail.append(element("h3", "", "No matching outputs"), element("p", "", "Change the year or output type to explore another part of the network."));
        return;
      }
      if (!n || n.kind === "me") {
        detail.append(element("h3", "", "Collaboration overview"),
          element("p", "network-detail-lead", plural(papers.length, "research output") + " and " + plural(authors.size, "co-author") + " in this view."));
        detail.append(element("h4", "network-detail-label", "Most frequent co-authors"));
        const chips = element("div","network-author-chips");
        [...authors.values()].sort((a,b) => b.papers.length - a.papers.length || a.name.localeCompare(b.name)).slice(0,5).forEach(a => {
          const b = authorButton(a); b.append(element("span","",String(a.papers.length))); chips.append(b);
        });
        detail.append(chips, element("h4", "network-detail-label", "Research outputs"));
        papers.forEach(p => detail.append(paperButton(p)));
      } else if (n.kind === "author") {
        detail.append(element("div","network-detail-label","Co-author"), element("h3","",n.name),
          element("p","network-detail-lead", plural(n.papers.length,"shared output") + " in this view."));
        n.papers.forEach(p => detail.append(paperButton(p)));
      } else {
        const p = n.paper;
        detail.append(element("div","network-detail-label", p.code + " · " + labels[p.type]),
          element("h3","",p.title), element("p","network-detail-lead", p.date + " · " + plain(p.venue)));
        if (p.summary) detail.append(element("p","network-summary",p.summary));
        if (p.link) {
          const a = element("a","network-original", p.link.includes("doi.org") ? "Open DOI ↗" : "Read article ↗");
          a.href = p.link; a.target = "_blank"; a.rel = "noopener"; detail.append(a);
        }
        detail.append(element("h4","network-detail-label", plural(p.people.length, "co-author")));
        const chips = element("div","network-author-chips");
        p.people.forEach(name => {const a = authors.get(name); if (a) chips.append(authorButton(a));});
        detail.append(chips);
      }
      if (selected !== "me") {
        const back = element("button","network-back","← All connections");
        back.type = "button"; back.addEventListener("click", () => choose("me")); detail.append(back);
      }
    }

    function addNode(n) {
      nodes.set(n.id,n);
      const group = svgEl("g", {class:"network-node node-"+n.kind, tabindex:"0", role:"button", "aria-label":n.label, "aria-pressed":"false"});
      group.append(svgEl("title",{},n.label));
      if (n.kind === "paper") {
        group.append(svgEl("circle",{class:"node-halo",r:27,fill:"none",stroke:n.color}),
          svgEl("rect",{class:"paper-shape",x:-19,y:-14,width:38,height:28,rx:7,fill:n.color}),
          svgEl("text",{class:"paper-code","text-anchor":"middle",y:4},n.paper.code));
      } else if (n.kind === "me") {
        group.append(svgEl("circle",{class:"node-halo",r:37,fill:"none",stroke:"#69ddd0"}),
          svgEl("circle",{class:"me-shape",r:26}),
          svgEl("text",{class:"me-code","text-anchor":"middle",y:5},"SK"),
          svgEl("text",{class:"self-label","text-anchor":"middle",y:47},"Spyridon Katsoudas"));
      } else {
        const radius = 5.5 + Math.min(n.papers.length, 12) * 0.9;
        group.append(svgEl("circle",{class:"node-halo",r:radius+5,fill:"none",stroke:"#a1c8cc"}),
          svgEl("circle",{class:"author-shape",r:radius}),
          svgEl("text",{class:"author-label",x:n.side === "left" ? -radius-10 : radius+10,y:4,"text-anchor":n.side === "left" ? "end" : "start"},n.name));
      }
      n.el = group;
      position(n);
      group.addEventListener("click", () => { if (!suppressClick) choose(n.id); });
      group.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); choose(n.id); }
      });
      group.addEventListener("pointerenter", () => { if (!drag) {hovered=n.id;highlight();} });
      group.addEventListener("pointerleave", () => { if (!drag) {hovered=null;highlight();} });
      group.addEventListener("pointerdown", e => {
        if (e.button !== 0 || e.pointerType === "touch") return;
        const pos = localPoint(e);
        drag = {n, startX:pos.x, startY:pos.y, x:n.x, y:n.y, moved:false, pointerId:e.pointerId};
        group.setPointerCapture(e.pointerId);
      });
      return group;
    }
    function localPoint(e) {
      const p = graph.createSVGPoint(); p.x=e.clientX; p.y=e.clientY;
      return p.matrixTransform(graph.getScreenCTM().inverse());
    }
    function position(n) { n.el.setAttribute("transform","translate("+n.x+" "+n.y+")"); }
    function positionEdges() {
      edges.forEach(e => {
        e.el.setAttribute("x1",e.a.x);e.el.setAttribute("y1",e.a.y);
        e.el.setAttribute("x2",e.b.x);e.el.setAttribute("y2",e.b.y);
      });
    }
    graph.addEventListener("pointermove", e => {
      if (!drag || drag.pointerId !== e.pointerId) return;
      const p = localPoint(e); const dx=p.x-drag.startX, dy=p.y-drag.startY;
      if (!drag.moved && Math.hypot(dx,dy)<5) return;
      drag.moved = true;
      drag.n.x = Math.max(90,Math.min(910,drag.x+dx));
      drag.n.y = Math.max(28,Math.min(622,drag.y+dy));
      position(drag.n);positionEdges();
    });
    function endDrag(e) {
      if (!drag || drag.pointerId !== e.pointerId) return;
      suppressClick=drag.moved; drag=null;
      setTimeout(() => {suppressClick=false;},0);
    }
    graph.addEventListener("pointerup",endDrag);
    graph.addEventListener("pointercancel",endDrag);

    function highlight() {
      const focus = hovered || selected;
      const node = nodes.get(focus);
      const shown = new Set(["me",focus]);
      const relatedPapers = new Set();
      if (node?.kind === "author") node.papers.forEach(p => relatedPapers.add(p.id));
      if (node?.kind === "paper") relatedPapers.add(node.id);
      if (node?.kind !== "me") papers.filter(p => relatedPapers.has(p.id)).forEach(p => {
        shown.add(p.id); p.people.forEach(name => shown.add(authors.get(name).id));
      });
      const full = !node || node.kind === "me";
      nodes.forEach(n => {
        n.el.classList.toggle("is-muted", !full && !shown.has(n.id));
        n.el.classList.toggle("is-selected", n.id === selected);
        n.el.classList.toggle("is-hovered", n.id === hovered);
        n.el.setAttribute("aria-pressed", String(n.id === selected));
      });
      edges.forEach(e => {
        const on = !full && relatedPapers.has(e.a.kind === "paper" ? e.a.id : e.b.id);
        const direct = on && (focus === e.a.id || focus === e.b.id || node?.kind === "paper");
        e.el.classList.toggle("is-muted", !full && !on);
        e.el.classList.toggle("is-related", on);
        e.el.classList.toggle("is-emphasis", direct);
      });
    }

    function rebuild() {
      const valid = allPapers.filter(p => scope.value === "all" || scope.value.split(",").includes(p.type));
      [...year.options].forEach(o => { o.disabled = o.value !== "all" && !valid.some(p => String(p.year) === o.value); });
      if (year.selectedOptions[0]?.disabled) year.value="all";
      papers=valid.filter(p => year.value==="all" || String(p.year)===year.value);
      authors=new Map(); nodes=new Map(); edges=[]; hovered=null; drag=null;
      papers.forEach(p => p.people.forEach(name => {
        if (!authors.has(name)) authors.set(name,{id:"author:"+name,kind:"author",name,papers:[]});
        authors.get(name).papers.push(p);
      }));
      document.getElementById("network-paper-count").textContent=papers.length;
      document.getElementById("network-author-count").textContent=authors.size;
      select.replaceChildren(new Option("All connections","me"));
      const ag=element("optgroup");ag.label="Co-authors";
      [...authors.values()].sort((a,b)=>a.name.localeCompare(b.name)).forEach(n => ag.append(new Option(n.name+" ("+n.papers.length+")",n.id)));
      const pg=element("optgroup");pg.label="Research outputs";
      papers.forEach(p=>pg.append(new Option(p.code+" — "+p.title,p.id)));
      select.append(ag,pg);
      graph.replaceChildren();
      if (!papers.length) {
        graph.append(svgEl("text",{x:500,y:325,"text-anchor":"middle",class:"empty-network"},"No research outputs for this selection"));
        selected="me";renderDetail();return;
      }

      // Stable, readable author rails and a publication ring. Lines represent
      // authorship only; two authors are connected through their shared paper.
      const guides=svgEl("g",{class:"network-guides","aria-hidden":"true"});
      [90,170,235].forEach(r=>guides.append(svgEl("ellipse",{cx:500,cy:325,rx:r*1.12,ry:r})));
      graph.append(guides);
      const edgeLayer=svgEl("g",{"aria-hidden":"true"});
      const nodeLayer=svgEl("g",{class:"network-nodes"});
      graph.append(edgeLayer,nodeLayer);
      const self={id:"me",kind:"me",x:500,y:325,label:"Spyridon Katsoudas, all connections"};
      nodeLayer.append(addNode(self));
      papers.forEach((p,i)=>{
        const angle=papers.length===1 ? -Math.PI/2 : -Math.PI/2+i*2*Math.PI/papers.length;
        const r=papers.length>12 ? 183:158;
        const n={id:p.id,kind:"paper",paper:p,color:colors[p.type],x:500+Math.cos(angle)*r*1.13,y:325+Math.sin(angle)*r,label:p.code+": "+p.title};
        nodeLayer.append(addNode(n));
      });
      const ordered=[...authors.values()].sort((a,b)=>{
        const average=n=>n.papers.reduce((sum,p)=>sum+papers.indexOf(p),0)/n.papers.length;
        return average(a)-average(b)||b.papers.length-a.papers.length||a.name.localeCompare(b.name);
      });
      const split=Math.ceil(ordered.length/2);
      [ordered.slice(0,split),ordered.slice(split)].forEach((side,sideIndex)=>{
        side.forEach((n,i)=>{
          const progress=side.length===1 ? 0.5:i/(side.length-1);
          const inset=26*Math.sin(Math.PI*progress);
          n.x=sideIndex===0?194+inset:806-inset;
          n.y=50+progress*550;n.side=sideIndex===0?"left":"right";
          n.label=n.name+", "+plural(n.papers.length,"shared output");
          nodeLayer.append(addNode(n));
        });
      });
      function connect(a,b,color) {
        const el=svgEl("line",{class:"network-edge",stroke:color});
        edges.push({a,b,el});edgeLayer.append(el);
      }
      papers.forEach(p=>{
        const node=nodes.get(p.id);
        connect(self,node,colors[p.type]);
        p.people.forEach(name=>connect(node,authors.get(name),colors[p.type]));
      });
      positionEdges();
      if (!nodes.has(selected)) selected="me";
      choose(selected);
    }

    function setZoom(next) {
      const oldWidth=graph.getBoundingClientRect().width, oldHeight=graph.getBoundingClientRect().height;
      const centerX=(viewport.scrollLeft+viewport.clientWidth/2)/oldWidth;
      const centerY=(viewport.scrollTop+viewport.clientHeight/2)/oldHeight;
      zoom=Math.min(2.2,Math.max(1,next));
      graph.style.width=(zoom*100)+"%"; graph.style.minWidth=(zoom*740)+"px";
      viewport.scrollLeft=centerX*graph.getBoundingClientRect().width-viewport.clientWidth/2;
      viewport.scrollTop=centerY*graph.getBoundingClientRect().height-viewport.clientHeight/2;
      minus.disabled=zoom<=1;plus.disabled=zoom>=2.2;
    }
    function changeFilters() { selected="me";rebuild();setZoom(1); }
    scope.addEventListener("change",changeFilters);
    year.addEventListener("change",changeFilters);
    select.addEventListener("change",()=>choose(select.value));
    plus.addEventListener("click",()=>setZoom(zoom+0.25));
    minus.addEventListener("click",()=>setZoom(zoom-0.25));
    reset.addEventListener("click",()=>{selected="me";rebuild();setZoom(1);viewport.scrollTo({left:0,top:0});});
    rebuild();setZoom(1);
  };
})();
