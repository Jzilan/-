const JINYONG_PROSE_CSS = "\n  [data-jy-prose] :is(.jy-prose-piece,.jy-prose-inline) {\n    --prose-paper:#191310; --prose-panel:#241915; --prose-soft:#39241c;\n    --prose-ink:#f0e4cf; --prose-title:#ffe8b9; --prose-muted:#c7b299;\n    --prose-gold:#dfc082; --prose-rule:#9a7148; --prose-hair:#5e4632;\n    --prose-accent:#ef9c81; --prose-jade:#edce92; --prose-accent-line:#ba4735;\n    --prose-seriffont:\"Noto Serif SC\",\"Noto Serif CJK SC\",\"Songti SC\",STSong,SimSun,serif;\n    --prose-display:\"STKaiti\",\"Kaiti SC\",KaiTi,\"Noto Serif SC\",\"Songti SC\",serif;\n    box-sizing:border-box;\n    color:var(--prose-ink);\n    color-scheme:dark;\n    text-shadow:none;\n  }\n  [data-jy-prose=\"handbook\"] :is(.jy-prose-piece,.jy-prose-inline) {\n    --prose-paper:#10191a; --prose-panel:#172725; --prose-soft:#223b35;\n    --prose-ink:#efe5cf; --prose-title:#f8e8c5; --prose-muted:#bcc6b5;\n    --prose-gold:#cca96e; --prose-rule:#8d754e; --prose-hair:#39504a;\n    --prose-accent:#ffac94; --prose-jade:#95d8c5; --prose-accent-line:#d44734;\n  }\n  [data-jy-prose] .jy-prose-piece {\n    container-type:inline-size;\n    min-width:0;\n    max-width:100%;\n    margin-block:.75em;\n    font-family:var(--prose-seriffont);\n    line-height:1.75;\n    overflow-wrap:anywhere;\n  }\n  [data-jy-prose-font=\"large\"] .jy-prose-piece { font-size:1.125em; }\n  [data-jy-prose] .jy-engraving { display:block; pointer-events:none; flex:none; }\n  [data-jy-prose=\"opening\"] .jy-engraving-handbook,\n  [data-jy-prose=\"handbook\"] .jy-engraving-opening { display:none; }\n  [data-jy-prose] .jy-prose-heading {\n    position:relative; isolation:isolate; overflow:hidden;\n    display:grid; align-items:center; grid-template-columns:auto minmax(0,1fr);\n    column-gap:clamp(.85em,3cqi,1.7em);\n    min-height:clamp(8.2em,20cqi,10.1em);\n    padding:1.1em clamp(1.15em,4.1cqi,2.6em);\n    border:1px solid var(--prose-rule); border-block-color:#c5a26c;\n    background:radial-gradient(ellipse at 18% 20%,#67332970,transparent 65%),\n      linear-gradient(100deg,#35201a,#40241c 42%,#332621 86%);\n    color:var(--prose-title);\n  }\n  [data-jy-prose=\"handbook\"] .jy-prose-heading {\n    background:repeating-linear-gradient(90deg,transparent 0 4px,#bcd0b509 4px 5px),\n      linear-gradient(105deg,#182a27,#1c3531 55%,#253d38);\n  }\n  [data-jy-prose] .jy-prose-heading::before {\n    content:\"\"; position:absolute; inset:6px; border:clamp(1.15em,4cqi,2.4em) solid transparent; z-index:1; pointer-events:none;\n    border-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='104' height='104' viewBox='0 0 104 104'%3E%3Cdefs%3E%3Cg id='c' fill='none' stroke='%23cfa66e' stroke-width='1.2'%3E%3Cpath d='M2 42V2h40M6 31V6h25M9 24V9h15v5h-8v5h-5m-8 14q9 0 9-6 0-5-4-4m24-17q0 8-6 8-4 0-3-4M3 37q5-2 8 0L4 40m32-37q-2 5 0 8l4-7'/%3E%3C/g%3E%3C/defs%3E%3Cuse href='%23c'/%3E%3Cuse href='%23c' transform='translate(104 0) scale(-1 1)'/%3E%3Cuse href='%23c' transform='translate(0 104) scale(1 -1)'/%3E%3Cuse href='%23c' transform='translate(104 104) scale(-1 -1)'/%3E%3C/svg%3E\") 44;\n  }\n  [data-jy-prose] .jy-prose-heading::after {\n    content:\"\"; position:absolute; z-index:1; inset:4px; pointer-events:none;\n    border:1px solid color-mix(in srgb,var(--prose-gold) 38%,transparent);\n    background:linear-gradient(var(--prose-gold),var(--prose-gold)) left top/25% 1px no-repeat,\n      linear-gradient(var(--prose-gold),var(--prose-gold)) right bottom/17% 1px no-repeat;\n  }\n  [data-jy-prose] .jy-engraving-horizon {\n    position:absolute; right:.3em; bottom:.25em; width:55%; height:calc(100% - .55em);\n    z-index:-1; opacity:.95;\n    mask-image:linear-gradient(90deg,transparent,#000 22%);\n  }\n  [data-jy-prose] .jy-prose-heading > .jy-engraving-crest {\n    width:clamp(3.2em,11cqi,5.1em); height:auto; aspect-ratio:1;\n    filter:drop-shadow(0 3px 4px #080c0a88);\n  }\n  [data-jy-prose=\"opening\"] .jy-prose-heading > .jy-engraving-crest { transform:rotate(-3deg); }\n  [data-jy-prose] .jy-prose-heading-copy { min-width:0; padding-inline-end:23%; }\n  [data-jy-prose] .jy-prose-heading-meta { display:flex; align-items:center; flex-wrap:wrap; gap:.22em .67em; margin:0 0 .34em; }\n  [data-jy-prose] .jy-prose-heading-meta :is(.jy-prose-date,.jy-prose-act) { margin:0; text-indent:0; line-height:1.6; letter-spacing:.055em; }\n  [data-jy-prose] .jy-prose-act {\n    padding:.11em .52em; border:1px solid #c08e60; border-radius:1px;\n    color:#ffe2b0; background:#762c23;\n    font:600 .74em/1.6 var(--prose-seriffont);\n  }\n  [data-jy-prose=\"handbook\"] .jy-prose-act {\n    background:#1c3d36; border-color:#9f865d;\n    box-shadow:inset 2px 0 #d4533a; color:#e9d4a6;\n  }\n  [data-jy-prose] .jy-prose-date { color:var(--prose-gold); font:550 .78em/1.6 var(--prose-seriffont); }\n  [data-jy-prose] .jy-floor-story {\n    color:var(--prose-title); margin:0; padding:0; border:0;\n    font:700 clamp(1.5em,5.8cqi,2.65em)/1.28 var(--prose-display);\n    letter-spacing:.09em; text-shadow:0 2px 2px #130e0b9c;\n  }\n  [data-jy-prose=\"handbook\"] .jy-floor-story { font-family:var(--prose-seriffont); font-weight:650; letter-spacing:.055em; }\n  [data-jy-prose] .jy-prose-speech { display:flex; align-items:flex-start; gap:.78em; }\n  [data-jy-prose] .jy-prose-player { flex-direction:row-reverse; }\n  [data-jy-prose] .jy-prose-avatar {\n    box-sizing:border-box; display:grid; place-items:center; position:relative;\n    width:2.68em; height:2.68em; flex:none; border:1px solid #c09660; border-radius:4px;\n    color:#ffe4ad; background:radial-gradient(ellipse at 30% 20%,#a64734,#69291f 58%,#361b16);\n    box-shadow:inset 0 0 0 2px #492a1e,inset 0 0 0 3px #c79e6c,0 2px 3px #0004;\n    font:700 1.04em/1 var(--prose-display);\n  }\n  [data-jy-prose] .jy-prose-avatar::after {\n    content:\"\"; position:absolute; inset:5px; z-index:1; pointer-events:none;\n    border:1px solid #e1be7c59; border-radius:inherit;\n  }\n  [data-jy-prose] .jy-prose-avatar > .jy-custom-portrait {\n    position:absolute; inset:0; width:100%; height:100%; object-fit:cover;\n    border-radius:inherit; opacity:0;\n  }\n  [data-jy-prose] .jy-prose-avatar.has-custom-portrait > .jy-custom-portrait { opacity:1; }\n  [data-jy-prose=\"handbook\"] .jy-prose-avatar {\n    border-radius:50%; background:radial-gradient(ellipse at 34% 23%,#589b8b,#285248 46%,#142b26 81%);\n    box-shadow:inset 0 0 0 2px #2d332c,inset 0 0 0 3px #c4a66c,0 2px 3px #0006;\n  }\n  [data-jy-prose] .jy-prose-speech-copy { min-width:0; max-width:calc(100% - 3.5em); display:grid; gap:.25em; }\n  [data-jy-prose] .jy-prose-player .jy-prose-speech-copy { justify-items:end; }\n  [data-jy-prose] .jy-prose-speech-lines { min-width:0; display:grid; justify-items:start; gap:.32em; }\n  [data-jy-prose] .jy-prose-player .jy-prose-speech-lines { justify-items:end; }\n  [data-jy-prose] :is(.jy-floor-speaker,.jy-floor-skill) { color:var(--prose-jade); font-weight:700; }\n  [data-jy-prose] .jy-prose-speech-copy > .jy-floor-speaker {\n    display:flex; align-items:center; gap:.55em; color:var(--prose-gold); font-size:.84em;\n    letter-spacing:.1em; line-height:1.35;\n  }\n  [data-jy-prose] .jy-prose-speech-copy > .jy-floor-speaker::after {\n    content:\"\"; width:2.5em; height:1px; background:linear-gradient(90deg,var(--prose-rule),transparent);\n  }\n  [data-jy-prose] .jy-prose-player .jy-floor-speaker { flex-direction:row-reverse; }\n  [data-jy-prose] .jy-prose-player .jy-floor-speaker::after { transform:scaleX(-1); }\n  [data-jy-prose] .jy-prose-bubble {\n    box-sizing:border-box; max-width:100%; margin:0; padding:.4em .9em;\n    color:var(--prose-ink); border:1px solid var(--prose-hair); border-inline-start:2px solid var(--prose-gold);\n    border-radius:1px 6px 6px 1px;\n    background:linear-gradient(110deg,var(--prose-soft),var(--prose-panel) 85%);\n    box-shadow:inset 0 1px #e7bf8a0a; white-space:pre-wrap;\n  }\n  [data-jy-prose] .jy-prose-player .jy-prose-bubble {\n    border-inline:1px solid var(--prose-hair); border-inline-end:2px solid var(--prose-accent-line);\n    border-radius:6px 1px 1px 6px; background:linear-gradient(250deg,var(--prose-soft),var(--prose-panel) 85%);\n  }\n  [data-jy-prose] .jy-prose-inline-dialogue .jy-floor-speaker { margin-inline-end:.2em; }\n  [data-jy-prose] .jy-floor-scene { text-align:center; padding:.3em 0 .42em; }\n  [data-jy-prose] .jy-prose-divider {\n    width:min(31em,97%); margin:0 auto .2em; display:flex; align-items:center; gap:.42em;\n    color:var(--prose-gold);\n  }\n  [data-jy-prose] .jy-prose-divider .jy-engraving-wing { flex:1 1 0; width:0; height:auto; }\n  [data-jy-prose] .jy-prose-divider .jy-engraving-wing:last-child { transform:scaleX(-1); }\n  [data-jy-prose] .jy-prose-divider .jy-engraving-passage { width:clamp(3.35em,13cqi,5.3em); height:auto; }\n  [data-jy-prose] .jy-prose-scene-line > strong { padding:.05em .9em; position:relative; }\n  [data-jy-prose] .jy-prose-scene-line > strong::before,[data-jy-prose] .jy-prose-scene-line > strong::after {\n    content:\"\"; position:absolute; top:.44em; width:.35em; height:.35em; opacity:.8; transform:rotate(45deg);\n    border:1px solid var(--prose-rule); background:var(--prose-panel);\n  }\n  [data-jy-prose] .jy-prose-scene-line > strong::before { left:.12em; }\n  [data-jy-prose] .jy-prose-scene-line > strong::after { right:.12em; }\n  [data-jy-prose] .jy-prose-scene-line { display:grid; justify-items:center; gap:.15em; line-height:1.4; }\n  [data-jy-prose] .jy-prose-scene-line > strong { color:var(--prose-title); font:650 1.18em/1.45 var(--prose-seriffont); letter-spacing:.13em; }\n  [data-jy-prose] .jy-prose-label { display:block; color:var(--prose-muted); font-size:.77em; line-height:1.5; letter-spacing:.055em; }\n  [data-jy-prose] .jy-prose-description { margin:.35em 0 0; color:var(--prose-muted); font-size:.93em; line-height:1.8; white-space:pre-wrap; }\n  [data-jy-prose] .jy-floor-scene .jy-prose-description { max-width:38em; margin:.4em auto 0; text-wrap:pretty; }\n  [data-jy-prose] .jy-prose-special {\n    box-sizing:border-box; position:relative; padding:.72em .98em;\n    border:1px solid var(--prose-hair); border-left:2px solid var(--prose-rule); border-radius:2px;\n    background:linear-gradient(110deg,var(--prose-soft),var(--prose-panel) 65%);\n  }\n  [data-jy-prose] .jy-prose-special::before {\n    content:\"\"; position:absolute; top:-1px; left:0; width:2.3em; height:1px; background:var(--prose-gold); pointer-events:none;\n  }\n  [data-jy-prose] .jy-prose-technique {\n    display:grid; grid-template-columns:auto minmax(0,1fr); align-items:center;\n    isolation:isolate; overflow:hidden; column-gap:clamp(.65em,2.7cqi,1.45em);\n    min-height:7.6em; padding:.9em clamp(1.05em,5%,2.8em) 1em clamp(1.8em,6%,3.6em);\n    border:1px solid var(--prose-rule); border-radius:2px 5px 4px 2px;\n    background:repeating-linear-gradient(0deg,transparent 0 3px,#e4c39008 3px 4px),\n      linear-gradient(103deg,#43271e,#312019 54%,#42291e);\n    box-shadow:inset 4px 0 #2c1914,inset 5px 0 #866042,inset -3px 0 var(--prose-panel),\n      inset -4px 0 var(--prose-rule),inset 0 0 0 4px var(--prose-panel),inset 0 0 0 5px var(--prose-hair);\n  }\n  [data-jy-prose=\"handbook\"] .jy-prose-technique {\n    background:repeating-linear-gradient(90deg,transparent 0 4px,#a0b6920a 4px 5px),\n      repeating-linear-gradient(0deg,transparent 0 3px,#dfc38d06 3px 4px),\n      linear-gradient(108deg,#27382d,#1b2f2a 52%,#243c32);\n    box-shadow:inset 4px 0 #17221d,inset 5px 0 #716c4b,inset -3px 0 #192922,\n      inset -4px 0 var(--prose-rule),inset 0 0 0 4px var(--prose-panel),inset 0 0 0 5px var(--prose-hair);\n  }\n  [data-jy-prose] .jy-prose-technique::before {\n    content:\"\"; position:absolute; top:12%; bottom:12%; left:5px; width:.65em; height:auto;\n    border-inline-end:1px solid var(--prose-hair);\n    background:repeating-linear-gradient(176deg,transparent 0 6px,#c5ac77 6.5px 7.8px,#645139 8px 9px,transparent 9px 17px);\n  }\n  [data-jy-prose] .jy-prose-technique .jy-engraving-sprig {\n    position:absolute; right:5px; bottom:6px; width:clamp(4.5em,27%,13em); height:90%; z-index:-1; opacity:.85;\n    mask-image:linear-gradient(90deg,transparent,#000 25%);\n  }\n  [data-jy-prose] .jy-prose-technique-seal {\n    box-sizing:border-box; align-self:center; width:1.58em; padding:.42em .23em; border:1px solid #c99066;\n    outline:1px solid #9b7656; outline-offset:2px;\n    color:#ffdfac; background:linear-gradient(155deg,#ad4934,#7b2c23); box-shadow:inset 0 0 0 2px #72281e;\n    font:700 .96em/1.07 var(--prose-display); writing-mode:vertical-rl; letter-spacing:.19em;\n  }\n  [data-jy-prose=\"handbook\"] .jy-prose-technique-seal {\n    color:#e6d8a9; background:linear-gradient(155deg,#467462,#264739); border-color:#c0a575;\n    outline-color:#6a765c; box-shadow:inset 0 0 0 2px #2a473a;\n  }\n  [data-jy-prose] .jy-prose-technique-copy { min-width:0; padding-right:22%; }\n  [data-jy-prose] .jy-prose-technique .jy-prose-label { color:var(--prose-gold); }\n  [data-jy-prose] .jy-prose-special h5 { color:var(--prose-title); margin:0; font:700 1.08em/1.5 var(--prose-seriffont); }\n  [data-jy-prose] .jy-prose-technique h5 { margin:.06em 0; color:var(--prose-title); font:700 clamp(1.5em,4.7cqi,2.15em)/1.32 var(--prose-display); letter-spacing:.13em; }\n  [data-jy-prose] .jy-prose-technique .jy-prose-description { margin-top:.25em; line-height:1.65; color:var(--prose-ink); }\n\n  [data-jy-prose] .jy-prose-special .jy-prose-facts { display:grid; margin:.5em 0 0; font-size:.88em; line-height:1.65; }\n  [data-jy-prose] .jy-prose-facts > div { display:grid; grid-template-columns:minmax(3.25em,auto) minmax(0,1fr); gap:.8em; border-top:1px solid var(--prose-hair); padding:.32em .12em; }\n  [data-jy-prose] .jy-prose-facts :is(dt,dd) { margin:0; }\n  [data-jy-prose] .jy-prose-facts dt { color:var(--prose-muted); }\n  [data-jy-prose] details.jy-prose-battle {\n    padding:0; border-left:2px solid var(--prose-gold);\n    border-block-color:var(--prose-rule); background:linear-gradient(100deg,var(--prose-soft),var(--prose-panel) 75%);\n  }\n  [data-jy-prose] .jy-prose-battle > .jy-prose-battle-summary {\n    box-sizing:border-box; display:flex; align-items:center; position:relative; flex-wrap:wrap; gap:.25em .63em;\n    min-height:2.9em; margin:0; padding:.52em 2.25em .52em .78em;\n    color:var(--prose-title); cursor:pointer; list-style:none; touch-action:manipulation; line-height:1.45;\n  }\n  [data-jy-prose] .jy-prose-battle-summary::-webkit-details-marker { display:none; }\n  [data-jy-prose] .jy-prose-battle-summary::marker { content:\"\"; }\n  [data-jy-prose] .jy-prose-battle-summary:focus-visible { outline:2px solid var(--prose-jade); outline-offset:2px; }\n  [data-jy-prose] .jy-prose-battle-summary:hover { background:#dabc7e08; }\n  [data-jy-prose] .jy-prose-battle-summary .jy-engraving { width:1.65em; height:1.65em; color:var(--prose-gold); }\n  [data-jy-prose] .jy-prose-battle-summary > strong { letter-spacing:.06em; font-weight:700; }\n  [data-jy-prose] .jy-prose-scope { color:var(--prose-muted); font-size:.76em; }\n  [data-jy-prose] .jy-prose-outcome {\n    margin-inline-start:auto; padding:.09em .68em; border:1px solid var(--prose-rule);\n    border-radius:2px; color:var(--prose-gold); background:var(--prose-paper);\n    font-size:.8em; line-height:1.5; letter-spacing:.06em;\n  }\n  [data-jy-prose] .jy-prose-battle:is([data-outcome=\"成功\"],[data-outcome=\"通过\"]) .jy-prose-outcome { color:#aadac3; border-color:#567e6c; background:#20372f; }\n  [data-jy-prose] .jy-prose-battle:is([data-outcome=\"失败\"],[data-outcome=\"驳回\"],[data-outcome=\"未执行\"]) .jy-prose-outcome { color:#f1b19c; border-color:#995b48; background:#3a231e; }\n  [data-jy-prose] .jy-prose-chevron {\n    position:absolute; right:.95em; top:calc(50% - .26em); width:.48em; height:.48em;\n    border-right:1.5px solid var(--prose-gold); border-bottom:1.5px solid var(--prose-gold); transform:rotate(45deg);\n  }\n  [data-jy-prose] .jy-prose-battle[open] .jy-prose-chevron { top:calc(50% - .1em); transform:rotate(225deg); }\n  [data-jy-prose] .jy-prose-battle-body { margin:0 .9em; padding:.66em .05em .56em; border-top:1px solid var(--prose-rule); }\n  [data-jy-prose] .jy-floor-ledger {\n    margin:.7em 0 .25em; padding:.35em .7em; font-size:.83em; color:var(--prose-ink);\n    background:var(--prose-paper); border:1px solid var(--prose-hair); border-inline-start:2px solid var(--prose-gold); border-radius:2px;\n  }\n  [data-jy-prose] .jy-floor-ledger summary { cursor:pointer; color:var(--prose-gold); }\n  [data-jy-prose] .jy-floor-ledger pre { white-space:pre-wrap; overflow-wrap:anywhere; font:inherit; max-height:22em; overflow:auto; }\n  [data-jy-prose] .jy-floor-ledger h5 { margin:.6em 0 .2em; font-size:1em; }\n  [data-jy-prose] .jy-floor-ledger ul { padding-inline-start:1.45em; margin:.35em 0; }\n  [data-jy-prose] .jy-floor-ledger li { overflow-wrap:anywhere; }\n  [data-jy-prose] .jy-floor-ledger code { font-size:.93em; }\n  @container (max-width:430px) {\n    [data-jy-prose] .jy-prose-heading { min-height:7.4em; padding:.9em .88em; column-gap:.67em; }\n    [data-jy-prose] .jy-prose-heading-copy { padding-inline-end:0; }\n    [data-jy-prose] .jy-engraving-horizon { width:55%; opacity:.64; mask-image:linear-gradient(90deg,transparent,#000 53%); }\n    [data-jy-prose] .jy-prose-heading > .jy-engraving-crest { width:2.9em; }\n    [data-jy-prose] .jy-prose-heading-meta { gap:.18em .45em; }\n    [data-jy-prose] .jy-prose-battle-summary { column-gap:.4em; }\n    [data-jy-prose] .jy-prose-speech { gap:.5em; }\n    [data-jy-prose] .jy-prose-avatar { width:2.1em; height:2.1em; }\n    [data-jy-prose] .jy-prose-speech-copy { max-width:calc(100% - 2.7em); }\n    [data-jy-prose] .jy-prose-bubble { padding:.32em .55em; }\n    [data-jy-prose] .jy-prose-technique { min-height:6.9em; padding:1em .7em 1em 1.65em; }\n    [data-jy-prose] .jy-prose-technique-copy { padding-right:7%; }\n    [data-jy-prose] .jy-prose-technique .jy-engraving-sprig { opacity:.32; width:27%; mask-image:linear-gradient(90deg,transparent,#000 59%); }\n  }\n  @container (max-width:270px) {\n    [data-jy-prose] .jy-prose-heading > .jy-engraving-crest { width:2.1em; }\n    [data-jy-prose] .jy-prose-heading { column-gap:.45em; }\n    [data-jy-prose] .jy-floor-story { font-size:1.3em; }\n    [data-jy-prose] .jy-prose-battle-summary { gap:.18em .3em; }\n  }\n";
const ROWS = ['零', '一', '二', '三', '四', '五', '六'];
const GRADES = ROWS.flatMap(row => ['上', '中', '下'].map(sub => row + '阶' + sub));

