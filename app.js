(function () {
  'use strict';

  // ── Constants ──────────────────────────────────────────────────────────────
  const ARROW_OFFSET = 9;

  // ── DOM refs ───────────────────────────────────────────────────────────────
  const detailPanel = document.getElementById('detail-panel');
  const filterBar   = document.getElementById('stage-filters');
  const btnPrev     = document.getElementById('prev-stage');
  const btnNext     = document.getElementById('next-stage');
  const legendEl    = document.getElementById('legend');

  // ── State ──────────────────────────────────────────────────────────────────
  let activeStageIdx = 0;
  let activeNodeId   = null;
  let activeEdgeIdx  = null;

  // ── Build lookup maps ──────────────────────────────────────────────────────
  const nodeMap = {};
  NODES.forEach(n => { nodeMap[n.id] = n; });

  // ── SVG setup — static viewBox, no pan/zoom ────────────────────────────────
  const PAD  = 40;
  const minX = Math.min(...NODES.map(n => n.x - n.r)) - PAD;
  const minY = -PAD;
  const maxX = Math.max(...NODES.map(n => n.x + n.r)) + PAD;
  const maxY = Math.max(...NODES.map(n => n.y + n.r)) + PAD;
  const VB_W = maxX - minX;
  const VB_H = maxY - minY;

  const svg = d3.select('#graph')
    .attr('viewBox', `${minX} ${minY} ${VB_W} ${VB_H}`)
    .attr('preserveAspectRatio', 'xMidYMid meet');

  const root = svg.append('g').attr('class', 'root');

  svg.on('click', () => clearAll());

  // ── Arrow markers ──────────────────────────────────────────────────────────
  const defs = svg.append('defs');

  function makeMarker(id, color) {
    defs.append('marker')
      .attr('id', id)
      .attr('viewBox', '0 -5 10 10')
      .attr('refX', 9).attr('refY', 0)
      .attr('markerWidth', 5).attr('markerHeight', 5)
      .attr('orient', 'auto')
      .append('path').attr('d', 'M0,-5L10,0L0,5').attr('fill', color);
  }

  makeMarker('arrow-primary',   '#aaa');
  makeMarker('arrow-secondary', '#ccc');
  makeMarker('arrow-dashed',    '#ccc');

  // ── Row background bands ───────────────────────────────────────────────────
  const ROW_BANDS = [
    { label: 'Prosecution',        y: 0,   h: 165 },
    { label: 'Courts & Case Flow', y: 165, h: 370 },
    { label: 'Defense',            y: 510, h: 120 },
    { label: 'Sentencing & After', y: 620, h: 100 },
  ];

  root.selectAll('.row-band').data(ROW_BANDS).enter().append('rect')
    .attr('class', 'row-band')
    .attr('x', minX).attr('y', d => d.y)
    .attr('width', VB_W).attr('height', d => d.h)
    .attr('fill', '#f0ede6').attr('opacity', 1);

  root.selectAll('.row-label').data(ROW_BANDS).enter().append('text')
    .attr('class', 'row-label')
    .attr('x', minX + 8).attr('y', d => d.y + 14)
    .attr('font-size', '9px').attr('fill', '#bbb')
    .attr('font-family', 'system-ui, sans-serif')
    .attr('letter-spacing', '0.08em')
    .text(d => d.label.toUpperCase());

  // ── Edge helpers ───────────────────────────────────────────────────────────
  function edgePath(edge) {
    const s = nodeMap[edge.source];
    const t = nodeMap[edge.target];
    const dx = t.x - s.x, dy = t.y - s.y;
    const len = Math.hypot(dx, dy);
    const ux = dx / len, uy = dy / len;
    const x1 = s.x + ux * (s.r + 2);
    const y1 = s.y + uy * (s.r + 2);
    const x2 = t.x - ux * (t.r + ARROW_OFFSET);
    const y2 = t.y - uy * (t.r + ARROW_OFFSET);
    const c = edge.curve || 0;
    const mx = (x1 + x2) / 2 + (-uy) * c;
    const my = (y1 + y2) / 2 + ux * c;
    return `M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`;
  }

  function edgeLabelTransform(edge) {
    const s = nodeMap[edge.source];
    const t = nodeMap[edge.target];
    const dx = t.x - s.x, dy = t.y - s.y;
    const len = Math.hypot(dx, dy);
    const ux = dx / len, uy = dy / len;
    const x1 = s.x + ux * (s.r + 2), y1 = s.y + uy * (s.r + 2);
    const x2 = t.x - ux * (t.r + ARROW_OFFSET), y2 = t.y - uy * (t.r + ARROW_OFFSET);
    const c = edge.curve || 0;
    const cpx = (x1 + x2) / 2 + (-uy) * c;
    const cpy = (y1 + y2) / 2 + ux * c;
    const lx = 0.25 * x1 + 0.5 * cpx + 0.25 * x2;
    const ly = 0.25 * y1 + 0.5 * cpy + 0.25 * y2;
    let angle = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
    if (angle > 90)  angle -= 180;
    if (angle < -90) angle += 180;
    const aRad = angle * Math.PI / 180;
    const LPAD = 9;
    const ox = Math.sin(aRad) * LPAD;
    const oy = -Math.cos(aRad) * LPAD;
    return `translate(${lx + ox},${ly + oy}) rotate(${angle})`;
  }

  function edgeNormalColor(d) {
    return d.style === 'primary' ? '#b0b0b0' : '#d0d0d0';
  }

  // ── Draw edges ─────────────────────────────────────────────────────────────
  const edgeGroup = root.append('g').attr('class', 'edges');

  // Visible edge paths
  const edgePaths = edgeGroup.selectAll('.edge')
    .data(EDGES).enter().append('path')
      .attr('class', d => `edge edge-${d.style}`)
      .attr('d', edgePath)
      .attr('fill', 'none')
      .attr('stroke', edgeNormalColor)
      .attr('stroke-width', d => d.style === 'primary' ? 2 : 1.2)
      .attr('stroke-dasharray', d => d.style === 'dashed' ? '6,4' : 'none')
      .attr('marker-end', d => `url(#arrow-${d.style})`);

  // Edge labels
  const edgeLabels = edgeGroup.selectAll('.edge-label')
    .data(EDGES.filter(e => e.label)).enter().append('text')
      .attr('class', 'edge-label')
      .attr('text-anchor', 'middle')
      .attr('font-size', '8.5px')
      .attr('fill', '#c0c0c0')
      .attr('font-family', 'system-ui, sans-serif')
      .attr('pointer-events', 'none')
      .each(function(d) {
        d3.select(this).attr('transform', edgeLabelTransform(d)).text(d.label);
      });

  // Transparent hit areas (wider, on top)
  edgeGroup.selectAll('.edge-hit')
    .data(EDGES).enter().append('path')
      .attr('class', 'edge-hit')
      .attr('d', edgePath)
      .attr('fill', 'none')
      .attr('stroke', 'transparent')
      .attr('stroke-width', 14)
      .style('cursor', d => d.description ? 'pointer' : 'default')
      .on('mouseenter', function(event, d) {
        const idx = EDGES.indexOf(d);
        if (idx === activeEdgeIdx) return;
        d3.select(edgePaths.nodes()[idx])
          .attr('stroke', d.style === 'primary' ? '#888' : '#aaa');
        const li = edgeLabels.data().findIndex(ld => ld === d);
        if (li >= 0) d3.select(edgeLabels.nodes()[li]).attr('fill', '#888');
      })
      .on('mouseleave', function(event, d) {
        const idx = EDGES.indexOf(d);
        if (idx === activeEdgeIdx) return;
        d3.select(edgePaths.nodes()[idx]).attr('stroke', edgeNormalColor(d));
        const li = edgeLabels.data().findIndex(ld => ld === d);
        if (li >= 0) d3.select(edgeLabels.nodes()[li]).attr('fill', '#c0c0c0');
      })
      .on('click', function(event, d) {
        event.stopPropagation();
        if (d.description) selectEdge(EDGES.indexOf(d));
      });

  // ── Draw nodes ─────────────────────────────────────────────────────────────
  const visibleNodes = NODES.filter(n => !n.waypoint);
  const nodeGroup = root.append('g').attr('class', 'nodes');

  const nodeGs = nodeGroup.selectAll('.node')
    .data(visibleNodes).enter().append('g')
      .attr('class', 'node')
      .attr('data-id', d => d.id)
      .attr('transform', d => `translate(${d.x},${d.y})`)
      .style('cursor', 'pointer')
      .on('click', (event, d) => {
        event.stopPropagation();
        selectNode(d.id);
      });

  nodeGs.append('circle').attr('class', 'node-halo')
    .attr('r', d => d.r + 6)
    .attr('fill', d => TYPE_META[d.type].color)
    .attr('opacity', 0);

  nodeGs.append('circle').attr('class', 'node-circle')
    .attr('r', d => d.r)
    .attr('fill', d => TYPE_META[d.type].color)
    .attr('stroke', 'white')
    .attr('stroke-width', 2.5);

  nodeGs.each(function(d) {
    const g = d3.select(this);
    const lines = d.label.split('\n');
    const lineCount = lines.length;
    let fontSize = d.r >= 50 ? 13 : d.r >= 38 ? 11 : d.r >= 30 ? 10 : 9;
    if (lineCount >= 3 && d.r < 50) fontSize = Math.min(fontSize, 9.5);
    if (lineCount >= 3 && d.r >= 50) fontSize = Math.min(fontSize, 12);
    if (lineCount >= 4) fontSize = Math.min(fontSize, d.r >= 50 ? 10.5 : 8.5);
    const lineH = fontSize * 1.3;
    const totalH = lines.length * lineH;
    lines.forEach((line, i) => {
      g.append('text').attr('class', 'node-text')
        .attr('text-anchor', 'middle')
        .attr('y', -totalH / 2 + lineH * i + lineH / 2)
        .attr('dy', '0.35em')
        .attr('font-size', `${fontSize}px`)
        .attr('font-family', 'system-ui, sans-serif')
        .attr('font-weight', '500')
        .attr('fill', TYPE_META[d.type].textColor)
        .attr('pointer-events', 'none')
        .text(line);
    });
  });

  nodeGs.on('mouseenter', function(event, d) {
    if (d.id !== activeNodeId) {
      d3.select(this).select('.node-halo').attr('opacity', 0.15);
    }
  }).on('mouseleave', function(event, d) {
    if (d.id !== activeNodeId) {
      d3.select(this).select('.node-halo').attr('opacity', 0);
    }
  });

  // ── Waypoint nodes ─────────────────────────────────────────────────────────
  const waypointGs = []; // collect for filter

  NODES.filter(n => n.waypoint).forEach(wn => {
    // SR sits on the CC→Probation dashed line
    const hostEdge = EDGES.find(e =>
      e.source === 'criminal_court' && e.target === 'probation' && e.style === 'dashed'
    );
    if (!hostEdge) return;

    // Evaluate quadratic bezier at T=0.35
    const s  = nodeMap[hostEdge.source];
    const tn = nodeMap[hostEdge.target];
    const dx = tn.x - s.x, dy = tn.y - s.y;
    const len = Math.hypot(dx, dy);
    const ux = dx / len, uy = dy / len;
    const x1 = s.x + ux * (s.r + 2),  y1 = s.y + uy * (s.r + 2);
    const x2 = tn.x - ux * (tn.r + ARROW_OFFSET), y2 = tn.y - uy * (tn.r + ARROW_OFFSET);
    const c = hostEdge.curve || 0;
    const cpx = (x1 + x2) / 2 + (-uy) * c;
    const cpy = (y1 + y2) / 2 + ux * c;
    const T = 0.35;
    const wx = (1-T)*(1-T)*x1 + 2*(1-T)*T*cpx + T*T*x2;
    const wy = (1-T)*(1-T)*y1 + 2*(1-T)*T*cpy + T*T*y2;

    const meta = TYPE_META[wn.type];
    const waypointG = root.append('g')
      .attr('class', 'waypoint-node')
      .attr('transform', `translate(${wx},${wy})`)
      .style('cursor', 'pointer');

    // Main dot
    waypointG.append('circle')
      .attr('r', 7)
      .attr('fill', meta.color)
      .attr('stroke', 'white')
      .attr('stroke-width', 2);

    // Hover pill (hidden by default)
    const pill = waypointG.append('g')
      .attr('class', 'waypoint-pill')
      .attr('transform', 'translate(0,-22)')
      .style('display', 'none');

    const labelText = wn.shortLabel;
    const tw = labelText.length * 5.5 + 16;
    pill.append('rect')
      .attr('x', -tw / 2).attr('y', -10)
      .attr('width', tw).attr('height', 18)
      .attr('rx', 9)
      .attr('fill', meta.color)
      .attr('stroke', meta.textColor)
      .attr('stroke-width', 1.5)
      .attr('opacity', 0.95);
    pill.append('text')
      .attr('text-anchor', 'middle')
      .attr('font-size', '9px')
      .attr('font-family', 'system-ui, sans-serif')
      .attr('font-weight', '600')
      .attr('fill', meta.textColor)
      .attr('dy', '0.35em')
      .text(labelText);

    waypointG
      .on('mouseenter', () => pill.style('display', null))
      .on('mouseleave', () => pill.style('display', 'none'))
      .on('click', function(event) {
        event.stopPropagation();
        selectWaypoint(wn);
      });

    waypointGs.push({ g: waypointG, node: wn });
  });

  // ── Stage filter pills ─────────────────────────────────────────────────────
  STAGES.forEach((stage, i) => {
    const btn = document.createElement('button');
    btn.className = 'stage-pill' + (i === 0 ? ' active' : '');
    btn.textContent = stage.label;
    btn.dataset.idx = i;
    btn.addEventListener('click', () => setStage(i));
    filterBar.appendChild(btn);
  });

  btnPrev.addEventListener('click', () => setStage(Math.max(0, activeStageIdx - 1)));
  btnNext.addEventListener('click', () => setStage(Math.min(STAGES.length - 1, activeStageIdx + 1)));

  function setStage(idx) {
    activeStageIdx = idx;
    document.querySelectorAll('.stage-pill').forEach((el, i) => {
      el.classList.toggle('active', i === idx);
    });
    applyFilter();
  }

  function applyFilter() {
    const stageId = STAGES[activeStageIdx].id;

    nodeGs.attr('opacity', d => stageId === 'all' ? 1 : d.stages.includes(stageId) ? 1 : 0.12);

    edgePaths.attr('opacity', d => {
      if (stageId === 'all') return 1;
      const s = nodeMap[d.source], t = nodeMap[d.target];
      return (s.stages.includes(stageId) || t.stages.includes(stageId)) ? 1 : 0.06;
    });

    edgeLabels.attr('opacity', d => {
      if (stageId === 'all') return 1;
      const s = nodeMap[d.source], t = nodeMap[d.target];
      return (s.stages.includes(stageId) || t.stages.includes(stageId)) ? 1 : 0.06;
    });

    waypointGs.forEach(({ g, node: wn }) => {
      const op = stageId === 'all' ? 1 : wn.stages.includes(stageId) ? 1 : 0.12;
      g.attr('opacity', op);
    });
  }

  // ── Selection ──────────────────────────────────────────────────────────────
  function clearAll() {
    activeNodeId  = null;
    activeEdgeIdx = null;
    nodeGs.select('.node-halo').attr('opacity', 0);
    nodeGs.select('.node-circle').attr('stroke', 'white').attr('stroke-width', 2.5);
    edgePaths.attr('stroke', edgeNormalColor);
    edgeLabels.attr('fill', '#c0c0c0');
    renderEmpty();
  }

  function selectNode(id) {
    activeNodeId  = id;
    activeEdgeIdx = null;
    edgePaths.attr('stroke', edgeNormalColor);
    edgeLabels.attr('fill', '#c0c0c0');
    nodeGs.select('.node-halo').attr('opacity', d => d.id === id ? 0.2 : 0);
    nodeGs.select('.node-circle')
      .attr('stroke', d => d.id === id ? TYPE_META[d.type].textColor : 'white')
      .attr('stroke-width', d => d.id === id ? 3.5 : 2.5);
    if (id) renderDetail(nodeMap[id]);
    else renderEmpty();
  }

  function selectWaypoint(wn) {
    // Show detail panel for the waypoint node, no circle outline needed
    activeNodeId  = null;
    activeEdgeIdx = null;
    nodeGs.select('.node-halo').attr('opacity', 0);
    nodeGs.select('.node-circle').attr('stroke', 'white').attr('stroke-width', 2.5);
    edgePaths.attr('stroke', edgeNormalColor);
    edgeLabels.attr('fill', '#c0c0c0');
    renderDetail(wn);
  }

  function selectEdge(idx) {
    activeEdgeIdx = idx;
    activeNodeId  = null;
    nodeGs.select('.node-halo').attr('opacity', 0);
    nodeGs.select('.node-circle').attr('stroke', 'white').attr('stroke-width', 2.5);
    edgePaths.attr('stroke', (d, i) =>
      i === idx ? (d.style === 'primary' ? '#666' : '#888') : edgeNormalColor(d)
    );
    const edge = EDGES[idx];
    const li = edgeLabels.data().findIndex(d => d === edge);
    edgeLabels.attr('fill', (d, i) => i === li ? '#444' : '#c0c0c0');
    renderEdgeDetail(edge);
  }

  // ── Detail panel ───────────────────────────────────────────────────────────
  function renderDetail(node) {
    const meta = TYPE_META[node.type];
    const stages = node.stages
      .map(s => STAGES.find(x => x.id === s)?.label || s)
      .filter(Boolean);
    const detailsHtml = formatDetails(node.details);
    const linksHtml = (node.links || []).map(l =>
      `<a class="detail-link" href="${l.url}" target="_blank" rel="noopener noreferrer">${l.label} ↗</a>`
    ).join('');
    detailPanel.innerHTML = `
      <div class="detail-header">
        <span class="detail-badge" style="background:${meta.color}22;color:${meta.textColor}">${meta.label}</span>
        <h2 class="detail-title">${node.label.replace(/\n/g, '<br>')}</h2>
        <p class="detail-desc">${node.description}</p>
      </div>
      <div class="detail-stages">
        <span class="detail-stages-label">Active at</span>
        ${stages.map(s => `<span class="stage-tag">${s}</span>`).join('')}
      </div>
      <div class="detail-body">${detailsHtml}</div>
      ${linksHtml ? `<div class="detail-links">${linksHtml}</div>` : ''}
    `;
  }

  function renderEdgeDetail(edge) {
    const s = nodeMap[edge.source];
    const t = nodeMap[edge.target];
    detailPanel.innerHTML = `
      <div class="detail-header">
        <span class="detail-badge" style="background:#f0f0f0;color:#999">Connection</span>
        <h2 class="detail-title">${s.shortLabel} → ${t.shortLabel}</h2>
        ${edge.label ? `<p class="detail-desc">${edge.label}</p>` : ''}
      </div>
      <div class="detail-body"><p>${edge.description}</p></div>
    `;
  }

  function formatDetails(text) {
    return text.split('\n\n').map(block => {
      const lines = block.split('\n');
      const bullets = lines.filter(l => l.trim().startsWith('•'));
      if (bullets.length > 0) {
        let html = '';
        lines.forEach(l => {
          const trimmed = l.trim();
          if (trimmed.startsWith('•')) {
            html += `<li>${trimmed.slice(1).trim()}</li>`;
          } else if (trimmed) {
            html += `<p>${trimmed}</p>`;
          }
        });
        return html.includes('<li>') ? html.replace(/(<li>.*<\/li>)/s, '<ul>$1</ul>') : html;
      }
      return `<p>${block.replace(/\n/g, '<br>')}</p>`;
    }).join('');
  }

  function renderEmpty() {
    detailPanel.innerHTML = `
      <div class="detail-empty">
        <div class="detail-empty-icon">⚖</div>
        <p>Select any institution or connection to learn about its role in the system.</p>
      </div>
    `;
  }

  // ── Legend (collapsible) ───────────────────────────────────────────────────
  let legendOpen = false;

  const legendToggle = document.createElement('button');
  legendToggle.className = 'legend-toggle';
  legendToggle.innerHTML = 'Legend <span class="legend-caret">&#9650;</span>';
  legendEl.appendChild(legendToggle);

  const legendBody = document.createElement('div');
  legendBody.className = 'legend-body';
  legendBody.style.display = 'none';
  legendEl.appendChild(legendBody);

  const legendTitle = document.createElement('div');
  legendTitle.className = 'legend-title';
  legendTitle.textContent = 'Institution type';
  legendBody.appendChild(legendTitle);

  Object.entries(TYPE_META).forEach(([, meta]) => {
    const item = document.createElement('div');
    item.className = 'legend-item';
    item.innerHTML = `<span class="legend-dot" style="background:${meta.color}"></span><span>${meta.label}</span>`;
    legendBody.appendChild(item);
  });

  const edgeTitle = document.createElement('div');
  edgeTitle.className = 'legend-title';
  edgeTitle.style.marginTop = '10px';
  edgeTitle.textContent = 'Connection type';
  legendBody.appendChild(edgeTitle);

  [
    { dash: 'none', label: 'Primary flow',     color: '#b0b0b0', w: 2   },
    { dash: 'none', label: 'Appears before',   color: '#d0d0d0', w: 1.2 },
    { dash: '6,3',  label: 'Conditional path', color: '#d0d0d0', w: 1.2 },
  ].forEach(e => {
    const item = document.createElement('div');
    item.className = 'legend-item';
    item.innerHTML = `
      <svg width="22" height="10" style="flex-shrink:0">
        <line x1="0" y1="5" x2="22" y2="5"
          stroke="${e.color}" stroke-width="${e.w}"
          stroke-dasharray="${e.dash}"/>
      </svg>
      <span>${e.label}</span>`;
    legendBody.appendChild(item);
  });

  legendToggle.addEventListener('click', () => {
    legendOpen = !legendOpen;
    legendBody.style.display = legendOpen ? 'block' : 'none';
    legendToggle.querySelector('.legend-caret').innerHTML = legendOpen ? '&#9660;' : '&#9650;';
  });

  // ── Init ───────────────────────────────────────────────────────────────────
  renderEmpty();
  applyFilter();

})();
