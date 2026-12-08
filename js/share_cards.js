// =============================================================================
// Typing Studio — Multi-Style Shareable Report Card Studio (100% Offline Canvas)
// 支援 3 款風格 (certificate / gamer / literary) × 2 種比例 (landscape 16:9 / story 9:16)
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

function drawMiniHeatmapCanvas(ctx, { x, y, width, maxHeight = 260, keyStats, layout, dark = false }) {
  if (typeof KEY_ROWS === 'undefined') return;
  const rows = KEY_ROWS.slice(0, 4); // 前 4 排為 40 個字元鍵
  const gap = 6;
  const keyW = Math.floor((width - gap * 10) / 11.4);
  const keyH = Math.max(24, Math.min(Math.round(keyW * 0.72), Math.floor((maxHeight - gap * 3) / 4)));
  const rowOffsets = [0, keyW * 0.35, keyW * 0.65, keyW * 1.1];

  rows.forEach((row, rIdx) => {
    const rowY = y + rIdx * (keyH + gap);
    const offsetX = x + (rowOffsets[rIdx] || 0);
    row.forEach((k, cIdx) => {
      const kx = offsetX + cIdx * (keyW + gap);
      const st = (keyStats && keyStats[k.code]) || null;
      const total = st ? ((st.hits || 0) + (st.errs || 0)) : 0;
      const acc = total > 0 ? Math.round(((st.hits || 0) / total) * 100) : null;

      let fill, stroke, fg;
      if (acc === null) {
        fill = dark ? 'rgba(148,163,184,0.12)' : 'rgba(148,163,184,0.16)';
        stroke = dark ? 'rgba(148,163,184,0.28)' : 'rgba(148,163,184,0.38)';
        fg = dark ? '#94a3b8' : '#64748b';
      } else if (acc >= 95) {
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

      drawRoundedRectPath(ctx, kx, rowY, keyW, keyH, 7);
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
      ctx.fillText(String(sym).slice(0, 2), kx + keyW / 2, rowY + keyH / 2 + 1);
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
  const style = payload.style || 'certificate';
  const fontStack = '"Noto Sans TC","Microsoft JhengHei","Segoe UI",system-ui,sans-serif';

  if (style === 'gamer') {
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

  // 41 鍵熱圖區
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
  ctx.fillText(p.lblHeatmap || '41-Key Mastery Heatmap', padX + 24, heatY + (isStory ? 48 : 34));

  drawMiniHeatmapCanvas(ctx, {
    x: padX + 24,
    y: heatY + (isStory ? 84 : 50),
    width: W - padX * 2 - 48,
    maxHeight: heatBoxH - (isStory ? 110 : 66),
    keyStats: p.keyStats,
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

  // 發光深色 41 鍵熱圖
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
  ctx.fillText(`🗺️ ${p.lblHeatmap || '41-KEY MASTERY RADAR'}`, padX + 24, heatY + (isStory ? 48 : 34));

  drawMiniHeatmapCanvas(ctx, {
    x: padX + 24,
    y: heatY + (isStory ? 86 : 56),
    width: W - padX * 2 - 48,
    maxHeight: heatH - (isStory ? 114 : 74),
    keyStats: p.keyStats,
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