function gradeIndex(value) {
  const grade = typeof value === 'string' ? value.split(/[·・]/, 1)[0].trim() : '';
  return GRADES.indexOf(grade);
}


const PROSE_ART_ID='jy-prose-engravings';
const proseArtBoxes={crest:'0 0 80 80',horizon:'0 0 320 116',wing:'0 0 150 28',
  swords:'0 0 40 40',sprig:'0 0 152 86',passage:'0 0 96 58'};
const proseArt = `<defs>
  <linearGradient id="jy-p-bronze" x1="0" x2="1" y1="0" y2="1" gradientUnits="objectBoundingBox">
    <stop stop-color="#fae4a6"/><stop offset=".28" stop-color="#c69a52"/><stop offset=".5" stop-color="#f5ddb0"/><stop offset=".74" stop-color="#95713c"/><stop offset="1" stop-color="#d1ad71"/>
  </linearGradient>
  <radialGradient id="jy-p-cinnabar" cx=".35" cy=".25" r=".85">
    <stop stop-color="#cc4b36"/><stop offset=".52" stop-color="#852b22"/><stop offset="1" stop-color="#471713"/>
  </radialGradient>
  <radialGradient id="jy-p-jade" cx=".4" cy=".28" r=".88">
    <stop stop-color="#76ae9b"/><stop offset=".52" stop-color="#356759"/><stop offset="1" stop-color="#142b26"/>
  </radialGradient>
  <symbol id="jy-p-opening-crest" viewBox="0 0 80 80">
    <path d="M10 4h60l6 6v60l-6 6H10l-6-6V10z" fill="#301915" stroke="url(#jy-p-bronze)" stroke-width="2"/>
    <path d="M13 9h54l4 4v54l-4 4H13l-4-4V13z" fill="url(#jy-p-cinnabar)" stroke="#e1b777"/>
    <path d="M16 12h48l4 4v48l-4 4H16l-4-4V16z" fill="none" stroke="#f7c78b" stroke-opacity=".54"/>
    <g fill="none" stroke="#edd09b" stroke-width="1.35">
      <path d="M15 28V16h12m-9 9v-6h7m40 9V16H53m9 9v-6h-7M15 52v12h12m-9-9v6h7m40-9v12H53m9-9v6h-7"/>
      <path d="M23 42v10l5 4h24l5-4V42M26 44v6l4 3h20l4-3v-6"/>
    </g>
    <path d="M40 15l3.2 5.3-1.2 9.3 3.1 3.7 8-2.8-1.9 4.1-8.8 3.3-1.1 17.4-1.3 5-1.3-5-1.1-17.4-8.8-3.3-1.9-4.1 8 2.8 3.1-3.7-1.2-9.3z" fill="#ffdfa4"/>
    <path d="M40 20v10m0 8v14" fill="none" stroke="#9f5e38"/>
  </symbol>
  <symbol id="jy-p-handbook-crest" viewBox="0 0 80 80">
    <g transform="translate(1 1) scale(1.625)">
      <circle cx="24" cy="24" r="21" fill="#141a19" stroke="url(#jy-p-bronze)" stroke-width="2"/>
      <path d="m24 2 5 5 7-1 3 7 6 4-3 7 3 7-6 4-3 7-7-1-5 5-5-5-7 1-3-7-6-4 3-7-3-7 6-4 3-7 7 1z" fill="none" stroke="url(#jy-p-bronze)" stroke-width="1.3"/>
      <circle cx="24" cy="24" r="17.6" fill="none" stroke="#d6b581" stroke-width=".55" stroke-dasharray="1.2 2.2"/>
      <circle cx="24" cy="24" r="15.5" fill="url(#jy-p-jade)" stroke="#d9bc84" stroke-width="1.1"/>
      <path d="M11 25q6-8 11-4m4 5q5 4 11-4m-23 8q5-4 8-2m5-9q4 2 8-3" fill="none" stroke="#bee6ce" opacity=".35" stroke-width=".65"/>
      <path d="M24 10.5 26.5 22 31 24l-4.5 2L24 37.5 21.5 26 17 24l4.5-2z" fill="url(#jy-p-bronze)"/>
      <circle cx="24" cy="24" r="2.4" fill="#fff2d2"/>
    </g>
  </symbol>
  <symbol id="jy-p-opening-horizon" viewBox="0 0 320 116">
    <g fill="none" stroke="#efc17e" opacity=".45"><circle cx="229" cy="42" r="28.5"/><circle cx="229" cy="42" r="31.5" stroke-dasharray="36 4 1 4"/></g>
    <circle cx="229" cy="42" r="25" fill="#c48751" opacity=".73"/>
    <path d="M12 86q13-1 22-5t22-3h19m99-54h32q5 0 8-3t10-2h14m-29 7h20m14 11h15q5-1 8-4t10-2h22" fill="none" stroke="#e1ae69" stroke-width=".85" opacity=".68"/>
    <g fill="none" stroke="#ebbe85" opacity=".48" stroke-width=".63"><path d="M212 28q9-6 26-4m-29 8q12-6 24-4m1 18 13-2m-18 4 11-1"/></g>
    <path d="m0 108 34-15 17-13 13 4 15-11 16 5 32-22 12 4 23-19 6 8 7-3 21 19 20-6 32 14 27-18 13 11 13-2 19 15v38H0z" fill="#785442"/>
    <g fill="none" stroke="#dcb17a" stroke-width=".8" opacity=".76"><path d="m34 93 17-13 13 4 15-11 16 5 32-22 12 4 23-19 6 8 7-3 21 19 20-6 32 14 27-18 13 11 13-2 19 15"/><path d="m163 44-8 14-9 7-5 8m25-24-5 14-9 7m-25-12-5 8-11 8m166-17-10 12-7 4"/></g>
    <path d="M0 113q41-7 67-17t48-5q31 3 61-15t57-9q46 5 87-6v55H0z" fill="#503b32"/>
    <g stroke="#dcad71" stroke-linejoin="round">
      <path d="M196 73q20-3 29-16l4-4 3 4q10 13 30 16l5-3-2 6q-15 5-36 5t-35-5l-2-6z" fill="#332725" stroke-width="1.3"/>
      <path d="M201 74q21-6 28-18 7 12 28 18m-52 2q23 5 47 0m-22-20v-6m-2 2h4" fill="none" stroke-width=".85"/>
      <path d="M204 79v17m6-16v14m18-13v12m16-13v11m6-12v12m-50 6q20-5 53-7" fill="none" stroke-width="1.7"/>
      <path d="M208 88q8-10 18-4m6 0q7-8 15-1" fill="none" stroke-width=".65"/>
    </g>
    <g fill="none" stroke="#bf925e" stroke-linecap="round" stroke-width=".7"><path d="m198 76 62-1m-44-4 11-12m-6 13 7-10m6 0 7 10m-9-12 2 11m-27 10h40m-38 13v-6h17v5m4-5h14m-28-1 4 5m-5 0 4-5"/></g>
    <path d="M0 114q45-4 89-13t70 1q20 4 41-4t76-11l44-4v33H0z" fill="#332927"/>
    <g fill="none" stroke="#d4a467" stroke-width=".9" opacity=".74">
      <path d="M87 110q52-10 76-5t42-3q27-9 59-10M184 111q29-11 52-13m-21 13q16-6 35-8m3 4 30-5"/>
      <path d="M132 28q4 0 7 3 1-5 5-6m5 9q3-1 5 1 2-3 5-3"/>
    </g>
  </symbol>
  <symbol id="jy-p-handbook-horizon" viewBox="0 0 320 116">
    <g fill="none" stroke="#d8bc83" opacity=".65"><circle cx="245" cy="35" r="14.5"/><path d="M222 38h27q7 0 12-3t13-2m-35 10h26" stroke-width=".8"/></g>
    <path d="m0 94 34-19 13 1 27-25 12 6 23-16 10 8 18-8 20 16 23-24 11 7 17-19 14 12 22 20 15-10 21 9 20-14 20 12v56H0z" fill="#43615b"/>
    <path d="m10 94 33-11 27-10 17-18 13 7 21-13 11 7 8-3 25 17 23-27 15-8 20-23 10 16 12 17 23 9 15-7 33 10 7 15v30H0z" fill="#304f4a"/>
    <g fill="none" stroke="#9bb493" stroke-width=".95"><path d="m70 73 17-18 13 7 21-13 11 7 8-3 25 17 23-27 15-8 20-23 10 16 12 17 23 9"/><path d="m223 17-6 18-12 13-8 15m33-37-5 16-6 8m-15-11-6 9m-75 3-10 8m-24-2-6 11"/></g>
    <path d="M0 105q37-12 62-9t52-7q31-9 56-2t54-4q40-12 96-16v49H0z" fill="#213d37"/>
    <g fill="none" stroke="#88ac91" stroke-width=".75" opacity=".85">
      <path d="M31 104q26-4 58-3t57-6m-59 12h31q22 0 37-3m30-6q16-1 35-6m-28 11 19-3m25 7q27-4 39-4m-85 8h20"/>
      <path d="M151 82q7-1 12 0m-37-14 16 1m114-12 8-1"/>
    </g>
    <g fill="#192d29" stroke="#baad82" stroke-linejoin="round"><path d="M170 92q17 5 35-2l-6 6h-22z"/><path d="M187 90V67l-12 19z" fill="#b7b49a" stroke-width=".8"/><path d="m189 72 7 14-7 2z" fill="#6c8878" stroke-width=".6"/></g>
    <g fill="none" stroke="#acb189" stroke-linecap="round"><path d="M289 86q4-18-1-36t4-32m-3 37q7-13 16-16m-16 9q-10-9-17-9m17-9q4-5 11-8" stroke-width="2"/><path d="m279 39-18 3 12-8 11 5m10-15-14 3 10-8 12 3 5 3m-7 14 8-7 10 6m-18 2 12-2 7 4" stroke-width="1.1"/></g>
    <g color="#93a889"><use href="#jy-p-needle" transform="translate(275 38) scale(.72)"/><use href="#jy-p-needle" transform="translate(289 21) rotate(-12) scale(.7)"/><use href="#jy-p-needle" transform="translate(303 23) rotate(15) scale(.6)"/><use href="#jy-p-needle" transform="translate(309 37) scale(.87)"/></g>
  </symbol>
  <symbol id="jy-p-opening-wing" viewBox="0 0 150 28">
    <g fill="none" stroke="currentColor" stroke-linecap="round">
      <path d="M1 17h27c11 0 17-5 28-5 9 0 13 4 11 6-2 3-9 1-7-2m-27 5h16c14 0 13-12 31-12 9 0 15 6 24 4 6-1 6-6 2-7-4-1-6 2-4 4m-20 5c9 4 21 6 30-1s17-9 25-4" stroke-width="1.25"/>
      <path d="M9 19h18m84 1c11-1 15-7 22-7h13m-81-4c5-4 11-6 16-5" stroke-width=".7"/>
      <path d="M46 14q8-11 19-9 8 1 6 5-2 3-6 1m22-2q-4-7-12-7m31 12q14 0 22 7 6 4 13 1m-25-8 9 2m-18-4q8-6 12-6" stroke-width=".8"/>
    </g><g fill="currentColor" opacity=".76"><path d="M40 16q6-9 14-10-4 8-14 10zm31-9q-2-5-9-6 2 5 9 6zm33 9q9 0 14 7-8-1-14-7zm22 3q5 3 9 2-4-4-9-2z"/></g><path fill="currentColor" d="m18 14 3 3-3 2-3-2zm122-5 3-3 3 3-3 2zm-56 12q7-6 12-4-5 5-12 4z"/>
  </symbol>
  <symbol id="jy-p-handbook-wing" viewBox="0 0 150 28">
    <g fill="none" stroke="currentColor" stroke-linecap="round">
      <path d="M0 18h28q8 0 14-4l15-8 11 4 13-6 14 10h12l10-6 12 5 16 1M8 21h37l13-5 10 1 12-5 10 5m10 4h15q7 0 13-4h15" stroke-width="1.2"/>
      <path d="m57 6-5 9m29-10-3 4m38-1-5 7m-47 6h15m-52-7h10" stroke-width=".75"/>
      <path d="M45 19q11-1 17-5m10 8 12-2m9 3q14 1 19-2m-41-9 8-6m-46 13-10 1m100-4 7 1" stroke-width=".65"/>
    </g><g color="currentColor" opacity=".78"><use href="#jy-p-needle" transform="translate(60 13) scale(.31)"/><use href="#jy-p-needle" transform="translate(117 9) scale(.28)"/></g><path fill="currentColor" d="m17 15 3 3-3 2-3-2zm124-7 2.5-3 2.5 3-2.5 2z"/>
  </symbol>
  <symbol id="jy-p-swords" viewBox="0 0 40 40">
    <g fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round">
      <path d="m6 4 7 3 16 18-3 2L9 11zm28 0-7 3L11 25l3 2 17-16z" fill="currentColor" fill-opacity=".16" stroke-width="1.5"/>
      <path d="m8 24 9 7m6 0 9-7M7 33l5-6m16 0 5 6M6 32l3 3m22 0 3-3" stroke-width="2.4"/>
    </g>
  </symbol>
  <!-- 招谱折枝沿用花鸟画笔法。枝头的花、叶与行旅小景均由同页刻纹组成。 -->
  <g id="jy-p-plum">
    <g fill="#994d3f" stroke="#efd19c" stroke-width=".8" stroke-linejoin="round">
      <path d="M0 0C-4-1-7-4-5-7c2-3 6-2 6 2 1-5 5-6 7-3 2 3-1 6-5 7 5-1 8 1 6 5s-6 3-8-1c1 5-1 8-5 7S-8 5-4 2c-5 2-9 0-8-3s5-5 9-2z"/>
    </g><g fill="#f4d490"><circle r="1.7"/><circle cx="-2.1" cy="-.9" r=".6"/><circle cx="2.2" cy="1.2" r=".6"/></g>
  </g>
  <g id="jy-p-needle" fill="none" stroke="currentColor" stroke-width="1.05" stroke-linecap="round">
    <path d="m0 0-13 1M0 0l-12-2m12 2-11-5m11 5-8-8m8 8-4-10M0 0l1-10M0 0l5-8m-5 8 9-6m-9 6 11-3m-11 3 12 .5"/>
  </g>
  <symbol id="jy-p-opening-sprig" viewBox="0 0 152 86">
    <g fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="M153 79q-15-1-25-9t-23-10q-10-2-19-10L68 37Q56 26 42 25l-22-2" stroke="#bd925e" stroke-width="3"/>
      <path d="M147 77q-15-4-22-10t-24-10L71 36Q56 24 43 25" stroke="#efd2a5" stroke-width="1"/>
      <path d="M128 68q-8-12-10-24t-12-26m9 19-1-14 2-8m-1 15-9-8-6-1M97 55q-5-12-4-20t-4-16m3 15-9-8-9-1m10 24-15-4-9 1M66 35Q54 17 44 13l-9-4m14 7-1-9M54 26l-17 7-11-1m12-1-6 7" stroke="#c19662" stroke-width="1.5"/>
    </g>
    <g><use href="#jy-p-plum" transform="translate(38 24) rotate(-12) scale(.83)"/><use href="#jy-p-plum" transform="translate(55 16) rotate(17) scale(.66)"/><use href="#jy-p-plum" transform="translate(78 27) rotate(-24) scale(.69)"/><use href="#jy-p-plum" transform="translate(89 19) rotate(-9) scale(.45)"/><use href="#jy-p-plum" transform="translate(106 20) rotate(28) scale(.78)"/><use href="#jy-p-plum" transform="translate(107 53) rotate(-23) scale(.57)"/></g>
    <g fill="#d59d77" stroke="#f0c791" stroke-width=".6"><ellipse cx="23" cy="22" rx="3.8" ry="1.8" transform="rotate(12 23 22)"/><ellipse cx="31" cy="37" rx="1.7" ry="3" transform="rotate(33 31 37)"/><ellipse cx="40" cy="10" rx="3" ry="1.7"/><ellipse cx="117" cy="14" rx="1.7" ry="3.4" transform="rotate(18 117 14)"/></g>
  </symbol>
  <symbol id="jy-p-handbook-sprig" viewBox="0 0 152 86">
    <g stroke-linecap="round" fill="none">
      <path d="M144 90Q124 62 111 43T94 3m37 70q-20-13-34-17T62 41m61 18q5-16 0-31m-9 19c-4-12-12-19-25-24M99 55c-6-9-17-12-28-14m26 11c-13 2-26 0-40-6m67-9q4-11 2-18" stroke="#a6ad7c" stroke-width="1.35"/>
      <path d="m113 49 5-2m-12-13 4-2m-9-14 4-1m19 46 6-3m-36-7 1-3" stroke="#d2bb83" stroke-width="2.4"/>
    </g>
    <g fill="#669987" stroke="#a9b899" stroke-width=".6" stroke-linejoin="round">
      <path d="M93 8Q79 4 68 7q16 4 25 1zm5 12Q88 10 77 11q13 9 21 9zm-7 3Q74 14 62 16q16 8 29 7zm-6-1Q77 24 67 39q14-8 18-17zm-6 20Q61 28 45 29q18 12 34 13zm-11-.5Q52 36 32 40q19 5 36 1.5zm-8 4Q46 43 29 54q16-3 31-8zm17 5q-13 3-21 14 14-8 21-14zm15 3q-7 8-9 22 9-11 9-22zm29-24q-1-15 6-26 0 15-6 26zm3 6q10-10 22-13-10 10-22 13zm1 10q7-7 24-7-12 7-24 7zm-18-11q3-12-1-23-2 13 1 23z"/>
    </g>
    <path d="M43 39q17 1 26 3m5-27 13 7m-28 25-19 4m71-20-4-13m19 15 14-7" stroke="#d9c18c" stroke-width=".58" fill="none"/>
  </symbol>
  <symbol id="jy-p-opening-passage" viewBox="0 0 96 58">
    <g fill="none" stroke="#c7aa75" stroke-linejoin="round" stroke-linecap="round">
      <path d="m5 34 13-8 8 2 12-13 5 4 7-7 14 14 11-6 16 12" opacity=".62"/>
      <path d="m38 16-5 9-6 6m22-16-4 9m20 4 8-4" opacity=".48" stroke-width=".7"/>
      <path d="M4 43q13-7 23-9m45-1q11 3 19 1M2 48q14-4 26-4m34 1 15-2m-43 7q12 1 23-2m-8 5 16-2" stroke-width=".9"/>
    </g>
    <path d="M17 38q13-1 20-11 6-8 14-8t16 8q6 6 14 6v5q-13 0-21-7-5-5-9-5-6 0-11 7-7 10-23 11z" fill="#563c30" stroke="#e2bd83" stroke-width="1.2"/>
    <g fill="none" stroke="#e2bd83"><path d="M18 36q12-2 18-10 7-9 15-9t17 8q6 6 13 6m-53 2v-4m7-1v-4m8-3v-4m8 2v-4m8 6v-4m8 10v-4m8 8v-4" stroke-width="1"/><path d="M23 39l3 2m5-7 3 2m6-11 2 2m14-4-1 2m11 6-2 2m7 0-1 2" stroke-width=".7"/></g>
  </symbol>
  <symbol id="jy-p-handbook-passage" viewBox="0 0 96 58">
    <g stroke-linecap="round" stroke-linejoin="round" fill="none">
      <path d="m2 32 14-8 8 2 8-11 12 10 9-5 8 6m6-2 8-7 14 6" stroke="#86ab96" opacity=".68"/>
      <path d="m32 16-1 6-5 4m50-8-3 6M4 37q12-3 22-3m-19 9h12m37 7q11-2 20-2m-54 4q10 2 22 0m14-9 17-1" stroke="#b0b68e" stroke-width=".8"/>
      <path d="M15 36q25 8 56-3-4 7-17 10l-24 1q-9-1-15-8z" fill="#385346" stroke="#ead09a" stroke-width="1.25"/>
      <path d="M33 36c1-11 15-15 22-6l4 7q-12 3-26 2zm2-1c1-9 11-12 17-5m-6-5 4 11m-9-9 3 10m-8-6 .5 6" fill="#817e5e" stroke="#d4ba86" stroke-width=".9"/>
      <path d="m59 30 18 15" stroke="#dabc83" stroke-width="1.3"/>
    </g>
  </symbol>

</defs>`;

