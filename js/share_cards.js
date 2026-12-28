// =============================================================================
// Typing Studio — Multi-Style Shareable Report Card Studio (100% Offline Canvas)
// 支援 5 款風格 (holo / cyber / certificate / gamer / literary) × 2 種比例 (landscape 16:9 / story 9:16)
// =============================================================================

function drawRoundedRectPath(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

function wrapCanvasText(ctx, text, maxWidth, maxLines = 8) {
  const clean = String(text || '').replace(/\r\n/g, '\n').trim();
  if (!clean) return [];
  const paragraphs = clean.split('\n');
  const lines = [];
  for (const para of paragraphs) {
    if (!para.trim()) continue;
    // 有空白分隔的語系（英／歐／俄／阿）優先依單字邊界斷行，不從單字中間腰斬
    const hasSpaces = /\s/.test(para) && !/^[\u4e00-\u9fff\u3040-\u30ff]+$/.test(para.replace(/\s+/g, ''));
    const units = hasSpaces ? para.split(/(\s+)/).filter(Boolean) : Array.from(para);
    let cur = '';
    for (const unit of units) {
      const next = cur + unit;
      if (ctx.measureText(next).width > maxWidth && cur.trim().length > 0) {
        lines.push(cur.trimEnd());
        cur = unit.trimStart();
        if (lines.length >= maxLines) break;
      } else {
        cur = next;
      }
    }
    if (cur.trim() && lines.length < maxLines) lines.push(cur.trimEnd());
    if (lines.length >= maxLines) break;
  }
  if (lines.length === maxLines && clean.length > lines.join('').length + 2) {
    lines[maxLines - 1] = lines[maxLines - 1].slice(0, -1) + '…';
  }
  return lines;
}

function drawMiniHeatmapCanvas(ctx, { x, y, width, maxHeight = 260, keyStats, weakKeys, layout, dark = false }) {
  if (typeof KEY_ROWS === 'undefined') return;
  const rows = getKeyRowsForLayout(layout);
  const gap = 6;
  const offsets = [0, 0.35, 0.65, 1.1, 0];
  const columns = Math.max(...rows.map((row, i) => row.length + offsets[i]));
  const step = Math.floor((width + gap) / columns);
  const keyW = step - gap;
  const keyH = Math.min(Math.round(keyW * 0.72), Math.floor((maxHeight + gap) / rows.length) - gap);

  rows.forEach((row, rIdx) => {
    const rowY = y + rIdx * (keyH + gap);
    const offsetX = x + step * offsets[rIdx];
    row.forEach((k, cIdx) => {
      const w = k.wide ? 5 * step - gap : keyW;
      const kx = k.wide ? x + (width - w) / 2 : offsetX + cIdx * step;
      const {acc, mastered} = heatmapKeyStats(k.code, keyStats, weakKeys);

      let fill, stroke, fg;
      if (acc === null) {
        fill = dark ? 'rgba(148,163,184,0.12)' : 'rgba(148,163,184,0.16)';
        stroke = dark ? 'rgba(148,163,184,0.28)' : 'rgba(148,163,184,0.38)';
        fg = dark ? '#94a3b8' : '#64748b';
      } else if (mastered) {
        fill = dark ? 'rgba(16,185,129,0.28)' : 'rgba(16,185,129,0.22)';
        stroke = '#10b981';
        fg = dark ? '#6ee7b7' : '#065f46';
      } else if (acc >= 85) {
        fill = dark ? 'rgba(245,158,11,0.28)' : 'rgba(245,158,11,0.22)';
        stroke = '#f59e0b';
        fg = dark ? '#fcd34d' : '#92400e';
      } else {
        fill = dark ? 'rgba(244,63,94,0.28)' : 'rgba(244,63,94,0.22)';
        stroke = '#f43f5e';
        fg = dark ? '#fda4af' : '#9f1239';
      }

      drawRoundedRectPath(ctx, kx, rowY, w, keyH, 7);
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = stroke;
      ctx.stroke();

      const sym = (typeof getKeyPrimarySymbol === 'function')
        ? getKeyPrimarySymbol(k.code, layout)
        : (k.en || '');
      ctx.fillStyle = fg;
      ctx.font = `700 ${Math.max(12, Math.round(keyH * 0.42))}px "Noto Sans TC","Segoe UI",sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(k.wide ? 'SPACE' : String(sym), kx + w / 2, rowY + keyH / 2 + 1, w - 4);
    });
  });
}

function drawOfficialStamp(ctx, cx, cy, r, mainText, subText, color = '#b91c1c') {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(-0.18);

  // 外圓與內圓
  ctx.strokeStyle = color;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.stroke();

  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(0, 0, r - 8, 0, Math.PI * 2);
  ctx.stroke();

  // 中央橫幅
  ctx.fillStyle = color;
  ctx.font = `900 ${Math.round(r * 0.42)}px "Segoe UI","Noto Sans TC",sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(mainText, 0, -4);

  ctx.font = `700 ${Math.round(r * 0.21)}px "Segoe UI","Noto Sans TC",sans-serif`;
  ctx.fillText(subText, 0, r * 0.34);

  ctx.font = `700 ${Math.round(r * 0.22)}px sans-serif`;
  ctx.fillText('★ ★ ★', 0, -r * 0.48);

  ctx.restore();
}

/**
 * 渲染多風格分享戰報卡到指定 Canvas
 * @param {HTMLCanvasElement} canvas
 * @param {object} payload - { style: 'certificate'|'gamer'|'literary', ratio: 'landscape'|'story', studentName, hwTitle, teacherName, kbLabel, dateStr, acc, speed, timeStr, totalKeys, grade, passed, combo, rankTitle, passage, verifyCode, keyStats, layout }
 */
function renderShareCardToCanvas(canvas, payload) {
  const isStory = payload.ratio === 'story';
  const W = isStory ? 1080 : 1200;
  const H = isStory ? 1920 : 740;
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  // 鎖定 Canvas 預設方向為 LTR，避免阿拉伯語 <html dir="rtl"> 造成網址、驗證碼與標點錯亂
  try { ctx.direction = 'ltr'; } catch (_) {}
  const style = payload.style || 'holo';
  const fontStack = '"Noto Sans TC","Microsoft JhengHei","Segoe UI",system-ui,sans-serif';

  if (style === 'holo') {
    renderHoloCard(ctx, W, H, isStory, payload, fontStack);
  } else if (style === 'cyber') {
    renderCyberCard(ctx, W, H, isStory, payload, fontStack);
  } else if (style === 'gamer') {
    renderGamerCard(ctx, W, H, isStory, payload, fontStack);
  } else if (style === 'literary') {
    renderLiteraryCard(ctx, W, H, isStory, payload, fontStack);
  } else {
    renderCertificateCard(ctx, W, H, isStory, payload, fontStack);
  }
}

function renderCertificateCard(ctx, W, H, isStory, p, font) {
  // 象牙證書底色
  const bgGrad = ctx.createLinearGradient(0, 0, W, H);
  bgGrad.addColorStop(0, '#fdfbf7');
  bgGrad.addColorStop(1, '#f5efe2');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, W, H);

  // 雙層金色邊框
  ctx.strokeStyle = '#c89b3c';
  ctx.lineWidth = 6;
  ctx.strokeRect(24, 24, W - 48, H - 48);
  ctx.strokeStyle = '#e5c983';
  ctx.lineWidth = 2;
  ctx.strokeRect(36, 36, W - 72, H - 72);

  const padX = isStory ? 84 : 74;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';

  // 標題列
  ctx.fillStyle = '#92400e';
  ctx.font = `800 ${isStory ? 26 : 18}px ${font}`;
  ctx.fillText('TYPING STUDIO · CERTIFICATE OF ACHIEVEMENT', padX, isStory ? 120 : 88);

  const headerMaxW = W - padX * 2 - (isStory ? 220 : 160);
  ctx.fillStyle = '#1e293b';
  ctx.font = `900 ${isStory ? 56 : 38}px ${font}`;
  const titleText = p.hwTitle || p.cardTitle || 'Touch Typing Certificate';
  ctx.fillText(titleText.slice(0, isStory ? 24 : 32), padX, isStory ? 196 : 138, headerMaxW);

  ctx.fillStyle = '#475569';
  ctx.font = `600 ${isStory ? 28 : 19}px ${font}`;
  const subLine = `${p.studentName || 'Student'}${p.teacherName ? '  ·  ' + p.teacherName : ''}  ·  ${p.kbLabel || ''}  ·  ${p.dateStr || ''}${p.criteriaText ? '  ·  ' + p.criteriaText : ''}`;
  ctx.fillText(subLine, padX, isStory ? 248 : 174, headerMaxW);

  // 官方印章
  const stampR = isStory ? 96 : 62;
  const stampX = W - padX - stampR - 10;
  const stampY = isStory ? 185 : 122;
  const stampColor = p.passed === false ? '#b45309' : '#b91c1c';
  const stampLabel = p.passed === false ? 'PRACTICE' : (p.grade === 'S+' || p.grade === 'S' ? 'EXCELLENT' : 'PASS');
  drawOfficialStamp(ctx, stampX, stampY, stampR, stampLabel, `GRADE ${p.grade || 'A'}`, stampColor);

  // 4 個 KPI 卡片
  const kpis = [
    { label: p.lblAcc || 'Accuracy', value: `${p.acc}%`, color: '#059669' },
    { label: p.lblSpeed || 'Speed', value: `${p.speed}`, color: '#0284c7' },
    { label: p.timeStr ? (p.lblTime || 'Time') : (p.lblKeys || 'Total Keys'), value: p.timeStr || String(p.totalKeys || 0), color: '#7c3aed' },
    { label: p.lblGrade || 'Grade', value: p.grade || 'A', color: '#d97706' }
  ];

  const kpiY = isStory ? 330 : 206;
  const cols = isStory ? 2 : 4;
  const gap = isStory ? 24 : 18;
  const boxW = Math.floor((W - padX * 2 - gap * (cols - 1)) / cols);
  const boxH = isStory ? 175 : 108;

  kpis.forEach((k, idx) => {
    const col = idx % cols;
    const row = Math.floor(idx / cols);
    const bx = padX + col * (boxW + gap);
    const by = kpiY + row * (boxH + gap);
    drawRoundedRectPath(ctx, bx, by, boxW, boxH, 16);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = 'rgba(200,155,60,0.35)';
    ctx.stroke();

    ctx.fillStyle = '#64748b';
    ctx.font = `700 ${isStory ? 24 : 15}px ${font}`;
    ctx.fillText(k.label, bx + 22, by + (isStory ? 46 : 32));

    ctx.fillStyle = k.color;
    ctx.font = `900 ${isStory ? 62 : 38}px ${font}`;
    ctx.fillText(k.value, bx + 22, by + (isStory ? 132 : 84));
  });

  // 鍵位熱圖區
  const heatY = isStory ? 740 : 344;
  const heatBoxH = isStory ? 540 : 284;
  drawRoundedRectPath(ctx, padX, heatY, W - padX * 2, heatBoxH, 18);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = 'rgba(148,163,184,0.3)';
  ctx.stroke();

  ctx.fillStyle = '#334155';
  ctx.font = `800 ${isStory ? 28 : 17}px ${font}`;
  ctx.fillText(p.lblHeatmap || 'Key Mastery Heatmap', padX + 24, heatY + (isStory ? 48 : 34));

  drawMiniHeatmapCanvas(ctx, {
    x: padX + 24,
    y: heatY + (isStory ? 84 : 50),
    width: W - padX * 2 - 48,
    maxHeight: heatBoxH - (isStory ? 110 : 66),
    keyStats: p.keyStats, weakKeys: p.weakKeys,
    layout: p.layout,
    dark: false
  });

  // 若為直式且有文章摘要，加上文章框
  if (isStory && p.passage) {
    const pY = heatY + heatBoxH + 36;
    drawRoundedRectPath(ctx, padX, pY, W - padX * 2, 340, 18);
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(200,155,60,0.35)';
    ctx.stroke();
    ctx.fillStyle = '#334155';
    ctx.font = `600 28px ${font}`;
    const lines = wrapCanvasText(ctx, `“${p.passage}”`, W - padX * 2 - 56, 6);
    lines.forEach((ln, i) => ctx.fillText(ln, padX + 28, pY + 62 + i * 44));
  }

  // 底部驗證碼與網址（直式 9:16 分兩行避免重疊）
  if (isStory) {
    ctx.fillStyle = '#64748b';
    ctx.font = `700 18px ui-monospace,Consolas,monospace`;
    ctx.textAlign = 'left';
    ctx.fillText(p.verifyCode || '', padX, H - 102, W - padX * 2);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#92400e';
    ctx.font = `700 22px ${font}`;
    ctx.fillText('peterkuo.github.io/typing-studio', W - padX, H - 62);
  } else {
    const footY = H - 56;
    ctx.fillStyle = '#64748b';
    ctx.font = `700 13px ui-monospace,Consolas,monospace`;
    ctx.textAlign = 'left';
    ctx.fillText(p.verifyCode || '', padX, footY, W - padX * 2 - 260);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#92400e';
    ctx.font = `700 14px ${font}`;
    ctx.fillText('peterkuo.github.io/typing-studio', W - padX, footY);
  }
}

function renderGamerCard(ctx, W, H, isStory, p, font) {
  // 深色電競漸層底
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, '#090d1a');
  bg.addColorStop(0.55, '#131b3a');
  bg.addColorStop(1, '#090f1d');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // 環境光暈
  const orb1 = ctx.createRadialGradient(W * 0.85, H * 0.15, 20, W * 0.85, H * 0.15, isStory ? 460 : 340);
  orb1.addColorStop(0, 'rgba(56,189,248,0.28)');
  orb1.addColorStop(1, 'rgba(56,189,248,0)');
  ctx.fillStyle = orb1;
  ctx.fillRect(0, 0, W, H);

  const orb2 = ctx.createRadialGradient(W * 0.15, H * 0.85, 20, W * 0.15, H * 0.85, isStory ? 480 : 340);
  orb2.addColorStop(0, 'rgba(245,158,11,0.22)');
  orb2.addColorStop(1, 'rgba(245,158,11,0)');
  ctx.fillStyle = orb2;
  ctx.fillRect(0, 0, W, H);

  // 霓虹外框
  drawRoundedRectPath(ctx, 22, 22, W - 44, H - 44, 26);
  ctx.strokeStyle = 'rgba(56,189,248,0.45)';
  ctx.lineWidth = 3;
  ctx.stroke();

  const padX = isStory ? 76 : 66;
  ctx.textAlign = 'left';

  // 左上稱號與玩家資訊
  ctx.fillStyle = '#38bdf8';
  ctx.font = `800 ${isStory ? 26 : 16}px ${font}`;
  ctx.fillText(`⚡ TYPING STUDIO // ${p.rankTitle || 'RANKED REPORT'}`, padX, isStory ? 112 : 76);

  ctx.fillStyle = '#f8fafc';
  ctx.font = `900 ${isStory ? 62 : 42}px ${font}`;
  ctx.fillText((p.studentName || 'PLAYER').slice(0, 20), padX, isStory ? 192 : 128);

  ctx.fillStyle = '#94a3b8';
  ctx.font = `600 ${isStory ? 28 : 18}px ${font}`;
  ctx.fillText(`${p.hwTitle ? p.hwTitle + ' · ' : ''}${p.kbLabel || ''} · ${p.dateStr || ''}${p.criteriaText ? ' · ' + p.criteriaText : ''}`, padX, isStory ? 242 : 162, isStory ? (W - padX * 2 - 230) : (W - padX * 2 - 170));

  // 右上發光段位大徽章 (S+ / S / A / B)
  const rankR = isStory ? 105 : 68;
  const rankCx = W - padX - rankR;
  const rankCy = isStory ? 180 : 118;
  const rankGrad = ctx.createLinearGradient(rankCx - rankR, rankCy - rankR, rankCx + rankR, rankCy + rankR);
  if (p.grade === 'S+' || p.grade === 'S') {
    rankGrad.addColorStop(0, '#facc15');
    rankGrad.addColorStop(1, '#f97316');
  } else if (p.grade === 'A') {
    rankGrad.addColorStop(0, '#38bdf8');
    rankGrad.addColorStop(1, '#818cf8');
  } else {
    rankGrad.addColorStop(0, '#34d399');
    rankGrad.addColorStop(1, '#0ea5e9');
  }
  ctx.beginPath();
  ctx.arc(rankCx, rankCy, rankR, 0, Math.PI * 2);
  ctx.fillStyle = rankGrad;
  ctx.fill();

  ctx.fillStyle = '#0f172a';
  ctx.font = `900 ${isStory ? 86 : 56}px "Segoe UI",sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(p.grade || 'A', rankCx, rankCy + 4);
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';

  // 數據能量條 (Accuracy & Speed)
  const barY = isStory ? 340 : 196;
  const drawStatBar = (bx, by, bw, label, valText, ratio, c1, c2) => {
    ctx.fillStyle = '#cbd5e1';
    ctx.font = `700 ${isStory ? 26 : 16}px ${font}`;
    ctx.fillText(label, bx, by);
    ctx.textAlign = 'right';
    ctx.fillStyle = '#f8fafc';
    ctx.font = `900 ${isStory ? 36 : 24}px ${font}`;
    ctx.fillText(valText, bx + bw, by);
    ctx.textAlign = 'left';

    const trackY = by + (isStory ? 18 : 12);
    const trackH = isStory ? 22 : 14;
    drawRoundedRectPath(ctx, bx, trackY, bw, trackH, trackH / 2);
    ctx.fillStyle = 'rgba(148,163,184,0.2)';
    ctx.fill();

    const fillW = Math.max(trackH, Math.round(bw * Math.min(1, Math.max(0.05, ratio))));
    const g = ctx.createLinearGradient(bx, trackY, bx + fillW, trackY);
    g.addColorStop(0, c1);
    g.addColorStop(1, c2);
    drawRoundedRectPath(ctx, bx, trackY, fillW, trackH, trackH / 2);
    ctx.fillStyle = g;
    ctx.fill();
  };

  if (isStory) {
    const bw = W - padX * 2;
    drawStatBar(padX, barY, bw, p.lblAcc || 'ACCURACY', `${p.acc}%`, (Number(p.acc) || 0) / 100, '#10b981', '#34d399');
    drawStatBar(padX, barY + 115, bw, p.lblSpeed || 'SPEED', `${p.speed}`, Math.min(1, (Number(p.speed) || 0) / 220), '#0284c7', '#38bdf8');
    drawStatBar(padX, barY + 230, bw, p.timeStr ? (p.lblTime || 'TIME') : (p.lblCombo || 'BEST COMBO'), p.timeStr || `🔥 ${p.combo || 0}`, 0.85, '#f59e0b', '#fbbf24');
  } else {
    const bw = Math.floor((W - padX * 2 - 40) / 2);
    drawStatBar(padX, barY + 18, bw, p.lblAcc || 'ACCURACY', `${p.acc}%`, (Number(p.acc) || 0) / 100, '#10b981', '#34d399');
    drawStatBar(padX + bw + 40, barY + 18, bw, p.lblSpeed || 'SPEED', `${p.speed}  ${p.timeStr ? '· ' + p.timeStr : '· 🔥' + (p.combo || 0)}`, Math.min(1, (Number(p.speed) || 0) / 220), '#0284c7', '#38bdf8');
  }

  // 發光深色 鍵位熱圖
  const heatY = isStory ? 720 : 284;
  const heatH = isStory ? 560 : 340;
  drawRoundedRectPath(ctx, padX, heatY, W - padX * 2, heatH, 20);
  ctx.fillStyle = 'rgba(15,23,42,0.72)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(56,189,248,0.28)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = '#e2e8f0';
  ctx.font = `800 ${isStory ? 28 : 17}px ${font}`;
  ctx.fillText(`🗺️ ${p.lblHeatmap || 'KEY MASTERY RADAR'}`, padX + 24, heatY + (isStory ? 48 : 34));

  drawMiniHeatmapCanvas(ctx, {
    x: padX + 24,
    y: heatY + (isStory ? 86 : 56),
    width: W - padX * 2 - 48,
    maxHeight: heatH - (isStory ? 114 : 74),
    keyStats: p.keyStats, weakKeys: p.weakKeys,
    layout: p.layout,
    dark: true
  });

  // 底部驗證碼與網址（直式 9:16 分兩行避免重疊）
  if (isStory) {
    ctx.fillStyle = '#94a3b8';
    ctx.font = `700 18px ui-monospace,Consolas,monospace`;
    ctx.textAlign = 'left';
    ctx.fillText(p.verifyCode || '', padX, H - 102, W - padX * 2);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#38bdf8';
    ctx.font = `700 22px ${font}`;
    ctx.fillText('peterkuo.github.io/typing-studio', W - padX, H - 62);
  } else {
    const footY = H - 52;
    ctx.fillStyle = '#94a3b8';
    ctx.font = `700 13px ui-monospace,Consolas,monospace`;
    ctx.textAlign = 'left';
    ctx.fillText(p.verifyCode || '', padX, footY, W - padX * 2 - 260);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#38bdf8';
    ctx.font = `700 14px ${font}`;
    ctx.fillText('peterkuo.github.io/typing-studio', W - padX, footY);
  }
}

function renderLiteraryCard(ctx, W, H, isStory, p, font) {
  // 文青溫潤紙張底
  ctx.fillStyle = '#f6f3ec';
  ctx.fillRect(0, 0, W, H);

  // 簡約細線框
  ctx.strokeStyle = '#d6cfc2';
  ctx.lineWidth = 2;
  ctx.strokeRect(36, 36, W - 72, H - 72);

  const padX = isStory ? 96 : 88;
  ctx.textAlign = 'left';

  // 頂部標籤
  ctx.fillStyle = '#64748b';
  ctx.font = `700 ${isStory ? 24 : 15}px ${font}`;
  ctx.fillText(`TYPING STUDIO · ${p.kbLabel || ''}`, padX, isStory ? 128 : 92);

  ctx.textAlign = 'right';
  ctx.fillText(p.dateStr || '', W - padX, isStory ? 128 : 92);
  ctx.textAlign = 'left';

  // 巨大優雅引號
  ctx.fillStyle = 'rgba(148,163,184,0.35)';
  ctx.font = `900 ${isStory ? 160 : 110}px Georgia,serif`;
  ctx.fillText('“', padX - 16, isStory ? 310 : 210);

  // 文章金句或學習摘要
  const quoteText = (p.passage && p.passage.trim())
    ? p.passage.trim()
    : (p.hwTitle
      ? `${p.hwTitle} — ${p.acc}% · ${p.speed}`
      : 'Every keystroke builds muscle memory, rhythm, and fluency across languages.');

  ctx.fillStyle = '#1e293b';
  ctx.font = `700 ${isStory ? 44 : 30}px ${font}`;
  const lines = wrapCanvasText(ctx, quoteText, W - padX * 2, isStory ? 12 : 6);
  const lineH = isStory ? 72 : 50;
  const startY = isStory ? 370 : 228;
  lines.forEach((ln, idx) => {
    ctx.fillText(ln, padX, startY + idx * lineH);
  });

  // 分隔線
  const divY = isStory ? 1360 : 548;
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(padX, divY);
  ctx.lineTo(W - padX, divY);
  ctx.stroke();

  // 底部簽名與精簡成績
  ctx.fillStyle = '#0f172a';
  ctx.font = `800 ${isStory ? 40 : 26}px ${font}`;
  ctx.fillText(`— ${p.studentName || 'Student'}`, padX, divY + (isStory ? 84 : 52));

  ctx.fillStyle = '#475569';
  ctx.font = `600 ${isStory ? 28 : 18}px ${font}`;
  const statSummary = `${p.lblAcc || 'Acc'} ${p.acc}%  ·  ${p.lblSpeed || 'Speed'} ${p.speed}${p.timeStr ? '  ·  ' + p.timeStr : ''}  ·  Grade ${p.grade || 'A'}${p.criteriaText ? '  ·  ' + p.criteriaText : ''}`;
  ctx.fillText(statSummary, padX, divY + (isStory ? 142 : 90), W - padX * 2);

  // 右下簡約印記（直式 9:16 分兩行避免重疊）
  if (isStory) {
    ctx.fillStyle = '#94a3b8';
    ctx.font = `600 18px ui-monospace,Consolas,monospace`;
    ctx.textAlign = 'left';
    ctx.fillText(p.verifyCode || '', padX, H - 108, W - padX * 2);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#64748b';
    ctx.font = `700 22px ${font}`;
    ctx.fillText('peterkuo.github.io/typing-studio', W - padX, H - 68);
  } else {
    const footY = H - 62;
    ctx.fillStyle = '#94a3b8';
    ctx.font = `600 13px ui-monospace,Consolas,monospace`;
    ctx.textAlign = 'left';
    ctx.fillText(p.verifyCode || '', padX, footY, W - padX * 2 - 260);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#64748b';
    ctx.font = `700 14px ${font}`;
    ctx.fillText('peterkuo.github.io/typing-studio', W - padX, footY);
  }
}


// =============================================================================
// ✨ 超炫視覺輔助繪圖元件 (Holographic Foil / Ring Gauge / Cyber Grid)
// =============================================================================

function drawHexagonPath(ctx, cx, cy, r) {
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 3) * i - Math.PI / 2;
    const x = cx + r * Math.cos(angle);
    const y = cy + r * Math.sin(angle);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
}

function drawSparkleStar(ctx, x, y, size, color, alpha = 0.85) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x, y - size);
  ctx.quadraticCurveTo(x + size * 0.16, y - size * 0.16, x + size, y);
  ctx.quadraticCurveTo(x + size * 0.16, y + size * 0.16, x, y + size);
  ctx.quadraticCurveTo(x - size * 0.16, y + size * 0.16, x - size, y);
  ctx.quadraticCurveTo(x - size * 0.16, y - size * 0.16, x, y - size);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawTechCorners(ctx, x, y, w, h, len, color, lw = 3) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = lw;
  ctx.lineCap = 'square';
  // Top-left
  ctx.beginPath();
  ctx.moveTo(x, y + len); ctx.lineTo(x, y); ctx.lineTo(x + len, y);
  // Top-right
  ctx.moveTo(x + w - len, y); ctx.lineTo(x + w, y); ctx.lineTo(x + w, y + len);
  // Bottom-left
  ctx.moveTo(x, y + h - len); ctx.lineTo(x, y + h); ctx.lineTo(x + len, y + h);
  // Bottom-right
  ctx.moveTo(x + w - len, y + h); ctx.lineTo(x + w, y + h); ctx.lineTo(x + w, y + h - len);
  ctx.stroke();
  ctx.restore();
}

function drawRingGauge(ctx, { cx, cy, r, thickness, ratio, c1, c2, valueText, labelText, subText = '', font }) {
  ctx.save();
  // 背景軌道環
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(148,163,184,0.18)';
  ctx.lineWidth = thickness;
  ctx.stroke();

  // 進度發光環
  const clamped = Math.max(0.03, Math.min(1, Number(ratio) || 0));
  const startA = -Math.PI / 2;
  const endA = startA + Math.PI * 2 * clamped;
  const grad = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
  grad.addColorStop(0, c1);
  grad.addColorStop(1, c2);

  ctx.shadowColor = c2;
  ctx.shadowBlur = 18;
  ctx.beginPath();
  ctx.arc(cx, cy, r, startA, endA);
  ctx.strokeStyle = grad;
  ctx.lineWidth = thickness;
  ctx.lineCap = 'round';
  ctx.stroke();
  ctx.shadowBlur = 0;

  // 內圈光暈底
  const innerR = r - thickness * 0.9;
  const innerGrad = ctx.createRadialGradient(cx, cy, 4, cx, cy, innerR);
  innerGrad.addColorStop(0, 'rgba(30,41,59,0.55)');
  innerGrad.addColorStop(1, 'rgba(15,23,42,0.85)');
  ctx.beginPath();
  ctx.arc(cx, cy, innerR, 0, Math.PI * 2);
  ctx.fillStyle = innerGrad;
  ctx.fill();

  // 中央數值與標籤
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#ffffff';
  ctx.font = `900 ${Math.round(r * 0.52)}px ${font}`;
  ctx.fillText(valueText, cx, cy - (subText ? r * 0.14 : r * 0.06));

  ctx.fillStyle = '#94a3b8';
  ctx.font = `800 ${Math.round(r * 0.21)}px ${font}`;
  ctx.fillText(labelText, cx, cy + (subText ? r * 0.26 : r * 0.34));

  if (subText) {
    ctx.fillStyle = c2;
    ctx.font = `700 ${Math.round(r * 0.18)}px ${font}`;
    ctx.fillText(subText, cx, cy + r * 0.52);
  }
  ctx.restore();
}

function drawHoloHexBadge(ctx, cx, cy, r, grade, font) {
  ctx.save();
  const isTop = grade === 'S+' || grade === 'S';
  const c1 = isTop ? '#fde047' : (grade === 'A' ? '#38bdf8' : '#34d399');
  const c2 = isTop ? '#f97316' : (grade === 'A' ? '#a855f7' : '#06b6d4');

  // 外層脈衝光環
  const aura = ctx.createRadialGradient(cx, cy, r * 0.4, cx, cy, r * 1.48);
  aura.addColorStop(0, isTop ? 'rgba(250,204,21,0.42)' : 'rgba(168,85,247,0.38)');
  aura.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.arc(cx, cy, r * 1.48, 0, Math.PI * 2);
  ctx.fill();

  // 外框六角形（雷射漸層）
  const borderGrad = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
  borderGrad.addColorStop(0, '#ffffff');
  borderGrad.addColorStop(0.35, c1);
  borderGrad.addColorStop(0.7, c2);
  borderGrad.addColorStop(1, '#f472b6');

  ctx.shadowColor = c1;
  ctx.shadowBlur = 24;
  drawHexagonPath(ctx, cx, cy, r);
  ctx.fillStyle = borderGrad;
  ctx.fill();
  ctx.shadowBlur = 0;

  // 內層六角形深色底
  drawHexagonPath(ctx, cx, cy, r * 0.87);
  const innerGrad = ctx.createLinearGradient(cx, cy - r, cx, cy + r);
  innerGrad.addColorStop(0, '#1e1b4b');
  innerGrad.addColorStop(1, '#090d1f');
  ctx.fillStyle = innerGrad;
  ctx.fill();

  // 頂部小皇冠 / 星星標誌
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = c1;
  ctx.font = `900 ${Math.round(r * 0.24)}px ${font}`;
  ctx.fillText(isTop ? '👑' : '✦', cx, cy - r * 0.52);

  // 中央發光段位文字
  const txtGrad = ctx.createLinearGradient(cx, cy - r * 0.35, cx, cy + r * 0.4);
  txtGrad.addColorStop(0, '#ffffff');
  txtGrad.addColorStop(0.55, c1);
  txtGrad.addColorStop(1, c2);
  ctx.fillStyle = txtGrad;
  ctx.font = `900 ${Math.round(r * 0.78)}px "Segoe UI",${font}`;
  ctx.fillText(grade || 'A', cx, cy + r * 0.08);

  // 底部 RANK 字樣
  ctx.fillStyle = 'rgba(226,232,240,0.85)';
  ctx.font = `800 ${Math.round(r * 0.17)}px ${font}`;
  ctx.fillText('RANK', cx, cy + r * 0.56);
  ctx.restore();
}

/**
 * ✨ 炫彩雷射卡 (Holographic Foil Card)
 */
function renderHoloCard(ctx, W, H, isStory, p, font) {
  // 1. 深空寶石紫藍漸層底
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, '#070616');
  bg.addColorStop(0.45, '#130f2e');
  bg.addColorStop(0.75, '#0b1836');
  bg.addColorStop(1, '#060914');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // 2. 霓虹星雲光球
  const orbs = [
    { x: W * 0.85, y: H * 0.14, r: isStory ? 520 : 380, c: 'rgba(192,132,252,0.34)' },
    { x: W * 0.14, y: H * 0.26, r: isStory ? 440 : 320, c: 'rgba(56,189,248,0.28)' },
    { x: W * 0.78, y: H * 0.84, r: isStory ? 480 : 350, c: 'rgba(244,114,182,0.24)' },
    { x: W * 0.18, y: H * 0.88, r: isStory ? 420 : 300, c: 'rgba(52,211,153,0.20)' }
  ];
  orbs.forEach(o => {
    const g = ctx.createRadialGradient(o.x, o.y, 10, o.x, o.y, o.r);
    g.addColorStop(0, o.c);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
  });

  // 3. 斜向彩虹雷射閃卡反光帶 (Prismatic Foil Sheen)
  ctx.save();
  ctx.translate(W * 0.5, H * 0.5);
  ctx.rotate(-0.42);
  const foil = ctx.createLinearGradient(-W, -200, W, 200);
  foil.addColorStop(0.00, 'rgba(255,255,255,0)');
  foil.addColorStop(0.28, 'rgba(56,189,248,0.08)');
  foil.addColorStop(0.42, 'rgba(192,132,252,0.14)');
  foil.addColorStop(0.50, 'rgba(255,255,255,0.16)');
  foil.addColorStop(0.58, 'rgba(244,114,182,0.13)');
  foil.addColorStop(0.72, 'rgba(250,204,21,0.08)');
  foil.addColorStop(1.00, 'rgba(255,255,255,0)');
  ctx.fillStyle = foil;
  ctx.fillRect(-W * 1.2, -H * 0.24, W * 2.4, H * 0.48);

  // 第二條細反光光束
  ctx.fillStyle = 'rgba(255,255,255,0.07)';
  ctx.fillRect(-W * 1.2, H * 0.30, W * 2.4, 28);
  ctx.restore();

  // 4. 精緻閃卡星芒點綴 (Deterministic positions — no random flicker)
  const stars = [
    [0.08, 0.12, 13, '#38bdf8'], [0.92, 0.08, 16, '#fde047'], [0.52, 0.09, 10, '#f472b6'],
    [0.95, 0.42, 12, '#c084fc'], [0.05, 0.56, 14, '#34d399'], [0.89, 0.72, 11, '#38bdf8'],
    [0.12, 0.90, 15, '#fde047'], [0.64, 0.92, 10, '#f472b6']
  ];
  stars.forEach(([sx, sy, sz, col]) => {
    drawSparkleStar(ctx, W * sx, H * sy, isStory ? sz * 1.35 : sz, col, 0.85);
  });

  // 5. 炫彩金屬雙層外框 + 科技護角
  const holoBorder = ctx.createLinearGradient(0, 0, W, H);
  holoBorder.addColorStop(0, '#38bdf8');
  holoBorder.addColorStop(0.25, '#c084fc');
  holoBorder.addColorStop(0.5, '#f472b6');
  holoBorder.addColorStop(0.75, '#facc15');
  holoBorder.addColorStop(1, '#34d399');

  drawRoundedRectPath(ctx, 20, 20, W - 40, H - 40, 28);
  ctx.strokeStyle = holoBorder;
  ctx.lineWidth = 4;
  ctx.stroke();

  drawRoundedRectPath(ctx, 32, 32, W - 64, H - 64, 20);
  ctx.strokeStyle = 'rgba(255,255,255,0.16)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  drawTechCorners(ctx, 42, 42, W - 84, H - 84, isStory ? 34 : 24, '#38bdf8', 3);

  const padX = isStory ? 76 : 64;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';

  // 6. 頂部炫彩徽章標籤 & 玩家名稱
  const pillW = isStory ? 480 : 350;
  const pillH = isStory ? 44 : 30;
  const pillY = isStory ? 78 : 56;
  drawRoundedRectPath(ctx, padX, pillY, pillW, pillH, pillH / 2);
  const pillGrad = ctx.createLinearGradient(padX, pillY, padX + pillW, pillY);
  pillGrad.addColorStop(0, 'rgba(56,189,248,0.26)');
  pillGrad.addColorStop(0.5, 'rgba(192,132,252,0.28)');
  pillGrad.addColorStop(1, 'rgba(244,114,182,0.26)');
  ctx.fillStyle = pillGrad;
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.28)';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  ctx.fillStyle = '#e0f2fe';
  ctx.font = `800 ${isStory ? 22 : 14}px ${font}`;
  ctx.fillText(`✦ TYPING STUDIO · ${String(p.rankTitle || 'PRO TYPIST').toUpperCase()}`, padX + 18, pillY + (isStory ? 30 : 20), pillW - 32);

  // 玩家大名（白金漸層）
  const nameY = isStory ? 192 : 132;
  const nameGrad = ctx.createLinearGradient(padX, nameY - 40, padX + 400, nameY + 10);
  nameGrad.addColorStop(0, '#ffffff');
  nameGrad.addColorStop(0.6, '#e0f2fe');
  nameGrad.addColorStop(1, '#c4b5fd');
  ctx.fillStyle = nameGrad;
  ctx.font = `900 ${isStory ? 64 : 44}px ${font}`;
  ctx.fillText((p.studentName || 'PLAYER').slice(0, 18), padX, nameY, W - padX * 2 - (isStory ? 230 : 190));

  // 副標：模式 / 鍵盤 / 日期
  ctx.fillStyle = '#cbd5e1';
  ctx.font = `600 ${isStory ? 26 : 17}px ${font}`;
  const subTxt = `${p.hwTitle ? p.hwTitle + ' · ' : ''}${p.kbLabel || ''} · ${p.dateStr || ''}`;
  ctx.fillText(subTxt, padX, nameY + (isStory ? 44 : 30), W - padX * 2 - (isStory ? 230 : 190));

  // 右上六角形炫彩段位徽章
  const hexR = isStory ? 112 : 74;
  drawHoloHexBadge(ctx, W - padX - hexR, isStory ? 184 : 124, hexR, p.grade || 'A', font);

  // 7. 核心發光儀表板（圓形雙環 + 玻璃質感數據卡片）
  if (isStory) {
    const gaugeY = 470;
    const gr = 148;
    drawRingGauge(ctx, {
      cx: padX + gr + 24, cy: gaugeY, r: gr, thickness: 22,
      ratio: (Number(p.acc) || 0) / 100,
      c1: '#34d399', c2: '#38bdf8',
      valueText: `${p.acc}%`,
      labelText: (p.lblAcc || 'ACCURACY').toUpperCase(),
      subText: p.passed === false ? 'PRACTICE' : 'VERIFIED ✓',
      font
    });
    drawRingGauge(ctx, {
      cx: W - padX - gr - 24, cy: gaugeY, r: gr, thickness: 22,
      ratio: Math.min(1, (Number(p.speed) || 0) / 180),
      c1: '#f472b6', c2: '#facc15',
      valueText: `${p.speed}`,
      labelText: (p.lblSpeed || 'SPEED').toUpperCase(),
      subText: 'KPM',
      font
    });

    // 3 顆玻璃膠囊卡 (Combo / Keys / Criteria)
    const pillRowY = 678;
    const pills = [
      { label: p.timeStr ? (p.lblTime || 'TIME') : (p.lblCombo || 'BEST COMBO'), val: p.timeStr || `🔥 ${p.combo || 0}`, col: '#fbbf24' },
      { label: p.lblKeys || 'TOTAL KEYS', val: `${p.totalKeys || 0}`, col: '#38bdf8' },
      { label: 'STATUS', val: p.passed === false ? 'KEEP GOING' : 'PASSED ★', col: '#34d399' }
    ];
    const gap = 18;
    const pw = Math.floor((W - padX * 2 - gap * 2) / 3);
    pills.forEach((item, idx) => {
      const px = padX + idx * (pw + gap);
      drawRoundedRectPath(ctx, px, pillRowY, pw, 120, 18);
      ctx.fillStyle = 'rgba(255,255,255,0.06)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.16)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.fillStyle = '#94a3b8';
      ctx.font = `700 20px ${font}`;
      ctx.fillText(item.label, px + pw / 2, pillRowY + 42, pw - 16);
      ctx.fillStyle = item.col;
      ctx.font = `900 38px ${font}`;
      ctx.fillText(item.val, px + pw / 2, pillRowY + 94, pw - 16);
    });
    ctx.textAlign = 'left';

    // 41 鍵霓虹熱圖
    const heatY = 842;
    const heatH = 560;
    drawRoundedRectPath(ctx, padX, heatY, W - padX * 2, heatH, 24);
    ctx.fillStyle = 'rgba(15,23,42,0.68)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(192,132,252,0.35)';
    ctx.lineWidth = 1.8;
    ctx.stroke();

    ctx.fillStyle = '#f1f5f9';
    ctx.font = `800 28px ${font}`;
    ctx.fillText(`🗺️ ${p.lblHeatmap || 'KEY MASTERY HEATMAP'}`, padX + 28, heatY + 52);

    drawMiniHeatmapCanvas(ctx, {
      x: padX + 26, y: heatY + 86,
      width: W - padX * 2 - 52, maxHeight: heatH - 114,
      keyStats: p.keyStats, weakKeys: p.weakKeys, layout: p.layout, dark: true
    });

    // 文章摘要或激勵語
    const quoteBoxY = heatY + heatH + 34;
    drawRoundedRectPath(ctx, padX, quoteBoxY, W - padX * 2, 230, 22);
    ctx.fillStyle = 'rgba(255,255,255,0.05)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(56,189,248,0.26)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = '#e2e8f0';
    ctx.font = `700 28px ${font}`;
    const qText = (p.passage && p.passage.trim())
      ? `“${p.passage.trim()}”`
      : `✨ ${p.criteriaText || '17 Languages · 100% Free & Offline Touch Typing'}`;
    const qLines = wrapCanvasText(ctx, qText, W - padX * 2 - 56, 4);
    qLines.forEach((ln, i) => ctx.fillText(ln, padX + 28, quoteBoxY + 68 + i * 44));
  } else {
    // 橫式 16:9 緊湊高能佈局：左側雙圓環＋數據膠囊，右側霓虹 鍵位熱圖
    const leftW = 368;
    const gaugeY = 296;
    const gr = 78;
    drawRingGauge(ctx, {
      cx: padX + gr + 4, cy: gaugeY, r: gr, thickness: 14,
      ratio: (Number(p.acc) || 0) / 100,
      c1: '#34d399', c2: '#38bdf8',
      valueText: `${p.acc}%`,
      labelText: (p.lblAcc || 'ACC').toUpperCase(),
      font
    });
    drawRingGauge(ctx, {
      cx: padX + leftW - gr - 4, cy: gaugeY, r: gr, thickness: 14,
      ratio: Math.min(1, (Number(p.speed) || 0) / 180),
      c1: '#f472b6', c2: '#facc15',
      valueText: `${p.speed}`,
      labelText: (p.lblSpeed || 'SPEED').toUpperCase(),
      font
    });

    // 左下 2 顆發光數據卡
    const miniY = 412;
    const miniW = Math.floor((leftW - 14) / 2);
    const minis = [
      { lbl: p.timeStr ? (p.lblTime || 'TIME') : (p.lblCombo || 'COMBO'), val: p.timeStr || `🔥 ${p.combo || 0}`, col: '#fbbf24' },
      { lbl: p.lblKeys || 'KEYS', val: `${p.totalKeys || 0}`, col: '#38bdf8' }
    ];
    minis.forEach((m, i) => {
      const mx = padX + i * (miniW + 14);
      drawRoundedRectPath(ctx, mx, miniY, miniW, 92, 16);
      ctx.fillStyle = 'rgba(255,255,255,0.06)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.16)';
      ctx.lineWidth = 1.4;
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.fillStyle = '#94a3b8';
      ctx.font = `700 13px ${font}`;
      ctx.fillText(m.lbl, mx + miniW / 2, miniY + 30, miniW - 12);
      ctx.fillStyle = m.col;
      ctx.font = `900 30px ${font}`;
      ctx.fillText(m.val, mx + miniW / 2, miniY + 72, miniW - 12);
    });

    // 左底狀態條
    drawRoundedRectPath(ctx, padX, 520, leftW, 74, 16);
    ctx.fillStyle = 'rgba(52,211,153,0.10)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(52,211,153,0.34)';
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.fillStyle = '#6ee7b7';
    ctx.font = `800 18px ${font}`;
    ctx.fillText(p.passed === false ? '⚡ KEEP PRACTICING' : '🏆 CHALLENGE CLEARED', padX + leftW / 2, 552);
    ctx.fillStyle = '#cbd5e1';
    ctx.font = `600 13px ${font}`;
    ctx.fillText(p.criteriaText || '17 Languages · Offline Ready', padX + leftW / 2, 578, leftW - 20);
    ctx.textAlign = 'left';

    // 右側霓虹 鍵位熱圖大面板
    const heatX = padX + leftW + 26;
    const heatW = W - heatX - padX;
    const heatY = 216;
    const heatH = 378;
    drawRoundedRectPath(ctx, heatX, heatY, heatW, heatH, 22);
    ctx.fillStyle = 'rgba(15,23,42,0.68)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(192,132,252,0.35)';
    ctx.lineWidth = 1.8;
    ctx.stroke();

    ctx.fillStyle = '#f1f5f9';
    ctx.font = `800 17px ${font}`;
    ctx.fillText(`🗺️ ${p.lblHeatmap || 'KEY MASTERY HEATMAP'}`, heatX + 22, heatY + 36);

    drawMiniHeatmapCanvas(ctx, {
      x: heatX + 20, y: heatY + 58,
      width: heatW - 40, maxHeight: heatH - 76,
      keyStats: p.keyStats, weakKeys: p.weakKeys, layout: p.layout, dark: true
    });
  }

  // 8. 底部驗證碼與網址
  if (isStory) {
    ctx.fillStyle = '#94a3b8';
    ctx.font = `700 18px ui-monospace,Consolas,monospace`;
    ctx.textAlign = 'left';
    ctx.fillText(p.verifyCode || '', padX, H - 104, W - padX * 2);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#38bdf8';
    ctx.font = `800 22px ${font}`;
    ctx.fillText('peterkuo.github.io/typing-studio', W - padX, H - 62);
  } else {
    const footY = H - 56;
    ctx.fillStyle = '#94a3b8';
    ctx.font = `700 13px ui-monospace,Consolas,monospace`;
    ctx.textAlign = 'left';
    ctx.fillText(p.verifyCode || '', padX, footY, W - padX * 2 - 280);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#38bdf8';
    ctx.font = `800 15px ${font}`;
    ctx.fillText('peterkuo.github.io/typing-studio', W - padX, footY);
  }
}

/**
 * ⚡ 賽博霓虹 (Cyberpunk Synthwave / F1 Telemetry HUD)
 */
function renderCyberCard(ctx, W, H, isStory, p, font) {
  // 1. 賽博深黑紫底
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#05020f');
  bg.addColorStop(0.55, '#140529');
  bg.addColorStop(1, '#1f0633');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // 2. 復古合成波落日圓盤 (Synthwave Sun)
  const sunX = W * 0.5;
  const sunY = isStory ? H * 0.80 : H * 0.76;
  const sunR = isStory ? 260 : 185;
  const sunGrad = ctx.createLinearGradient(sunX, sunY - sunR, sunX, sunY + sunR);
  sunGrad.addColorStop(0, 'rgba(250,204,21,0.42)');
  sunGrad.addColorStop(0.45, 'rgba(244,63,94,0.34)');
  sunGrad.addColorStop(1, 'rgba(168,85,247,0.08)');
  ctx.save();
  ctx.beginPath();
  ctx.arc(sunX, sunY, sunR, 0, Math.PI * 2);
  ctx.fillStyle = sunGrad;
  ctx.fill();
  // 落日橫向掃描切割線
  ctx.fillStyle = '#140529';
  for (let i = 0; i < 6; i++) {
    const sy = sunY + i * (sunR * 0.14);
    ctx.fillRect(sunX - sunR, sy, sunR * 2, 4 + i * 2.2);
  }
  ctx.restore();

  // 3. 透視雷射網格地平線 (Perspective Neon Grid)
  const horizonY = isStory ? H * 0.80 : H * 0.78;
  ctx.save();
  ctx.strokeStyle = 'rgba(236,72,153,0.36)';
  ctx.lineWidth = 1.6;
  // 橫線
  for (let i = 0; i <= 7; i++) {
    const t = Math.pow(i / 7, 1.75);
    const y = horizonY + t * (H - horizonY);
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }
  // 放射線
  ctx.strokeStyle = 'rgba(34,211,238,0.28)';
  for (let i = -8; i <= 8; i++) {
    ctx.beginPath();
    ctx.moveTo(W / 2 + i * 32, horizonY);
    ctx.lineTo(W / 2 + i * (isStory ? 260 : 210), H);
    ctx.stroke();
  }
  ctx.restore();

  // 4. 速度斜紋與霓虹雙色邊框
  ctx.save();
  ctx.strokeStyle = '#22d3ee';
  ctx.lineWidth = 3;
  ctx.strokeRect(22, 22, W - 44, H - 44);
  ctx.strokeStyle = '#ec4899';
  ctx.lineWidth = 2;
  ctx.strokeRect(30, 30, W - 60, H - 60);
  drawTechCorners(ctx, 16, 16, W - 32, H - 32, isStory ? 44 : 32, '#facc15', 4);
  ctx.restore();

  const padX = isStory ? 74 : 62;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';

  // 5. 頂部賽博 HUD 標題（帶雙色色差特效）
  ctx.fillStyle = '#22d3ee';
  ctx.font = `900 ${isStory ? 24 : 15}px ui-monospace,Consolas,${font}`;
  ctx.fillText(`// CYBER TELEMETRY · TYPING STUDIO`, padX, isStory ? 96 : 68);

  const playerText = (p.studentName || 'RUNNER').slice(0, 18);
  const titleY = isStory ? 176 : 122;
  const titleSize = isStory ? 66 : 46;
  ctx.font = `900 ${titleSize}px ${font}`;
  // 紅藍霓虹色差陰影
  ctx.fillStyle = 'rgba(236,72,153,0.75)';
  ctx.fillText(playerText, padX + 4, titleY + 2, W - padX * 2 - (isStory ? 220 : 180));
  ctx.fillStyle = 'rgba(34,211,238,0.75)';
  ctx.fillText(playerText, padX - 3, titleY - 1, W - padX * 2 - (isStory ? 220 : 180));
  ctx.fillStyle = '#ffffff';
  ctx.fillText(playerText, padX, titleY, W - padX * 2 - (isStory ? 220 : 180));

  ctx.fillStyle = '#f472b6';
  ctx.font = `700 ${isStory ? 26 : 17}px ${font}`;
  ctx.fillText(`${p.hwTitle ? p.hwTitle + ' // ' : ''}${p.kbLabel || ''} // ${p.dateStr || ''}`, padX, titleY + (isStory ? 42 : 28), W - padX * 2 - (isStory ? 220 : 180));

  // 右上斜切霓虹段位方塊
  const boxS = isStory ? 180 : 122;
  const boxX = W - padX - boxS;
  const boxY = isStory ? 66 : 52;
  ctx.save();
  ctx.shadowColor = '#ec4899';
  ctx.shadowBlur = 22;
  drawRoundedRectPath(ctx, boxX, boxY, boxS, boxS, 16);
  const rGrad = ctx.createLinearGradient(boxX, boxY, boxX + boxS, boxY + boxS);
  rGrad.addColorStop(0, '#ec4899');
  rGrad.addColorStop(1, '#22d3ee');
  ctx.fillStyle = rGrad;
  ctx.fill();
  ctx.shadowBlur = 0;

  drawRoundedRectPath(ctx, boxX + 5, boxY + 5, boxS - 10, boxS - 10, 12);
  ctx.fillStyle = '#090314';
  ctx.fill();

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#facc15';
  ctx.font = `900 ${isStory ? 84 : 56}px "Segoe UI",sans-serif`;
  ctx.fillText(p.grade || 'A', boxX + boxS / 2, boxY + boxS * 0.48);
  ctx.fillStyle = '#22d3ee';
  ctx.font = `800 ${isStory ? 20 : 13}px ui-monospace,monospace`;
  ctx.fillText(p.passed === false ? 'TRAINING' : 'OVERDRIVE', boxX + boxS / 2, boxY + boxS * 0.82);
  ctx.restore();
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';

  // 6. 霓虹 HUD 數據面板 (SPEED / ACCURACY / COMBO / KEYS)
  const cards = [
    { lbl: (p.lblSpeed || 'SPEED').toUpperCase(), val: `${p.speed}`, unit: 'KPM', col: '#22d3ee' },
    { lbl: (p.lblAcc || 'ACCURACY').toUpperCase(), val: `${p.acc}%`, unit: 'PRECISION', col: '#34d399' },
    { lbl: p.timeStr ? (p.lblTime || 'TIME').toUpperCase() : (p.lblCombo || 'COMBO').toUpperCase(), val: p.timeStr || `${p.combo || 0}x`, unit: 'STREAK', col: '#facc15' },
    { lbl: (p.lblKeys || 'KEYS').toUpperCase(), val: `${p.totalKeys || 0}`, unit: 'STROKES', col: '#f472b6' }
  ];

  const cardY = isStory ? 290 : 196;
  const cols = isStory ? 2 : 4;
  const gap = isStory ? 22 : 16;
  const cw = Math.floor((W - padX * 2 - gap * (cols - 1)) / cols);
  const ch = isStory ? 172 : 114;

  cards.forEach((c, idx) => {
    const col = idx % cols;
    const row = Math.floor(idx / cols);
    const cx = padX + col * (cw + gap);
    const cy = cardY + row * (ch + gap);

    drawRoundedRectPath(ctx, cx, cy, cw, ch, 14);
    ctx.fillStyle = 'rgba(10,5,24,0.82)';
    ctx.fill();
    ctx.strokeStyle = c.col;
    ctx.lineWidth = 2;
    ctx.stroke();

    // 頂部霓虹光條
    ctx.fillStyle = c.col;
    ctx.fillRect(cx + 16, cy, cw - 32, 4);

    ctx.fillStyle = '#94a3b8';
    ctx.font = `800 ${isStory ? 20 : 13}px ui-monospace,${font}`;
    ctx.fillText(c.lbl, cx + 20, cy + (isStory ? 44 : 30), cw - 32);

    ctx.save();
    ctx.shadowColor = c.col;
    ctx.shadowBlur = 12;
    ctx.fillStyle = '#ffffff';
    ctx.font = `900 ${isStory ? 60 : 40}px ${font}`;
    ctx.fillText(c.val, cx + 20, cy + (isStory ? 118 : 82), cw - 32);
    ctx.restore();

    ctx.fillStyle = c.col;
    ctx.font = `800 ${isStory ? 16 : 11}px ui-monospace,monospace`;
    ctx.fillText(c.unit, cx + 20, cy + (isStory ? 150 : 102));
  });

  // 7. 賽博 鍵位雷達熱圖
  const heatY = isStory ? 702 : 336;
  const heatH = isStory ? 560 : 300;
  drawRoundedRectPath(ctx, padX, heatY, W - padX * 2, heatH, 18);
  ctx.fillStyle = 'rgba(8,4,20,0.84)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(34,211,238,0.45)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#22d3ee';
  ctx.font = `900 ${isStory ? 26 : 16}px ui-monospace,${font}`;
  ctx.fillText(`▶ ${p.lblHeatmap || 'KEY NEURAL RADAR'}`, padX + 24, heatY + (isStory ? 46 : 34));

  drawMiniHeatmapCanvas(ctx, {
    x: padX + 24, y: heatY + (isStory ? 82 : 52),
    width: W - padX * 2 - 48, maxHeight: heatH - (isStory ? 110 : 68),
    keyStats: p.keyStats, weakKeys: p.weakKeys, layout: p.layout, dark: true
  });

  // 8. 底部驗證碼與網址
  if (isStory) {
    ctx.fillStyle = '#cbd5e1';
    ctx.font = `700 18px ui-monospace,Consolas,monospace`;
    ctx.textAlign = 'left';
    ctx.fillText(p.verifyCode || '', padX, H - 104, W - padX * 2);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#facc15';
    ctx.font = `900 22px ui-monospace,${font}`;
    ctx.fillText('peterkuo.github.io/typing-studio', W - padX, H - 62);
  } else {
    const footY = H - 52;
    ctx.fillStyle = '#cbd5e1';
    ctx.font = `700 13px ui-monospace,Consolas,monospace`;
    ctx.textAlign = 'left';
    ctx.fillText(p.verifyCode || '', padX, footY, W - padX * 2 - 280);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#facc15';
    ctx.font = `900 15px ui-monospace,${font}`;
    ctx.fillText('peterkuo.github.io/typing-studio', W - padX, footY);
  }
}