function proseEngraving(doc,kind) {
  const ns='http://www.w3.org/2000/svg';
  if (!doc.getElementById(PROSE_ART_ID)) {
    const sheet=doc.createElementNS(ns,'svg');
    sheet.id=PROSE_ART_ID;
    sheet.setAttribute('width','0');
    sheet.setAttribute('height','0');
    sheet.setAttribute('aria-hidden','true');
    sheet.setAttribute('focusable','false');
    sheet.style.cssText='position:absolute;overflow:hidden;pointer-events:none';
    sheet.innerHTML=proseArt;
    doc.body.append(sheet);
  }
  const svg=doc.createElementNS(ns,'svg');
  svg.setAttribute('viewBox',proseArtBoxes[kind]);
  svg.setAttribute('class','jy-engraving jy-engraving-'+kind);
  svg.setAttribute('aria-hidden','true');
  svg.setAttribute('focusable','false');
  if (kind==='horizon') svg.setAttribute('preserveAspectRatio','xMaxYMax meet');
  const themed=['crest','horizon','wing','sprig','passage'].includes(kind);
  for (const skin of themed?['opening','handbook']:['']) {
    const use=doc.createElementNS(ns,'use');
    use.setAttribute('href','#jy-p-'+(skin?skin+'-':'')+kind);
    if (skin) use.setAttribute('class','jy-engraving-'+skin);
    svg.append(use);
  }
  return svg;
}


const PORTRAIT_PREFS_KEY='jinyong-character-portraits-v1';
const PORTRAIT_PREFS_EVENT='jinyong-portraits-changed';

function portraitKey(value) {
  return typeof value==='string'?value.trim().normalize('NFC'):'';
}

function portraitUrl(value) {
  if (typeof value!=='string') return '';
  const source=value.trim();
  if (/^data:image\/(?:png|jpeg|webp);base64,[a-z0-9+/=]+$/i.test(source)) return source;
  try {
    const url=new URL(source);
    if (['http:','https:'].includes(url.protocol)) return url.href;
  } catch {}
  return '';
}

function readPortraits(scope) {
  const portraits=new Map();
  try {
    const value=JSON.parse(scope.localStorage.getItem(PORTRAIT_PREFS_KEY) || '{}');
    if (value && typeof value==='object' && !Array.isArray(value)) {
      for (const [name,input] of Object.entries(value)) {
        const key=portraitKey(name),url=portraitUrl(input);
        if (key && url) portraits.set(key,url);
      }
    }
  } catch {}
  return portraits;
}

function setCustomPortrait(avatar,source) {
  const previous=avatar.querySelector(':scope > .jy-custom-portrait');
  if (previous && previous.getAttribute('src')===source) return;
  previous?.remove();
  avatar.classList.remove('has-custom-portrait');
  if (!source) return;
  const image=avatar.ownerDocument.createElement('img');
  image.className='jy-custom-portrait';
  image.alt='';
  image.referrerPolicy='no-referrer';
  image.decoding='async';
  image.addEventListener('load',()=>{
    if (image.parentNode===avatar) avatar.classList.add('has-custom-portrait');
  },{once:true});
  image.addEventListener('error',()=>{
    if (image.parentNode!==avatar) return;
    avatar.classList.remove('has-custom-portrait');
    image.remove();
  },{once:true});
  avatar.append(image);
  image.src=source;
}



const PROSE_PREFS_KEY='jinyong-handbook-preferences-v2';
const PROSE_PREFS_EVENT='jinyong-prose-preferences';
const proseMarkup=/<(?:\/?(?:content|now_plot)|story|time|scene|skill|damage|level|battle_review|updatevariable|statusplaceholderimpl)\b|[｛{][^{}｛｝\n]+[｝}][ \t　]*[：:]?[ \t　]*[「『“"]/i;
const proseCode=/(?<code>^(?:[ \t]*>[ \t]?)*[ \t]*(?:(?:[-+*]|\d+[.)])[ \t]+)?(?<fence>\x60{3,}|~{3,})[^\n]*\n[\s\S]*?(?:^(?:[ \t]*>[ \t]?)*[ \t]*\k<fence>[\x60~]*[ \t]*(?=\r?$)|(?![\s\S]))|(?<ticks>\x60+)(?!\x60)[^\r\n]*?\k<ticks>(?!\x60)|<(?<htmlCode>pre|code)\b[^>]*>[\s\S]*?<\/\k<htmlCode>\s*>)/;
const proseTags=['content','now_plot','story','time','scene','skill','damage','level','battle_review','updatevariable','statusplaceholderimpl'];

function applyJinyongProsePrefs(target,prefs) {
  const handbook=prefs?.prose==='handbook';
  target.dataset.jyProse=handbook?'handbook':'opening';
  target.dataset.jyProseTone=handbook?'qing':'opening';
  target.dataset.jyProseFont=prefs?.font==='lg'?'large':'standard';
}

function splitJinyongProse(text,{streaming=false}={}) {
  const pattern=new RegExp([
    proseCode.source,
    /<(?<wrapper>\/?(?:content|now_plot)|statusplaceholderimpl)\s*\/?>/.source,
    /<UpdateVariable\s*>(?<update>[\s\S]*?)(?:(?<closed><\/UpdateVariable\s*>)|(?=<UpdateVariable\s*>)|(?![\s\S]))/.source,
    /<(?<tag>story|time|scene|skill|damage|level|battle_review)\b(?<attrs>(?:"[^"]*"|'[^']*'|[^'">])*)>(?<value>[\s\S]*?)<\/\k<tag>\s*>/.source,
    /[｛{](?<speaker>[^{}｛｝\n]{1,48})[｝}][ \t　]*[：:]?[ \t　]*(?:「(?<say>[^」\n]*)」|『(?<sayOuter>[^』\n]*)』|“(?<sayCurly>[^”\n]*)”|"(?<sayPlain>[^"\n]*)")/.source,
  ].join('|'),'gim');
  const tokens=[];
  let end=0;
  const appendText=value=>{if(value) tokens.push({type:'text',value});};
  for (const match of text.matchAll(pattern)) {
    appendText(text.slice(end,match.index));
    end=match.index+match[0].length;
    const {code,wrapper,update,closed,tag,attrs,value,speaker,say,sayOuter,sayCurly,sayPlain}=match.groups;
    if (code) appendText(code);
    else if (wrapper) continue;
    else if (update!==undefined) tokens.push({type:'update',value:update,closed:!!closed,raw:match[0]});
    else if (tag) {
      // 旧楼层的伤害与升阶记录仍留在原消息和 MVU 中。
      const type=tag.toLowerCase();
      if (type!=='damage' && type!=='level') tokens.push({type,attrs,value:value.trim(),raw:match[0]});
    } else if (speaker?.trim()) {
      const before=text.slice(text.lastIndexOf('\n',match.index-1)+1,match.index);
      const newline=text.indexOf('\n',end);
      const after=text.slice(end,newline<0?undefined:newline);
      const inline=!!(before.trim() || after.trim() || /^ {4}|\t/.test(before));
      tokens.push({type:'dialogue',speaker:speaker.trim(),value:say ?? sayOuter ?? sayCurly ?? sayPlain,inline});
    } else appendText(match[0]);
  }
  let tail=text.slice(end);
  if (streaming) {
    const open=/<(?:story|time|scene|skill|damage|level|battle_review)\b/i.exec(tail);
    const partial=/<\/?([a-z_]*)(?:\s+[^<>]*)?$/i.exec(tail);
    if (open) tail=tail.slice(0,open.index);
    else if (partial && proseTags.some(tag=>tag.startsWith(partial[1].toLowerCase()))) tail=tail.slice(0,partial.index);
  }
  appendText(tail);
  return tokens;
}

function battleEdges(source = '') {
  const edges = new Map();
  for (const item of source.split(/[｜|]/)) {
    const match = /^(.+?)\s*[+＋]\s*([12])$/.exec(item.trim());
    if (!match) continue;
    const label = match[1].replace(/\s+/g,' ').trim();
    if (label && !edges.has(label)) edges.set(label, Number(match[2]));
  }
  return edges;
}

function assessBattleReview(data) {
  const reported = data.result || data.review;
  if (data.ver !== '3') return {outcome:reported, gap:data.gap};

  const actor = gradeIndex(data.actor_realm), target = gradeIndex(data.target_realm);
  const actorEdges = battleEdges(data.actor_edges), targetEdges = battleEdges(data.target_edges);
  // 两方登记同一个影响时等待在正文说清归属，不能让它两头计分。
  for (const label of actorEdges.keys()) {
    if (!targetEdges.has(label)) continue;
    actorEdges.delete(label);
    targetEdges.delete(label);
  }
  const known = actor >= 0 && target >= 0;
  const sum = edges => [...edges.values()].reduce((total,value)=>total+value,0);
  const strength = GRADES.length-1;
  const actorPower = known ? strength-actor+sum(actorEdges) : null;
  const targetPower = known ? strength-target+sum(targetEdges) : null;
  const seekingVictory = data.goal === '取胜' || data.scope === '整场战斗';
  let outcome = reported;
  let reason = '';
  if (seekingVictory && reported === '成功') {
    if (!known) {
      outcome = '待定';
      reason = '双方当前等阶待核对，胜负尚待确认。';
    } else if (actor > target && actorPower <= targetPower) {
      outcome = '失败';
      if (!actorEdges.size) reason = '行动方当前等阶较低，本轮没有已经生效的越阶条件。';
      else if (actorPower === targetPower) reason = '补正后战力相等，本轮未分胜负。';
      else reason = '行动方补正后的战力仍低于目标方，未能取胜。';
    }
  }
  const edgeText = edges => [...edges].map(([label,value])=>label+' +'+value).join('、');
  const gap = known
    ? (actor === target ? '同档' : '行动方'+(actor > target?'低':'高')+Math.abs(actor-target)+'小档')
    : data.gap;
  return {outcome,reason,gap,
    actorEdges:edgeText(actorEdges),targetEdges:edgeText(targetEdges),
    adjusted:known?'行动方 '+actorPower+' · 目标方 '+targetPower:'',
  };
}

function renderJinyongProse({doc,text,format,heroNames=[],streaming=false,openBattles,renderUpdate,avatarFor}) {
  function make(tag,cls,...parts) {
    const node=doc.createElement(tag);
    if (cls) node.className=cls;
    node.append(...parts.filter(part=>part!==undefined && part!==null && part!==''));
    return node;
  }
  const art=kind=>proseEngraving(doc,kind);
  let battleIndex=0,updateIndex=0;
  let marker='JYProseSlot', dialogue, heading, title='', date='';
  while (text.includes(marker)) marker+='X';
  const chunks=[],pieces=[];
  function put(node,inline=false) {
    const piece=inline?node:make('div','jy-prose-piece',node);
    if (inline) piece.classList.add('jy-prose-inline');
    const slot=marker+pieces.length+'Z';
    chunks.push(inline?slot:'\n\n'+slot+'\n\n');
    pieces.push(piece);
  }
  function speech(speaker) {
    const player=heroNames.includes(speaker);
    const lines=make('div','jy-prose-speech-lines');
    const avatar=make('span','jy-prose-avatar',[...speaker][0]);
    avatar.setAttribute('aria-hidden','true');
    const name=portraitKey(player?heroNames[0]:speaker);
    avatar.dataset.jyPortraitName=name;
    setCustomPortrait(avatar,avatarFor?.(name));
    const copy=make('div','jy-prose-speech-copy',make('strong','jy-floor-speaker',speaker),lines);
    const box=make('div','jy-prose-speech'+(player?' jy-prose-player':''),avatar,copy);
    put(box);
    return {speaker,lines};
  }
  const fields=value=>value.split(/[｜|]/).map(part=>part.trim());
  function label(text) {return text?make('small','jy-prose-label',text):null;}
  function pairs(rows) {
    const visible=rows.filter(([,value])=>value);
    return visible.length?make('dl','jy-prose-facts',...visible.map(([key,value])=>
      make('div','',make('dt','',key),make('dd','',value)))):null;
  }
  function attributeMap(source) {
    return Object.fromEntries([...source.matchAll(/(\w+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)]
      .map(([,key,double,single])=>[key.toLowerCase(),double ?? single]));
  }
  function block(token) {
    const {type,value,attrs}=token;
    const [a,b,c]=fields(value);
    if (type==='story' || type==='time') {
      if (type==='time' && (attrs.trim() || (!heading && !/^时间[\s：:]+/.test(value)))) {
        chunks.push(token.raw);
        return;
      }
      if (type==='time') date=value.replace(/^时间[\s：:]+/,'');
      else {
        title=(b?fields(value).slice(1).join('｜'):a).replace(/^剧情[\s－—\-：:]+/,'');
        if (b && !date) date=a;
      }
      if (!heading && (title || date)) {
        heading=make('header','jy-prose-heading');
        put(heading);
      }
      if (!heading) return;
      const act=title.match(/^(.+?篇\s*[·・]\s*第[零〇一二三四五六七八九十百千万两\d]+幕)[\s　]+(.+)$/u);
      const meta=make('div','jy-prose-heading-meta',act?make('span','jy-prose-act',act[1]):null,
        date?make('p','jy-prose-date',date):null);
      heading.replaceChildren(art('horizon'),art('crest'),make('div','jy-prose-heading-copy',
        meta.childElementCount?meta:null,title?make('h4','jy-floor-story',act?act[2]:title):null));
      return;
    }
    if (type==='scene') {
      const data=attributeMap(attrs);
      const place=data.location || a,time=data.time || (data.location?'':b),mood=data.mood || (data.location?'':c);
      const sub=[time,mood].filter(Boolean).join(' · ');
      const divider=make('div','jy-prose-divider',art('wing'),art('passage'),art('wing'));
      divider.setAttribute('aria-hidden','true');
      put(make('section','jy-floor-scene',divider,make('div','jy-prose-scene-line',
        place?make('strong','',place):null,label(sub)),data.location && value?make('p','jy-prose-description',value):null));
    } else if (type==='skill') {
      const move=b || a;
      const seal=make('span','jy-prose-technique-seal','武学');
      put(make('aside','jy-prose-special jy-prose-technique',art('sprig'),seal,
        make('div','jy-prose-technique-copy',b && a?label(a):null,make('h5','jy-floor-skill',move),
          c?make('p','jy-prose-description',c):null)));
    } else if (type==='battle_review') {
      const data=attributeMap(attrs);
      const actor=[data.actor,data.actor_realm].filter(Boolean).join(' · ');
      const target=[data.target,data.target_realm].filter(Boolean).join(' · ');
      const assessment=assessBattleReview(data);
      const {outcome}=assessment;
      const summary=make('summary','jy-prose-battle-summary',art('swords'),make('strong','','战斗判定'),
        data.scope?make('small','jy-prose-scope',data.scope):null,
        outcome?make('span','jy-prose-outcome',outcome):null,make('span','jy-prose-chevron'));
      summary.lastElementChild.setAttribute('aria-hidden','true');
      const body=make('div','jy-prose-battle-body',data.action?make('h5','',data.action):null,
        value || assessment.reason?make('p','jy-prose-description',assessment.reason || value):null,
        pairs([['行动方',actor],['目标方',target],['战力对比',assessment.gap],
          ['行动方条件',assessment.actorEdges],['目标方条件',assessment.targetEdges],
          ['补正战力',assessment.adjusted],['判定依据',data.basis],
          ['实际代价',data.cost],['审核',data.review && data.result?data.review:'']]));
      const review=make('details','jy-prose-special jy-prose-battle',summary,body);
      if (outcome) review.dataset.outcome=outcome;
      if (openBattles) {
        const key=JSON.stringify([battleIndex++,data.actor,data.target,data.action]);
        review.open=openBattles.has(key);
        review.addEventListener('toggle',()=>{
          if (!review.isConnected) return;
          if (review.open) openBattles.add(key);
          else openBattles.delete(key);
        });
      }
      put(review);
    }
  }

  for (const token of splitJinyongProse(text,{streaming})) {
    const {type,value,speaker}=token;
    if (type==='text') {
      if (value.trim()) dialogue=null;
      chunks.push(value);
    } else if (type==='dialogue' && !token.inline) {
      if (dialogue?.speaker!==speaker) dialogue=speech(speaker);
      dialogue.lines.append(make('p','jy-prose-bubble','「'+value+'」'));
    } else {
      dialogue=null;
      if (type==='dialogue') {
        put(make('span','jy-prose-inline-dialogue',make('strong','jy-floor-speaker',speaker),'「'+value+'」'),true);
      } else if (type==='skill' && !/[｜|]/.test(value)) {
        put(make('strong','jy-floor-skill',value),true);
      } else if (type==='update') {
        if (renderUpdate) put(renderUpdate(token,updateIndex++));
      } else {
        block(token);
      }
    }
  }

  const markdown=chunks.join('');
  if (format && !pieces.length && markdown===text) return null;
  const template=doc.createElement('template');
  const content=template.content;
  if (format) {
    const html=format(markdown);
    if (typeof html!=='string') return null;
    template.innerHTML=html;
  } else {
    for (const paragraph of markdown.trim().split(/\n[ \t]*\n+/)) {
      if (paragraph.trim()) content.append(make('p','',paragraph.trim()));
    }
  }
  // 占位符先交给酒馆统一排版，只有这些位置才换成主题组件。
  const walker=doc.createTreeWalker(content,4),matches=[];
  while (walker.nextNode()) {
    const node=walker.currentNode;
    if (node.data.includes(marker)) matches.push(node);
  }
  const pattern=new RegExp(marker+'(\\d+)Z','g');
  for (const node of matches) {
    const parts=node.data.split(pattern);
    if (parts.length===1) continue;
    const block=parts.length===3 && !parts[0].trim() && !parts[2].trim() ? pieces[Number(parts[1])] : null;
    const parent=node.parentElement;
    if (block?.classList.contains('jy-prose-piece') && parent?.localName==='p' && parent.childNodes.length===1) {
      parent.replaceWith(block);
    } else {
      node.replaceWith(...parts.map((part,index)=>index%2?(pieces[Number(part)] ?? marker+part+'Z'):part));
    }
  }
  return content;
}


function installFloors({hostWindow,chatSurface,readFloor,on,events,cleanup}) {
  const doc=hostWindow?.document,chat=chatSurface()?.querySelector('#chat');
  if (!chat) return;
  const context=()=>hostWindow.SillyTavern?.getContext?.();
  const style=doc.createElement('style');
  style.textContent=JINYONG_PROSE_CSS;
  doc.head.append(style);
  function restoreTheme() {
    let prefs;
    try {prefs=JSON.parse(hostWindow.localStorage.getItem(PROSE_PREFS_KEY) || '{}');} catch {}
    applyJinyongProsePrefs(chat,prefs);
  }
  const applyTheme=event=>applyJinyongProsePrefs(chat,event.detail);
  const onStorage=event=>{if (event.key===PROSE_PREFS_KEY || event.key===null) restoreTheme();};
  let portraits=readPortraits(hostWindow);
  const avatarFor=name=>portraits.get(name);
  function refreshPortraits() {
    portraits=readPortraits(hostWindow);
    for (const avatar of chat.querySelectorAll('.jy-prose-avatar[data-jy-portrait-name]')) {
      setCustomPortrait(avatar,avatarFor(avatar.dataset.jyPortraitName));
    }
  }
  const onPortraitStorage=event=>{
    if (event.key===PORTRAIT_PREFS_KEY || event.key===null) refreshPortraits();
  };
  restoreTheme();
  hostWindow.addEventListener(PORTRAIT_PREFS_EVENT,refreshPortraits);
  hostWindow.addEventListener('storage',onPortraitStorage);
  hostWindow.addEventListener(PROSE_PREFS_EVENT,applyTheme);
  hostWindow.addEventListener('storage',onStorage);

  const make=(tag,cls,text)=>{
    const n=doc.createElement(tag);
    if (cls) n.className=cls;
    if (text) n.textContent=text;
    return n;
  };
  const states=new WeakMap();
  const rendered=new WeakMap();
  const frontendSources=new WeakMap(),streamCopies=new WeakMap();
  const isPage=source=>/<(?:!doctype\s+html|\/?html|head|body)\b/i.test(source);
  let generating=false;

  function formatNative(text,msg,id) {
    try {
      return context()?.messageFormatting?.(text,msg.name,!!msg.is_system,false,id)
        ?? hostWindow.formatAsDisplayedMessage?.(text,{message_id:id})
        ?? (typeof formatAsDisplayedMessage==='function'?formatAsDisplayedMessage(text,{message_id:id}):null);
    } catch {return null;}
  }

  function ledger({value:raw,closed},opened,key) {
    const analysis=raw.match(/<analysis>([\s\S]*?)(?:<\/analysis>|(?=<JSONPatch>)|$)/i)?.[1]?.trim();
    const patch=raw.match(/<JSONPatch>([\s\S]*?)(?:<\/JSONPatch>|$)/i)?.[1]?.trim();
    const box=make('details','jy-floor-ledger');
    let ops;
    try {const value=JSON.parse(patch);if (Array.isArray(value)) ops=value;} catch {}
    box.open=opened.has(key);
    box.addEventListener('toggle',()=>{
      if (!box.isConnected) return;
      if (box.open) opened.add(key);
      else opened.delete(key);
    });
    const summary=closed?(ops?'本层变量更新 · '+ops.length+' 项':'本层变量更新 · 待核对'):'变量更新中…';
    box.append(make('summary','',summary));
    if (analysis) box.append(make('h5','','更新摘要'),make('pre','',analysis));
    if (ops?.length) {
      const list=make('ul'),labels={add:'新增',replace:'修改',remove:'移除',move:'移动',copy:'复制',test:'核对'};
      for (const op of ops) {
        const row=make('li','',labels[op?.op] || op?.op || '变更');
        row.append(' ',make('code','',String(op?.path ?? '')));
        list.append(row);
      }
      box.append(make('h5','','变量变更'),list);
    }
    if (patch) {
      const source=make('details');
      source.append(make('summary','','JSON Patch'),make('pre','',ops?JSON.stringify(ops,null,2):patch));
      box.append(source);
    }
    if (!analysis && !patch) box.append(make('p','',raw.trim() || '等待本层更新。'));
    return box;
  }

  function syncContent(area,content,stamp) {
    const controlSelector='[data-jy-floor-slot],[data-jy-handbook-floor]';
    const controls=[...area.children].filter(n=>n.matches(controlSelector));
    const pageCodes=root=>[...root.querySelectorAll('pre > code')].filter(e=>!e.closest('.jy-prose-piece') && isPage(e.textContent));
    const nativeLayer=rendered.get(area)?.stamp.parentNode!==area;
    if (nativeLayer) {
      // 助手可能已把页面源码里的变量换成了本楼的值。按本次宿主排版的代码块顺序记住对应源文。
      const live=pageCodes(area),fresh=pageCodes(content);
      if (live.length===fresh.length) live.forEach((code,i)=>frontendSources.set(code.parentElement,fresh[i].textContent));
    }
    function sourceKeys(element) {
      if (element.localName==='iframe') return ['frame:'+JSON.stringify([element.getAttribute('srcdoc'),element.getAttribute('src')])];
      const source=element.textContent,original=frontendSources.get(element.parentElement);
      if (original!==undefined && original!==source) return ['page:'+original,'page:'+source];
      if (isPage(source)) return ['page:'+source];
      // 其余代码保留语言、高亮和复制按钮。
      const classes=[...element.classList].filter(c=>c!=='hljs' && !element.classList.contains('custom-'+c));
      return [JSON.stringify(['pre',classes,source])];
    }
    const keysFor=node=>{
      if (node.nodeType===3) return ['text:'+node.data];
      if (node.nodeType!==1 || node.matches(controlSelector+', .jy-prose-piece')) return [];
      const code=node.matches('pre, .TH-render')?node.querySelector(':scope > code, :scope > pre > code'):null;
      if (code || node.localName==='iframe') return sourceKeys(code || node);
      const nested=[...node.querySelectorAll('pre > code, iframe')].filter(e=>e.localName!=='iframe' || !e.closest('.TH-render'));
      if (nested.length) return nested.flatMap(sourceKeys).map(key=>'branch:'+node.localName+':'+key);
      return ['html:'+node.outerHTML];
    };

    function reconcile(parent,desired) {
      const byKey=new Map(),kept=new Set();
      for (const child of parent.childNodes) {
        for (const key of keysFor(child)) {
          if (!byKey.has(key)) byKey.set(key,[]);
          byKey.get(key).push(child);
        }
      }
      const children=desired.map(node=>{
        if (node.parentNode===parent) {kept.add(node);return node;}
        for (const key of keysFor(node)) {
          const match=byKey.get(key)?.find(child=>!kept.has(child));
          if (!match) continue;
          kept.add(match);
          // 保留引用、列表或折叠栏本身，就地更新内部正文。助手挂载的容器不拆、不搬。
          if (key.startsWith('branch:')) reconcile(match,[...node.childNodes]);
          return match;
        }
        return node;
      });
      // 先清掉过期正文，再把新片段插进空位。带 iframe 的节点即使短暂断开也会丢失交互状态。
      for (const child of [...parent.childNodes]) if (!kept.has(child)) child.remove();
      let cursor=parent.firstChild;
      for (const child of children) {
        if (child!==cursor) {
          if (child.parentNode===parent && parent.moveBefore) parent.moveBefore(child,cursor);
          else parent.insertBefore(child,cursor);
        }
        cursor=child.nextSibling;
      }
    }
    reconcile(area,[...(stamp?[stamp]:[]),...content.childNodes,...controls]);
  }
  function syncStreamingProse(area,snapshot) {
    const surface=area.parentElement?.querySelector(':scope > .TH-streaming');
    if (!surface) return;
    // 流式助手把相邻正文合并进一个 div，每个前端或折叠块单占一段。只同步有美化的正文段。
    const groups=[];
    for (const node of area.childNodes) {
      if (node.nodeType!==1 && node.nodeType!==3) continue;
      if (node.nodeType===3 && !node.data.trim()) {
        if (groups.at(-1)?.kind==='text') groups.at(-1).nodes.push(node);
        continue;
      }
      if (node.matches?.('[data-jy-floor-slot],[data-jy-handbook-floor]')) continue;
      const codes=node.querySelectorAll?.(node.localName==='pre'?':scope > code':'pre > code');
      const page=node.matches?.('iframe,.TH-render') || [...(codes || [])].some(e=>isPage(e.textContent));
      const kind=page?'page':node.localName==='details'?'details':'text';
      if (kind==='text' && groups.at(-1)?.kind===kind) groups.at(-1).nodes.push(node);
      else groups.push({kind,nodes:[node]});
    }
    const chunks=[...surface.children].filter(el=>el.localName==='iframe' || el.childElementCount || el.textContent.trim());
    if (groups.length!==chunks.length) return;
    const piece='.jy-prose-piece,.jy-prose-inline';
    for (const [index,group] of groups.entries()) {
      const target=chunks[index];
      if (group.kind==='page' || target.localName!=='div' || target.querySelector('iframe,.TH-render')) continue;
      const saved=streamCopies.get(target);
      if (saved && saved.snapshot===snapshot && saved.stamp.parentNode===target) continue;
      if (!target.querySelector(piece) && !group.nodes.some(n=>n.matches?.(piece) || n.querySelector?.(piece))) continue;
      const next=doc.createDocumentFragment();
      for (const n of group.nodes) next.append(n.cloneNode(true));
      const stamp=doc.createComment('金庸流式正文');
      syncContent(target,next,stamp);streamCopies.set(target,{snapshot,stamp});
    }
  }
  function restoreNative(area,{display,msg,id}) {
    const html=formatNative(display,msg,id);
    if (typeof html!=='string') return;
    const template=doc.createElement('template');
    template.innerHTML=html;
    syncContent(area,template.content);
    rendered.delete(area);
    syncStreamingProse(area,null);
  }

  function draw(m) {
    const id=Number(m.getAttribute('mesid')),ctx=context(),msg=ctx?.chat?.[id];
    if (!Number.isInteger(id) || id<=0 || m.getAttribute('is_user')==='true' ||
        msg?.is_user || msg?.is_system || m.querySelector('.edit_textarea,.mes_edit_textarea')) return;
    const area=m.querySelector('.mes_text'),raw=msg?.mes;
    if (!area || typeof raw!=='string') return;
    const streamId=ctx.streamingProcessor?.messageId;
    const streaming=generating && id===(Number.isInteger(streamId) && streamId>=0?streamId:ctx.chat.length-1);
    const display=!streaming && typeof msg.extra?.display_text==='string'?msg.extra.display_text:raw;
    const hero=readFloor(id)?.stat_data.主角?.姓名 || ctx.name1;
    const old=rendered.get(area);
    const mounted=old?.stamp.parentNode===area;
    const swipe=msg.swipe_id;
    if (!mounted || old.raw!==raw || old.display!==display || old.hero!==hero || old.swipe!==swipe || old.streaming!==streaming) {
      if (proseMarkup.test(display) || (raw!==display && /<UpdateVariable\s*>/i.test(raw))) {
        let state=states.get(msg);
        if (!state || state.swipe!==swipe) {
          state={swipe,battles:new Set(),updates:new Set()};
          states.set(msg,state);
        }
        let text=display;
        if (display!==raw && !/<UpdateVariable\s*>/i.test(display)) {
          const updates=splitJinyongProse(raw).filter(token=>token.type==='update');
          for (const update of updates) text+='\n\n'+update.raw;
        }
        const content=renderJinyongProse({
          doc,text,streaming,avatarFor,heroNames:[hero,ctx.name1].filter(Boolean),openBattles:state.battles,
          renderUpdate:(token,index)=>ledger(token,state.updates,index),
          format:source=>formatNative(source,msg,id),
        });
        if (content) {
          const stamp=mounted?old.stamp:doc.createComment('金庸正文片段');
          syncContent(area,content,stamp);
          rendered.set(area,{stamp,raw,display,hero,swipe,streaming,msg,id});
        } else if (mounted) restoreNative(area,{display,msg,id});
      } else if (mounted) restoreNative(area,{display,msg,id});
    }
    if (!streaming && rendered.has(area)) syncStreamingProse(area,rendered.get(area));
    if (!area.querySelector('[data-jy-floor-slot]')) {
      const slot=make('div');slot.dataset.jyFloorSlot=String(id);area.append(slot);
    }
  }

  const pending=new Set();
  let scheduled=0;
  function queue(m) {
    if (m) pending.add(m);
    if (!scheduled && pending.size) scheduled=hostWindow.setTimeout(()=>{
      scheduled=0;
      for (const row of pending) if (row.isConnected) draw(row);
      pending.clear();
    },16);
  }
  const scan=()=>{for (const m of chat.querySelectorAll('.mes[mesid]')) queue(m);};
  const observer=new hostWindow.MutationObserver(changes=>{
    for (const c of changes) {
      queue(c.target.closest?.('.mes[mesid]') || c.target.parentElement?.closest('.mes[mesid]'));
      for (const node of c.addedNodes) {
        if (node.matches?.('.mes[mesid]')) queue(node);
        node.querySelectorAll?.('.mes[mesid]').forEach(queue);
      }
    }
  });
  observer.observe(chat,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['mesid']});
  for (const key of ['CHAT_CHANGED','MORE_MESSAGES_LOADED','CHARACTER_MESSAGE_RENDERED','MESSAGE_RECEIVED','MESSAGE_EDITED',
    'MESSAGE_UPDATED','MESSAGE_SWIPED']) on(events[key],scan);
  on(events.GENERATION_STARTED,()=>{generating=true;scan();});
  for (const key of ['GENERATION_ENDED','GENERATION_STOPPED']) on(events[key],()=>{generating=false;scan();});
  cleanup.push(()=>{
    observer.disconnect();hostWindow.clearTimeout(scheduled);style.remove();
    doc.getElementById(PROSE_ART_ID)?.remove();
    hostWindow.removeEventListener(PROSE_PREFS_EVENT,applyTheme);
    hostWindow.removeEventListener('storage',onStorage);
    hostWindow.removeEventListener(PORTRAIT_PREFS_EVENT,refreshPortraits);
    hostWindow.removeEventListener('storage',onPortraitStorage);
    delete chat.dataset.jyProse;
    delete chat.dataset.jyProseTone;
    delete chat.dataset.jyProseFont;
    for (const area of chat.querySelectorAll('.mes_text')) {
      const frame=rendered.get(area);
      if (frame?.stamp.parentNode===area) restoreNative(area,frame);
    }
    for (const n of chat.querySelectorAll('[data-jy-floor-slot]:empty')) n.remove();
  });
  scan();
}

// 酒馆助手为每项脚本创建独立 iframe，切换角色时一并释放监听。
function runJinyongScript(name, install, needsMvu=true) {
  $(() => {
    const frame=typeof window==='undefined'?null:window.frameElement;
    const hostWindow=typeof window==='undefined'?null:window.parent;
    const doc=hostWindow?.document;
    // 酒馆的背景设置抽屉可能含有一份同 ID 的聊天预览。
    const chatSurface=()=>doc?.querySelector('body > #sheld') || doc?.querySelector('#sheld:not(#top-settings-holder *)') || doc;
    const sharedRoot=hostWindow || globalThis;
    const shared=sharedRoot.__jinyongFifteenScripts ??= {};
    const events=typeof tavern_events==='undefined'?{}:tavern_events;
    const cleanup=[];
    let stopped=false,observer;
    function clear() {
      if (stopped) return;
      stopped=true;
      observer?.disconnect();
      for (const fn of cleanup.reverse()) fn();
    }
    function on(event,handler) {
      if (!event || stopped) return;
      const registration=eventOn(event,handler);
      cleanup.push(()=>{
        if (typeof eventRemoveListener==='function') eventRemoveListener(event,handler);
        else if (typeof registration==='function') registration();
        else registration?.stop?.();
      });
    }
    function expose(key,value) {
      shared[key]=value;
      cleanup.push(()=>{if(shared[key]===value) delete shared[key];});
    }
    if (frame && hostWindow?.MutationObserver) {
      observer=new hostWindow.MutationObserver(()=>{if (!frame.isConnected) clear();});
      observer.observe(hostWindow.document.body,{childList:true,subtree:true});
    }
    if (typeof window!=='undefined') window.addEventListener('pagehide',e=>{if (!e.persisted) clear();},{once:true});
    async function start() {
      if (needsMvu) await waitGlobalInitialized('Mvu');
      if (stopped || (frame && !frame.isConnected)) return;
      const mvu=needsMvu?Mvu:null;
      const scope=id=>({type:'message',message_id:id});
      function readRawFloor(id) {
        const target=scope(id);
        if (mvu) return mvu.getMvuData(target);
        if (typeof getVariables==='function') return getVariables(target);
        if (typeof Mvu!=='undefined') return Mvu.getMvuData(target);
        throw new Error('酒馆助手的楼层变量尚未就绪，请稍后再保存。');
      }
      function readFloor(id) {
        try {
          const row=readRawFloor(id);
          return row?.stat_data?.主角 && row.stat_data.时空?row:null;
        } catch {return null;}
      }
      function writeFloor(id,value) {
        const target=scope(id);
        if (mvu) return mvu.replaceMvuData(value,target);
        if (typeof replaceVariables==='function') return replaceVariables(value,target);
        if (typeof Mvu!=='undefined') return Mvu.replaceMvuData(value,target);
        throw new Error('酒馆助手的楼层变量尚未就绪，请稍后再保存。');
      }
      const lastMessage=()=>typeof getLastMessageId==='function'?getLastMessageId():-1;
      function latest(last=lastMessage()) {
        for (let id=last;id>=0;id--) {
          const v=readFloor(id);
          if (v) return {id,v};
        }
        return null;
      }
      await install({hostWindow,chatSurface,shared,events,mvu,on,expose,cleanup,readFloor,readRawFloor,writeFloor,lastMessage,latest});
    }
    void start().catch(error=>{clear();console.error(name,error);});
  });
}

function reviseWorldPassages(content, passages) {
  if (typeof content!=='string' || !passages) return content;
  return content.split(/(\r?\n)/).map(line=>passages.get(line) ?? line).join('');
}


runJinyongScript('金庸楼层',installFloors,false);