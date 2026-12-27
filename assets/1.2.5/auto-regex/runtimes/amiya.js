var N = ":root{--bg: #070b11;--panel: #0d141e;--panel2: #131c29;--panel3: #18233340;--line: rgba(140, 180, 230, .14);--line2: rgba(140, 180, 230, .3);--text: #e6edf6;--muted: #8797ad;--accent: #6cb8ff;--accent-ink: #04111d;--danger: #ff6b3d;--s6: #ff8a3d;--s5: #ffd04a;--s4: #c39bff;--s3: #6cb8ff;--latin: \"Rajdhani\", \"Be Vietnam Pro\", \"Bahnschrift\", \"DIN Alternate\", Consolas, sans-serif;color-scheme:dark}*{box-sizing:border-box}html,body{margin:0;height:100%;background:transparent;color:var(--text);font:14px/1.6 \"Be Vietnam Pro\",system-ui,-apple-system,sans-serif;-webkit-tap-highlight-color:transparent}button,input{font:inherit;color:inherit}button{cursor:pointer}button:disabled{cursor:not-allowed}:focus-visible{outline:2px solid var(--accent);outline-offset:2px}.tm{position:fixed;inset:0;display:none;align-items:center;justify-content:center}.tm.active{display:flex}.tm-backdrop{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 40%,#102034d1,#03060aeb);backdrop-filter:blur(3px);animation:tm-fade .25s ease-out}.tm.closing .tm-backdrop{animation:tm-fade .18s ease-in reverse both}.tm.closing .tm-panel{animation:tm-out .18s ease-in both}.tm.busy .tm-body{cursor:progress}.tm.busy .tm-btn{pointer-events:none;opacity:.7}.tm-panel{position:relative;display:grid;grid-template-columns:minmax(0,43fr) minmax(0,57fr);grid-template-rows:auto auto 1fr;grid-template-areas:\"top top\" \"amiya nav\" \"amiya body\";width:min(1480px,calc(100vw - 64px));height:min(960px,calc(100vh - 64px));height:min(960px,calc(100dvh - 64px));overflow:hidden;border:1px solid rgba(140,180,230,.2);background:radial-gradient(ellipse at 23% 38%,rgba(83,119,158,.2),transparent 48%),linear-gradient(115deg,#111b28,#080e17 52%,#080d14);box-shadow:0 30px 80px #0009,0 0 0 1px #0006;animation:tm-in .28s cubic-bezier(.2,.8,.2,1)}.tm-panel:before{content:\"\";position:absolute;top:-1px;right:-1px;z-index:3;border-style:solid;border-width:0 22px 22px 0;border-color:transparent var(--accent) transparent transparent}@keyframes tm-in{0%{opacity:0;transform:translateY(14px) scale(.98)}to{opacity:1;transform:none}}@keyframes tm-out{to{opacity:0;transform:translateY(10px) scale(.985)}}@keyframes tm-fade{0%{opacity:0}}.tm-top{grid-area:top;display:flex;align-items:center;gap:16px;padding:16px 28px;position:relative;overflow:hidden;border-bottom:1px solid var(--line);z-index:4;background:#060c146b}.tm-top:after{content:\"\";position:absolute;left:0;bottom:-1px;width:35%;height:1px;background:linear-gradient(90deg,transparent,#cfe8ff,transparent);transform:translate(-100%);animation:tm-sweep 1.1s .15s ease-out both;pointer-events:none}@keyframes tm-sweep{70%{opacity:1}to{opacity:0;transform:translate(300%)}}.tm-title{display:flex;align-items:center;gap:12px;min-width:0}.tm-title b{display:block;font-size:16px;letter-spacing:1.2px}.tm-title span{display:block;color:var(--muted);font:600 11px/1.2 var(--latin);letter-spacing:3px}.tm-gem{flex:none;width:18px;height:18px;background:linear-gradient(135deg,#bfe2ff,var(--accent) 45%,#1d4f86);transform:rotate(45deg);box-shadow:0 0 14px #6cb8ffb3}.tm-stats{display:flex;align-items:center;gap:8px;margin-left:auto}.tm-chip{padding:2px 9px;border:1px solid var(--line2);color:#b9cbe0;font-size:12px}.tm-fp{display:flex;align-items:baseline;gap:6px;padding:2px 12px;border:1px solid rgba(108,184,255,.5);background:#6cb8ff1a}.tm-fp.down{animation:tm-fp-down .8s ease-out}.tm-fp.up{animation:tm-fp-up .8s ease-out}@keyframes tm-fp-down{0%{border-color:var(--danger);background:#ff6b3d59}}@keyframes tm-fp-up{0%{border-color:var(--s5);background:#ffd04a59}}.tm-fp b{font-variant-numeric:tabular-nums}.tm-fp small{color:var(--accent);font:700 11px var(--latin);letter-spacing:2px}.tm-fp b{font:700 19px/1.2 var(--latin);letter-spacing:1px}.tm-close{flex:none;width:34px;height:34px;border:1px solid var(--line2);background:transparent;font-size:15px}.tm-close:hover{border-color:var(--accent);background:#6cb8ff1f}.tm-nav{grid-area:nav;position:relative;z-index:3;display:flex;flex-direction:row;gap:4px;padding:16px 24px 12px;background:#060c14b3;border-bottom:1px solid var(--line)}.tm-nav button{flex:1;min-width:0;position:relative;display:grid;grid-template-columns:22px minmax(0,1fr);grid-template-rows:auto auto;align-items:center;column-gap:6px;padding:9px 10px;border:1px solid transparent;background:transparent;text-align:left;color:var(--muted);transition:background .2s,border-color .2s,color .2s}.tm-nav button b,.tm-nav button span{transition:transform .2s}.tm-nav button:hover b,.tm-nav button:hover span{transform:translate(3px)}.tm-nav button i{grid-row:span 2;font:700 16px var(--latin);font-style:normal;color:#4d6582}.tm-nav button b{font-size:13px;letter-spacing:.5px;color:#c9d6e6}.tm-nav button span{font:600 9px/1.2 var(--latin);letter-spacing:1px}.tm-nav button:hover{background:#6cb8ff0f}.tm-nav button.on{border-color:#6cb8ff66;background:linear-gradient(90deg,#6cb8ff33,#6cb8ff0a);color:var(--accent)}.tm-nav button.on b{color:#fff}.tm-nav button.on i{color:var(--accent)}.tm-nav button.on:before{content:\"\";position:absolute;left:-1px;top:6px;bottom:6px;width:3px;background:var(--accent);box-shadow:0 0 8px var(--accent);animation:tm-bar .3s cubic-bezier(.2,.8,.2,1)}@keyframes tm-bar{0%{opacity:0;transform:scale(.2)}}.tm-amiya{grid-area:amiya;position:relative;isolation:isolate;min-width:0;min-height:0}.tm-amiya:before{content:\"\";position:absolute;inset:12% 8% 18%;border:1px solid rgba(158,189,222,.1);border-radius:50%;transform:rotate(-18deg);pointer-events:none}.tm-wordmark{position:absolute;top:18px;left:24px;color:#a7c5e614;font:700 clamp(90px,8.5vw,150px)/1 var(--latin);letter-spacing:-4px;pointer-events:none}.tm-portrait{position:absolute;inset:0 -8% 0 0;z-index:1;color:#afd2ff52;pointer-events:none}.tm-portrait svg{position:absolute;left:15%;bottom:0;width:70%;height:80%}.tm-portrait.has-portrait svg{visibility:hidden}.tm-portrait img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;object-position:50% 100%;opacity:0;transition:opacity .3s}.tm-portrait img.on{opacity:1}.tm-identity{position:absolute;z-index:2;left:32px;bottom:154px;text-shadow:0 2px 20px #050b13,0 1px 4px #050b13}.tm-identity>span:first-child{color:#b3c7df;font-size:11px;letter-spacing:2px}.tm-identity h1{margin:8px 0 12px;color:#f2f6fb;font-size:clamp(34px,3.4vw,52px);font-weight:500;line-height:1.1;letter-spacing:4px}.tm-line{position:absolute;z-index:2;left:32px;right:24px;bottom:32px;max-width:360px;margin:0;padding:10px 0 10px 16px;border-left:1px solid rgba(166,199,233,.6);background:linear-gradient(90deg,#060c15e0,#060c1500);color:#d4e2f2;font-size:13px;line-height:1.85;text-shadow:0 1px 5px #050b13;cursor:default}.tm-line.typing:after{content:\"▍\";margin-left:1px;color:var(--accent);animation:tm-caret .8s steps(1) infinite}@keyframes tm-caret{50%{opacity:0}}.tm-sign{color:#829dbd;font:600 10px var(--latin);letter-spacing:3px}.tm-body{grid-area:body;position:relative;z-index:3;min-width:0;min-height:0;overflow-x:hidden;overflow-y:auto;overscroll-behavior:contain;background:#060c14b3;outline:none;scrollbar-width:thin;scrollbar-color:#2a3b52 transparent}.tm-view{display:flex;flex-direction:column;gap:18px;min-height:100%;padding:24px 28px 28px}.tm-view.next{animation:tm-from-right .32s cubic-bezier(.2,.8,.2,1)}.tm-view.prev{animation:tm-from-left .32s cubic-bezier(.2,.8,.2,1)}.tm-view.enter>:not(.tm-dock){animation:tm-rise .42s cubic-bezier(.2,.8,.2,1) both}.tm-view.enter>:nth-child(2){animation-delay:.05s}.tm-view.enter>:nth-child(3){animation-delay:.1s}.tm-view.enter>:nth-child(4){animation-delay:.15s}.tm-view.enter>:nth-child(n+5){animation-delay:.2s}@keyframes tm-from-right{0%{transform:translate(16px)}}@keyframes tm-from-left{0%{transform:translate(-16px)}}@keyframes tm-rise{0%{opacity:0;transform:translateY(10px)}}.tm-sec h3{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 10px;margin:0 0 10px;padding-bottom:6px;border-bottom:1px solid var(--line);font-weight:400}.tm-sec h3 b{font-size:15px;letter-spacing:1px}.tm-sec h3 span{color:#4d6582;font:700 11px var(--latin);letter-spacing:3px}.tm-sec h3 em{margin-left:auto;color:var(--muted);font-size:12px;font-style:normal}.tm-btn{--c: var(--accent);display:inline-flex;flex-direction:column;align-items:center;justify-content:center;min-width:116px;padding:7px 18px;border:0;background:var(--c);color:var(--accent-ink);clip-path:polygon(10px 0,100% 0,100% calc(100% - 10px),calc(100% - 10px) 100%,0 100%,0 10px);position:relative;transition:filter .15s,transform .15s}.tm-btn:after{content:\"\";position:absolute;inset:0;background:linear-gradient(110deg,transparent 30%,rgba(255,255,255,.32) 50%,transparent 70%);transform:translate(-120%);pointer-events:none}.tm-btn:hover:not(:disabled):after{transform:translate(120%);transition:transform .6s ease}.tm-btn b{font-size:14px;letter-spacing:.5px}.tm-btn small{font:700 12px var(--latin);letter-spacing:1px;opacity:.8}.tm-btn:hover:not(:disabled){filter:brightness(1.12)}.tm-btn:active:not(:disabled){transform:translateY(1px)}.tm-btn:disabled{background:#233142;color:#7a8ba0}.tm-btn.danger{--c: var(--danger);color:#1d0a03}.tm-btn.ghost{background:transparent;color:var(--c);box-shadow:inset 0 0 0 1px var(--c)}.tm-input{width:100%;padding:10px 12px;border:1px solid var(--line2);background:var(--panel);color:var(--text)}.tm-input:focus{border-color:var(--accent);outline:none}.tm-input::placeholder{color:#5d6f86}.tm-hint{margin:-6px 0 0;color:var(--muted);font-size:12px}.tm-warn{margin:0;padding:8px 12px;border:1px solid rgba(255,107,61,.45);background:#ff6b3d14;color:#ffb39a}.tm-empty{margin:0;padding:18px;border:1px dashed var(--line2);color:var(--muted);text-align:center}.tm-list{margin:0;padding-left:18px;color:#b9c7d8;font-size:13px}.tm-list li+li{margin-top:3px}.tm-seg{display:flex;flex-wrap:wrap;border:1px solid var(--line2);align-self:flex-start}.tm-seg button{padding:7px 16px;border:0;background:transparent;color:var(--muted);letter-spacing:.5px}.tm-seg button+button{border-left:1px solid var(--line2)}.tm-seg button.on{background:var(--accent);color:var(--accent-ink);font-weight:700}.tm-dock{position:sticky;bottom:-28px;z-index:2;display:flex;align-items:center;gap:14px;margin:auto -28px -28px;padding:12px 28px;border-top:1px solid var(--line2);background:#090e15f7}.tm-dock>span{margin-left:auto;color:var(--muted)}.tm-dock>span b{color:var(--text);font:700 20px var(--latin)}.tm-row-end{display:flex;justify-content:flex-end}.tm-toast{position:fixed;left:50%;bottom:28px;z-index:10;padding:8px 18px;border:1px solid var(--accent);background:#0d1a2a;opacity:0;transform:translate(-50%,8px);transition:opacity .2s,transform .2s;pointer-events:none}.tm-toast.on{opacity:1;transform:translate(-50%)}.rc-banner{position:relative;display:flex;align-items:center;min-height:170px;padding:22px 26px;overflow:hidden;border:1px solid var(--line2);background:radial-gradient(circle at 78% 50%,rgba(108,184,255,.35),transparent 42%),linear-gradient(115deg,#0c1624,#12233a 55%,#0a1220)}.rc-banner:before{content:\"\";position:absolute;inset:0;background:linear-gradient(100deg,transparent 40%,rgba(160,210,255,.1) 50%,transparent 60%);transform:translate(-100%);animation:rc-sweep 6s ease-in-out infinite;pointer-events:none}@keyframes rc-sweep{60%,to{transform:translate(100%)}}.rc-banner:after{content:\"\";position:absolute;inset:0;background:repeating-linear-gradient(115deg,transparent 0 22px,rgba(140,190,255,.04) 22px 23px);pointer-events:none}.rc-copy{position:relative;z-index:1;max-width:65%}.rc-copy span{color:var(--accent);font:700 11px var(--latin);letter-spacing:3px}.rc-copy h2{margin:2px 0 6px;font-size:26px;letter-spacing:3px;text-shadow:0 0 24px rgba(108,184,255,.5)}.rc-copy p{margin:0;color:#b9cbe0;font-size:13px}.rc-crystal{position:absolute;right:12%;top:50%;width:120px;height:120px;transform:translateY(-50%)}.rc-crystal i{position:absolute;inset:0;border:1px solid rgba(160,210,255,.55);background:linear-gradient(135deg,#bee4ff59,#1e508c26);transform:rotate(45deg) scale(.7);animation:rc-float 6s ease-in-out infinite;box-shadow:0 0 30px #6cb8ff59}.rc-crystal i:nth-child(2){transform:rotate(45deg) scale(.42) translate(-120%,60%);animation-delay:-2s}.rc-crystal i:nth-child(3){transform:rotate(45deg) scale(.3) translate(150%,-110%);animation-delay:-4s}@keyframes rc-float{50%{translate:0 -8px}}.rc-rates{display:flex;flex-direction:column;gap:6px}.rc-bar{display:flex;height:8px;gap:2px}.rc-bar i{min-width:6px}.rc-legend{display:flex;flex-wrap:wrap;gap:4px 16px;font-size:12px}.s6{--c: var(--s6)}.s5{--c: var(--s5)}.s4{--c: var(--s4)}.s3{--c: var(--s3)}.rc-bar i{background:var(--c)}.rc-legend span{color:var(--c)}.rc-legend em{margin-left:auto;color:var(--muted);font-style:normal}.rc-pity{display:flex;flex-direction:column;gap:6px;padding:10px 12px;border:1px solid var(--line);border-left:3px solid var(--s6);background:linear-gradient(90deg,rgba(255,138,61,.08),transparent 60%),var(--panel)}.rc-pity-top{display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 12px}.rc-pity-top b{color:var(--s6);letter-spacing:1px}.rc-pity-top span{color:#c2cfdf;font-size:13px}.rc-pity-top em{color:#fff;font:700 15px var(--latin);font-style:normal}.rc-pity-top small{margin-left:auto;color:var(--muted);font-size:12px}.rc-pity-bar{position:relative;height:6px;background:#1d2838}.rc-pity-bar i{display:block;height:100%;background:linear-gradient(90deg,#6cb8ff,#ffd04a);transition:width .6s cubic-bezier(.2,.8,.2,1)}.rc-pity.hot .rc-pity-bar i{background:linear-gradient(90deg,#ffd04a,var(--s6));box-shadow:0 0 8px #ff8a3d99}.rc-pity-bar span{position:absolute;top:-3px;bottom:-3px;width:2px;background:var(--s6);opacity:.8}.rc-actions{display:grid;grid-template-columns:1fr 1fr;gap:12px}.rc-actions .tm-btn{min-height:64px}.rc-actions .tm-btn[data-big]:not(:disabled){--c: #ffb35c;color:#2a1402}.rc-actions .tm-btn b{font-size:17px;letter-spacing:1.5px}.rc-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(132px,1fr));grid-auto-flow:dense;gap:8px}.rc-op{position:relative;padding:9px 10px 10px 14px;border:1px solid rgba(255,255,255,.07);background:#141e2c;background:linear-gradient(135deg,color-mix(in srgb,var(--c) 16%,#141e2c),#141e2c 70%);transition:border-color .2s}.rc-op:hover{border-color:var(--c)}.rc-op[open] .rc-fx{animation:tm-rise .3s ease-out}.rc-op:before{content:\"\";position:absolute;left:0;top:0;bottom:0;width:3px;background:var(--c)}.rc-star{color:var(--c);font-size:11px;letter-spacing:1px}.rc-name{font-size:15px;font-weight:700}.rc-pot{display:flex;gap:3px}.rc-pot i{width:12px;height:4px;background:#2a3a50}.rc-pot i.on{background:var(--c)}.rc-op summary{display:flex;flex-direction:column;gap:3px;list-style:none;cursor:pointer}.rc-op summary::-webkit-details-marker{display:none}.rc-op[open]{grid-column:1 / -1}.rc-fx{margin-top:8px;padding-top:8px;border-top:1px solid var(--line);color:#c2cfdf;font-size:12px;line-height:1.6}.rc-fx p{margin:0 0 4px}.rc-fx ul{margin:0;padding:0;list-style:none}.rc-fx li b{margin-right:6px;color:var(--c)}.fg-levels{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.fg-levels div{position:relative;display:flex;flex-direction:column;gap:2px;padding:10px 12px;border:1px solid var(--line);background:var(--panel)}.fg-levels b{color:var(--accent);letter-spacing:1px}.fg-levels span{color:#c2cfdf;font-size:12px;line-height:1.5}.fg-levels small{position:absolute;top:8px;right:10px;color:#4d6582;font:700 13px var(--latin)}.fg-rows{display:flex;flex-direction:column;gap:6px}.fg-row{display:flex;align-items:center;gap:14px;padding:8px 8px 8px 14px;border:1px solid var(--line);background:var(--panel)}.fg-main{flex:1;min-width:0;display:flex;flex-direction:column}.fg-main b{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:15px}.fg-main small{display:flex;gap:8px;color:var(--muted)}.q{padding:0 6px;border:1px solid currentColor;font-size:11px;line-height:1.5}.q-common{color:#b5bcc6}.q-excellent{color:#6fd18e}.q-rare{color:#6cb8ff}.q-epic{color:#c39bff}.q-legend{color:#ffd04a}.q-mythic,.q-unique{color:#ff8a3d}.fg-pips{display:flex;gap:4px}.fg-pips i{width:10px;height:10px;border:1px solid #3c5470;transform:rotate(45deg)}.fg-pips i.on{border-color:var(--accent);background:var(--accent);box-shadow:0 0 6px var(--accent)}.fg-row .tm-btn{min-width:140px;padding:5px 14px}.fg-row .tm-btn b{font-size:13px}.fg-max,.fg-na{min-width:140px;color:var(--muted);font-size:12px;text-align:center}.fg-max{color:var(--accent)}.fg-mats{display:flex;flex-direction:column;gap:8px}.fg-mat{display:flex;align-items:center;gap:14px;padding:12px 14px;border:1px solid var(--line);background:var(--panel)}.fg-ore{flex:none;width:34px;height:34px;background:linear-gradient(135deg,#3b3f48,#0e1015 60%,#2b2f38);clip-path:polygon(50% 0,100% 38%,82% 100%,18% 100%,0 38%);box-shadow:inset 0 0 0 2px #ff8c4666;filter:drop-shadow(0 0 6px rgba(255,138,61,.45))}.fg-ore.gold{background:linear-gradient(135deg,#ffe7a6,#c58a1a 55%,#6b4507);filter:drop-shadow(0 0 8px rgba(255,208,74,.6))}.fg-mat-info{flex:1;min-width:0;display:flex;flex-direction:column}.fg-mat-info small{color:var(--muted);font-size:12px}.fg-step{display:flex;align-items:center;border:1px solid var(--line2)}.fg-step button{width:32px;height:32px;border:0;background:transparent;font-size:18px}.fg-step button:hover{background:#6cb8ff24}.fg-step b{min-width:28px;text-align:center;font:700 17px var(--latin)}.fg-price{min-width:86px;text-align:right;font:700 15px var(--latin);color:#b9cbe0}.ct-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:8px}.ct-tag{display:flex;flex-direction:column;gap:2px;padding:10px 12px;border:1px solid var(--line);background:var(--panel);text-align:left;transition:border-color .15s,background .15s,transform .12s}.ct-tag:active{transform:scale(.98)}.ct-tag:hover{border-color:#ff6b3d73}.ct-tag.on{border-color:var(--danger);background:linear-gradient(135deg,#ff6b3d33,#ff6b3d0a);box-shadow:inset 3px 0 0 var(--danger)}.ct-tag-top{display:flex;align-items:center;justify-content:space-between}.ct-tag-top b{font-size:14px;letter-spacing:.5px}.ct-tag-top i,.ct-tags i{color:var(--danger);font-style:normal;font-size:11px;letter-spacing:2px}.ct-tag small{color:#b9c7d8;font-size:12px;line-height:1.5}.ct-sum,.ct-risk{display:flex;flex-direction:column;align-items:center;min-width:80px;padding:2px 10px;border:1px solid rgba(255,107,61,.55);background:#ff6b3d1a}.ct-sum small,.ct-risk small{white-space:nowrap;color:#d79b85;font-size:10px;letter-spacing:1px}.ct-sum b,.ct-risk b{color:#ff7a4d;font:700 26px/1.1 var(--latin)}.ct-dock>span{margin-left:0;flex:1}.ct-active{display:flex;flex-direction:column;gap:14px;padding-bottom:6px;border:1px solid rgba(255,107,61,.45);background:#120f0f}.ct-band{display:flex;align-items:center;gap:12px;padding:8px 16px;background:linear-gradient(90deg,#2a120a,#160f0e);border-bottom:1px solid rgba(255,107,61,.35)}.ct-band i{width:56px;height:14px;background:repeating-linear-gradient(-45deg,var(--danger) 0 6px,transparent 6px 12px)}.ct-band b{white-space:nowrap;letter-spacing:1.5px}.ct-band span{margin-left:auto;color:#c98a72;font:700 11px var(--latin);letter-spacing:3px}.ct-head{display:flex;gap:16px;align-items:center;padding:0 16px}.ct-head h2{margin:0;font-size:20px}.ct-head p{margin:0;color:#c9b6ad}.ct-head p b{color:#ffb39a}.ct-tags{display:flex;flex-direction:column;gap:6px;margin:0;padding:0 16px;list-style:none}.ct-tags li{display:grid;grid-template-columns:minmax(112px,auto) 1fr auto;gap:12px;align-items:center;padding:7px 12px;border:1px solid rgba(255,107,61,.22);background:#ff6b3d0d}.ct-tags span{color:#e7d6ce;font-size:13px}.ct-progress{padding:0 16px;color:#c9b6ad;font-size:12px}.ct-progress div{height:4px;margin-top:4px;background:#2b1d18}.ct-progress i{display:block;height:100%;background:var(--danger)}.ct-active .tm-row-end{padding:0 16px 10px}.ct-note{padding:0 16px}.cr-furnace{position:relative;display:flex;align-items:center;gap:20px;padding:20px 22px;overflow:hidden;border:1px solid rgba(255,138,61,.4);background:radial-gradient(circle at 12% 50%,rgba(255,110,40,.28),transparent 40%),linear-gradient(110deg,#1b0f0b,#10121a 65%)}.cr-furnace.cooling{border-color:var(--line2)}.cr-furnace.active{border-color:#ff8a3dd9;background:radial-gradient(circle at 12% 50%,rgba(255,120,40,.45),transparent 46%),linear-gradient(110deg,#2a120a,#12121a 65%);box-shadow:inset 0 0 30px #ff6e2826}.cr-furnace.active .cr-flame i{animation-duration:1.1s}.cr-furnace.active .cr-furnace-act em{color:var(--s6);font-weight:700}.cr-furnace.cooling{background:linear-gradient(110deg,#16141a,#10121a 65%)}.cr-flame{position:relative;flex:none;width:62px;height:62px}.cr-flame i{position:absolute;inset:0;background:linear-gradient(135deg,#1a1a20,#050507 60%,#26262e);transform:rotate(45deg) scale(.72);box-shadow:0 0 0 1px #ff8c4699,0 0 26px #ff6e2899;animation:cr-burn 2.6s ease-in-out infinite}.cr-flame i+i{transform:rotate(45deg) scale(.36);background:#ff8a3d;box-shadow:0 0 18px #ff8a3d;animation-delay:-1.3s}.cr-furnace.cooling .cr-flame i{animation:none;box-shadow:0 0 0 1px #3a3f4a}.cr-furnace.cooling .cr-flame i+i{background:#4a4f5a}@keyframes cr-burn{50%{opacity:.7}}.cr-furnace-text{flex:1;min-width:0}.cr-furnace-text span{color:var(--s6);font:700 11px var(--latin);letter-spacing:3px}.cr-furnace-text h2{margin:0 0 4px;font-size:20px;letter-spacing:2px}.cr-furnace-text p{margin:0;color:#c9c2bd;font-size:13px}.cr-furnace-act{display:flex;flex-direction:column;align-items:center;gap:6px}.cr-furnace-act em{color:#ffb07a;font-size:12px;font-style:normal}.cr-furnace .tm-btn:not(:disabled){--c: var(--s6);color:#241003}.cr-people{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:8px}.cr-person{display:flex;align-items:center;gap:12px;padding:10px 10px 10px 12px;border:1px solid var(--line);background:var(--panel)}.cr-avatar{flex:none;display:grid;place-items:center;width:40px;height:40px;border:1px solid var(--line2);background:radial-gradient(circle at 50% 30%,#2a3f5e,#0e1724);font-size:17px;font-weight:700}.cr-info{flex:1;min-width:0}.cr-info b{font-size:15px}.cr-info em{margin-left:6px;padding:0 5px;border:1px solid rgba(95,211,160,.5);color:#7fe0b6;font-size:10px;font-style:normal}.cr-bar{height:4px;margin:4px 0 1px;background:#22304a}.cr-bar i{display:block;height:100%;background:linear-gradient(90deg,#6cb8ff,#ff9ccc)}.cr-info small{color:var(--muted);font-size:11px}.cr-person .tm-btn{min-width:96px;padding:5px 12px}.cr-narrate{display:flex;gap:10px;align-items:stretch}.cr-narrate .tm-input{flex:1}.cr-narrate+.tm-hint{margin-top:6px}.cr-pending{display:flex;align-items:center;gap:12px;padding:10px 10px 10px 14px;border:1px solid var(--line2);border-left:3px solid #ff9ccc;background:var(--panel)}.cr-pending div{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}.cr-pending b{font-size:14px;letter-spacing:1px}.cr-pending span{color:#c2cfdf;font-size:13px;word-break:break-word}.cr-pending.now{border-left-color:var(--accent)}.cr-pending.now b:after{content:\"\";display:inline-block;width:6px;height:6px;margin-left:8px;vertical-align:middle;border-radius:50%;background:var(--accent);box-shadow:0 0 6px var(--accent);animation:tm-caret 1.4s ease-in-out infinite}.fx-sign .ct-active{animation:fx-stamp .5s cubic-bezier(.2,1.3,.4,1) both}.fx-sign .ct-band i{animation:fx-hazard .6s linear 2}.fx-furnace .cr-furnace{animation:fx-ignite 1.2s ease-out}.fx-furnace .cr-flame{animation:fx-flare .8s cubic-bezier(.2,.8,.2,1)}.fx-refine .fg-mat{animation:fx-glint .9s ease-out}.fx-refine .fg-ore{animation:fx-flare .7s cubic-bezier(.2,.8,.2,1)}.fx-dream .cr-pending,.fx-narrate .cr-pending{animation:fx-seal .6s cubic-bezier(.2,.8,.2,1) both}@keyframes fx-stamp{0%{opacity:0;transform:scale(1.05)}}@keyframes fx-hazard{to{background-position:17px 0}}@keyframes fx-ignite{0%{box-shadow:inset 0 0 0 999px #ff8a3d66}}@keyframes fx-flare{0%{transform:scale(1.5)}}@keyframes fx-glint{0%{border-color:var(--s5);background:#ffd04a29}}@keyframes fx-seal{0%{opacity:0;transform:translateY(8px);box-shadow:0 0 0 1px #ff9ccc,0 0 24px #ff9ccc80}}.cr-pending .tm-btn{min-width:96px;padding:5px 12px}@media(max-width:760px){.tm-panel{width:100%;height:100vh;height:100dvh;border:0;grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(190px,36vh) minmax(0,1fr) auto;grid-template-rows:auto minmax(190px,36dvh) minmax(0,1fr) auto;grid-template-areas:\"top\" \"amiya\" \"body\" \"nav\";animation:tm-up .28s cubic-bezier(.2,.8,.2,1)}.tm.closing .tm-panel{animation:tm-down .18s ease-in both}.tm-backdrop{display:none}.tm-panel:before{display:none}.tm-amiya:before{inset:6% 6% 0 30%}.tm-wordmark{top:8px;left:16px;font-size:80px;letter-spacing:-2px}.tm-portrait{inset:0 -12px 0 28%}.tm-identity{left:22px;top:48px;bottom:auto}.tm-identity>span:first-child{font-size:10px;letter-spacing:1.5px}.tm-identity h1{margin:8px 0 10px;font-size:32px;letter-spacing:3px}.tm-sign{font-size:8px;letter-spacing:1px}.tm-line{left:22px;right:auto;bottom:16px;width:48%;max-width:280px;padding:5px 0 5px 10px;background:none;font-size:11px;line-height:1.65}.tm-top{gap:10px;padding:10px 12px;padding-top:max(10px,env(safe-area-inset-top))}.tm-title span,.tm-chip{display:none}.tm-title b{font-size:14px;letter-spacing:.8px}.tm-body{border-top:1px solid var(--line)}.tm-view{gap:16px;padding:14px 14px 20px}.tm-nav{flex-direction:row;gap:0;padding:0 0 env(safe-area-inset-bottom);border-top:1px solid var(--line2);border-bottom:0;background:var(--panel)}.tm-nav button{flex:1;display:flex;flex-direction:column;align-items:center;gap:0;padding:8px 0 7px;text-align:center}.tm-nav button i{display:none}.tm-nav button b{font-size:13px}.tm-nav button span{font-size:9px;letter-spacing:1px}.tm-nav button.on:before{inset:-1px 20% auto;width:auto;height:2px}.tm-dock{bottom:-20px;flex-wrap:wrap;gap:10px;margin:auto -14px -20px;padding:10px 14px}.rc-banner{min-height:140px;padding:18px}.rc-copy{max-width:74%}.rc-copy h2{font-size:22px;letter-spacing:2px}.rc-crystal{right:-6%;width:100px;height:100px}.fg-levels{grid-template-columns:1fr}.fg-row{flex-wrap:wrap;gap:8px 12px}.fg-main{flex-basis:calc(100% - 70px)}.fg-row .tm-btn,.fg-max,.fg-na{flex:1}.fg-mat{flex-wrap:wrap}.fg-mat-info{flex-basis:calc(100% - 50px)}.fg-step{margin-left:48px}.fg-price{margin-left:auto}.cr-furnace{flex-wrap:wrap;padding:16px}.cr-furnace-text{flex-basis:calc(100% - 82px)}.cr-furnace-act{flex-direction:row;width:100%;justify-content:space-between}.cr-people{grid-template-columns:1fr}.cr-narrate{flex-direction:column}.ct-head{padding:0 12px}.ct-head h2{font-size:17px}.ct-band span{display:none}.ct-tags{padding:0 12px}.ct-tags li{grid-template-columns:minmax(96px,auto) 1fr}.ct-tags li i{display:none}}@media(min-width:761px)and (max-width:1080px){.tm-panel{width:calc(100vw - 32px);height:calc(100vh - 32px);height:calc(100dvh - 32px);grid-template-columns:minmax(0,39fr) minmax(0,61fr)}.tm-nav{padding:12px 14px;gap:2px}.tm-nav button{display:flex;flex-direction:column;align-items:center;padding:9px 5px}.tm-nav button i{display:none}.tm-identity{left:24px}.tm-line{left:24px;right:18px}}@media(max-width:760px)and (max-height:600px){.tm-identity{top:16px}.tm-identity h1{margin:6px 0 8px;font-size:26px}.tm-identity .tm-sign{display:none}}@media(max-width:760px)and (max-height:600px)and (orientation:landscape){.tm-panel{grid-template-rows:auto 130px minmax(0,1fr) auto}.tm-identity{top:14px}.tm-identity h1{font-size:26px}.tm-line{left:44%;bottom:18px;width:27%;font-size:10px}.tm-portrait{left:66%}}@keyframes tm-up{0%{opacity:0;transform:translateY(24px)}}@keyframes tm-down{to{opacity:0;transform:translateY(24px)}}@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation:none!important;transition:none!important}}";
var O = "(() => {\n  var b = (() => {\n    if (typeof window > \"u\") return globalThis;\n    try {\n      return window.parent && window.parent !== window ? window.parent : window;\n    } catch {\n      return window;\n    }\n  })();\n\n  function U(t) {\n    let e = globalThis[t];\n    if (typeof e == \"function\") return e;\n    let r = b.TavernHelper?.[t];\n    return typeof r == \"function\" ? r : null;\n  }\n\n  function z() {\n    try {\n      return b.SillyTavern?.getContext?.() ?? null;\n    } catch {\n      return null;\n    }\n  }\n\n  function X(t = 1 / 0) {\n    let r = z()?.chat;\n    if (Array.isArray(r)) {\n      let o = [];\n      for (let i = Math.max(0, r.length - t); i < r.length; i++) {\n        let s = r[i];\n        !s || s.is_system || typeof s.mes != \"string\" || o.push({\n          id: i,\n          role: s.is_user ? \"user\" : \"assistant\",\n          text: s.mes,\n          stat: s.variables?.[s.swipe_id ?? 0]?.stat_data\n        });\n      }\n      return o;\n    }\n    let n = U(\"getChatMessages\"), a = U(\"getLastMessageId\");\n    if (!n || !a) return [];\n    try {\n      let o = a();\n      return n(`${Math.max(0, o - t + 1)}-${o}`).filter(i => i.role !== \"system\").map(i => ({\n        id: i.message_id,\n        role: i.role,\n        text: i.message ?? \"\",\n        stat: i.data?.stat_data\n      }));\n    } catch {\n      return [];\n    }\n  }\n\n  function vt() {\n    let t = U(\"getVariables\");\n    if (t) try {\n      let r = t({ type: \"message\", message_id: \"latest\" });\n      if (r?.stat_data) return r.stat_data;\n    } catch {}\n    let e = z()?.chat;\n    if (Array.isArray(e)) {\n      for (let r = e.length - 1; r >= 0; r--) {\n        let n = e[r], a = n?.variables?.[n.swipe_id ?? 0];\n        if (a?.stat_data) return a.stat_data;\n      }\n    }\n    return {};\n  }\n\n  function bt() {\n    let t = z()?.chat;\n    return Array.isArray(t) ? t.length - 1 : -1;\n  }\n\n  function Ut() {\n    try {\n      return b.document.querySelector(\"#send_textarea\");\n    } catch {\n      return null;\n    }\n  }\n\n  function yt(t, e) {\n    let r = Ut();\n    if (!r) return !1;\n    let n = r.value.trim(), a;\n    return e && e.test(n) ? a = n.replace(e, t) : a = n ? `${t}\\n${n}` : t,\n      r.value = a,\n      r.dispatchEvent(new Event(\"input\", { bubbles: !0 })),\n      !0;\n  }\n\n  function Z(t, e = \"info\") {\n    (globalThis.toastr ?? b.toastr)?.[e]?.(t);\n  }\n\n  function ht(t) {\n    let e = U(\"eventOn\"),\n      r = globalThis.tavern_events ?? b.TavernHelper?.tavern_events ?? {},\n      n = 0,\n      a = () => {\n        clearTimeout(n);\n        n = setTimeout(t, 250);\n      },\n      o = [];\n    if (e) {\n      for (let i of [\n        r.MESSAGE_RECEIVED ?? \"message_received\",\n        r.MESSAGE_UPDATED ?? \"message_updated\",\n        r.MESSAGE_SWIPED ?? \"message_swiped\",\n        r.MESSAGE_DELETED ?? \"message_deleted\",\n        r.MESSAGE_EDITED ?? \"message_edited\",\n        \"mag_variable_update_ended\"\n      ]) {\n        try {\n          let s = e(i, a);\n          s?.stop && o.push(() => s.stop());\n        } catch {}\n      }\n    }\n    return () => {\n      clearTimeout(n);\n      for (let i of o) i();\n    };\n  }\n\n  var c = {\n    tierNames: [\"Nhất\", \"Nhị\", \"Tam\", \"Tứ\", \"Ngũ\", \"Lục\", \"Thất\"],\n    contractFee: [200, 500, 2500, 5000, 50000, 150000, 150000],\n    recruitPrice: 1000,\n    recruitRates: { 6: 2, 5: 8, 4: 50, 3: 40 },\n    recruitLevelBonus: { 6: 0.1, 5: 0.25 },\n    levelMax: 25,\n    pity: { soft: 30, step: 5, hard: 50 },\n    starQuality: { 3: \"Hiếm\", 4: \"Sử Thi\", 5: \"Truyền Thuyết\", 6: \"Thần Thoại\" },\n    potentialMax: 6,\n    forgeBase: {\n      \"Thường\": 100,\n      \"Ưu Tú\": 300,\n      \"Hiếm\": 1000,\n      \"Sử Thi\": 3000,\n      \"Truyền Thuyết\": 8000,\n      \"Thần Thoại\": 20000,\n      \"Duy Nhất\": 20000\n    },\n    forgeMult: [1, 2, 4],\n    materials: {\n      \"Mảnh Nguyên Thạch\": { price: 1500, quality: \"Sử Thi\", dc: 8 },\n      \"Nguyên Thạch Chí Thuần\": { price: 6000, quality: \"Truyền Thuyết\", dc: 12 }\n    },\n    contractBase: [50, 100, 250, 500, 2500, 7500, 7500],\n    contractTime: \"3 ngày\",\n    contractTags: [\n      { name: \"Địch Mạnh\", risk: 3, effect: \"Tầng bậc sinh mệnh của phe địch +1\" },\n      { name: \"Tăng Viện\", risk: 2, effect: \"Số lượng phe địch nhân đôi, hoặc xuất hiện thêm một kẻ địch tinh anh\" },\n      { name: \"Không Viện Trợ\", risk: 2, effect: \"Đồng đội, vật triệu hồi và hồi hưởng không được tham chiến\" },\n      { name: \"Phong Ấn\", risk: 2, effect: \"<user> không được sử dụng một kỹ năng có phẩm chất cao nhất\" },\n      { name: \"Trọng Thương\", risk: 2, effect: \"<user> bước vào chiến đấu với một nửa lượng HP\" },\n      { name: \"Xói Mòn\", risk: 2, effect: \"Mỗi hiệp <user> chịu sát thương chuẩn tương đương 5% giới hạn HP\" },\n      { name: \"Đoạn Lương\", risk: 1, effect: \"Không được sử dụng dược phẩm và vật phẩm tiêu hao\" },\n      { name: \"Giới Hạn Thời Gian\", risk: 1, effect: \"Phải hoàn thành trong vòng một ngày, trận chiến phải kết thúc trong mười hiệp\" },\n      { name: \"Tĩnh Lặng\", risk: 1, effect: \"Amiya không cung cấp tình báo và lời khuyên\" },\n      { name: \"Không Đường Lui\", risk: 1, effect: \"Không được rút lui, rút lui hoặc bỏ chạy sẽ bị tính là khế ước thất bại\" }\n    ],\n    dreamCost: 500,\n    sleepPattern: \"ngủ|đi ngủ|vào giấc|thiếp đi|an giấc|nghỉ ngơi|nằm xuống|qua đêm|một giấc|vào mộng|nhập mộng\"\n  };\n\n  var xt = [\n    \"Toàn bộ chỉ số tăng 20%\",\n    \"Thêm một từ tố cùng phẩm chất, có thể vượt giới hạn số từ tố\",\n    \"30% sát thương chuyển thành sát thương chuẩn, nếu không gây sát thương thì đổi thành giảm 30% tiêu hao tài nguyên\"\n  ];\n  var I = [\"1\", \"2\", \"3\"];\n  var qClassMap = {\n    \"Thường\": \"common\",\n    \"Ưu Tú\": \"excellent\",\n    \"Hiếm\": \"rare\",\n    \"Sử Thi\": \"epic\",\n    \"Truyền Thuyết\": \"legend\",\n    \"Thần Thoại\": \"mythic\",\n    \"Duy Nhất\": \"unique\"\n  };\n\n  var x = t => {\n    let e = String(t ?? \"\").replace(/[,，]/g, \"\").match(/-?\\d+/);\n    return e ? Number(e[0]) : 0;\n  };\n  var Qt = t => String(t ?? \"\").split(/\\s*[|｜,;]\\s*/).map(e => e.trim()).filter(Boolean);\n  var Yt = t => t === !0 || /^(true|có|đã ký kết|đã kết ước)$/i.test(String(t ?? \"\").trim());\n  var f = t => t && typeof t == \"object\" && !Array.isArray(t) ? t : {};\n\n  function Jt(t) {\n    let e = String(t ?? \"\"), r = e.match(/[1-7]/);\n    if (r) return Number(r[0]) - 1;\n    let n = e.match(/(?:^|[^a-zA-ZÀ-ỹ])(?:đệ\\s+)?(nhất|nhị|tam|tứ|ngũ|lục|thất)(?![a-zA-ZÀ-ỹ])/i);\n    if (!n) return 0;\n    let a = c.tierNames.findIndex(o => o.toLowerCase() === n[1].toLowerCase());\n    return a >= 0 ? a : 0;\n  }\n\n  function zt(t) {\n    let e = String(t ?? \"\").trim().toLowerCase();\n    return Object.keys(c.forgeBase).find(r => e === r.toLowerCase() || e.startsWith(r.toLowerCase())) ?? \"\";\n  }\n\n  function _rankNum(t) {\n    return ({ \"1\": 1, \"2\": 2, \"3\": 3, \"nhất\": 1, \"nhị\": 2, \"tam\": 3 }[String(t || \"\").toLowerCase()] || 0);\n  }\n\n  function Xt(t, e) {\n    let r = (Array.isArray(t) ? t : []).map(n => String(n).match(new RegExp(`^${e}\\\\s*(Nhất|Nhị|Tam|[123])`, \"i\"))).find(Boolean);\n    return r ? _rankNum(r[1]) : 0;\n  }\n\n  var et = (t, e) => (c.forgeBase[t] ?? 0) * c.forgeMult[e - 1];\n  var Q = t => Math.round(c.contractFee[t] / 2);\n  var tt = (t, e) => (String(t ?? \"\").match(new RegExp(`${e}\\\\s*[:：]\\\\s*([^｜|\\\\n]*)`, \"i\"))?.[1] ?? \"\").trim();\n  var rt = \"Khế Ước Nguy Cơ\";\n  var B = \"amiya_core\";\n  var Zt = new RegExp(c.sleepPattern, \"i\");\n\n  function te(t, e, r) {\n    let n = Number(f(t).floor);\n    if (!Number.isFinite(n)) return \"waiting\";\n    let a = e.find(o => o.role === \"user\" && o.id > n && r(o.text));\n    return a ? e.some(o => o.role === \"assistant\" && o.id > a.id) ? \"done\" : \"now\" : \"waiting\";\n  }\n\n  var W = t => Math.round(t * 100) / 100;\n\n  function ee(t) {\n    let e = Math.min(c.levelMax, Math.max(1, x(t) || 1)) - 1,\n      r = c.recruitRates,\n      n = c.recruitLevelBonus[6] * e,\n      a = c.recruitLevelBonus[5] * e;\n    return { 6: W(r[6] + n), 5: W(r[5] + a), 4: r[4], 3: W(r[3] - n - a) };\n  }\n\n  function Et(t, e) {\n    let { soft: r, step: n, hard: a } = c.pity;\n    return e >= a ? 100 : W(Math.min(100, t[6] + Math.max(0, e - r) * n));\n  }\n\n  var re = /<recruit>\\s*(?=★)([\\s\\S]*?)<\\/recruit>/g;\n  var ne = /(?:^|\\n)[ \\t]*(?:[-*][ \\t]*)?★[ \\t]*([3-6])[ \\t]*[|｜]/g;\n\n  function ae(t) {\n    let e = 0;\n    for (let r of t) {\n      let n = [...String(r ?? \"\").matchAll(re)];\n      if (n.length) {\n        for (let a of n[n.length - 1][1].matchAll(ne)) {\n          e = a[1] === \"6\" ? 0 : e + 1;\n        }\n      }\n    }\n    return e;\n  }\n\n  function nt(t) {\n    return Object.entries(f(t)).find(([e, r]) => e.startsWith(rt) && !/hoàn thành|thất bại|từ bỏ|hủy/i.test(String(f(r).status ?? \"\"))) ?? null;\n  }\n\n  function se(t, e, r) {\n    let n = f(e),\n      a = Qt(tt(n.details, \"Nhãn\")),\n      o = c.contractTags.filter(s => a.includes(s.name)),\n      i = o.reduce((s, u) => s + u.risk, 0);\n    return {\n      name: t,\n      target: tt(n.objective, \"Đối tượng\") || \"Trận chiến tiếp theo\",\n      tags: o,\n      risk: i,\n      reward: x(String(n.reward ?? \"\").match(/(?:Điểm Vận Mệnh|FP)\\s*\\+\\s*(\\d+)/i)?.[1]) || i * c.contractBase[r],\n      deadline: tt(n.objective, \"(?:Thời hạn|Hạn)\")\n    };\n  }\n\n  function w(t, e = [], r = []) {\n    let n = f(t),\n      a = f(n.protagonist),\n      o = Math.min(c.levelMax, Math.max(1, x(a.level) || 1)),\n      i = f(a.inventory),\n      s = f(a.status_effects),\n      u = Jt(a.life_tier),\n      l = [];\n    for (let [g, y] of Object.entries(i)) {\n      let j = g.match(/^Hồi Hưởng Tín Vật\\s*[·.]\\s*(.+)$/i);\n      if (!j) continue;\n      let E = f(y),\n        C = Array.isArray(E.tags) ? E.tags.map(String) : [],\n        H = C.map(L => L.match(/^Tiềm Năng\\s*(\\d)/i)).find(Boolean),\n        gt = C.map(L => L.match(/^★\\s*([3-6])/)).find(Boolean),\n        $t = Object.entries(c.starQuality).find(([, L]) => String(E.quality ?? \"\").trim().toLowerCase().startsWith(L.toLowerCase()));\n      l.push({\n        name: j[1].trim(),\n        star: gt ? Number(gt[1]) : $t ? Number($t[0]) : 3,\n        potential: H ? Number(H[1]) : 1,\n        effects: Object.entries(f(E.effects)).map(([L, Ht]) => [L, String(Ht)]),\n        desc: String(E.description ?? \"\")\n      });\n    }\n    l.sort((g, y) => y.star - g.star || y.potential - g.potential || g.name.localeCompare(y.name, \"vi\"));\n\n    let p = (g, y) => Object.entries(f(g)).map(([j, E]) => {\n      let C = f(E), H = zt(C.quality);\n      return {\n        name: j,\n        quality: H,\n        rawQuality: String(C.quality ?? \"\"),\n        type: String(C.type ?? \"\"),\n        level: Xt(C.tags, y)\n      };\n    });\n\n    let S = Object.entries(f(n.partners_list))\n      .filter(([, g]) => Yt(f(g).destined_contract))\n      .map(([g, y]) => ({\n        name: g,\n        affection: x(f(y).affection ?? f(y).affinity),\n        present: Yt(f(y).is_present ?? f(y).present)\n      }));\n\n    let ft = Object.keys(s).find(g => g.includes(\"Hồi Kết Lò Luyện\") || g.includes(\"Dư Tẫn\")),\n      Vt = ft ? ft.includes(\"Dư Tẫn\") ? \"cooling\" : \"active\" : \"ready\",\n      Gt = Object.fromEntries(Object.keys(c.materials).map(g => [g, x(f(i[g]).quantity)])),\n      G = f(f(n.events)[B]),\n      J = nt(n.task_list),\n      pt = (g, y, j) => {\n        if (!G[g]) return null;\n        let E = te(G[g], e, y);\n        return E === \"done\" ? null : { ...j(f(G[g])), paid: x(f(G[g]).paid), phase: E };\n      };\n\n    return {\n      fp: x(n.fate_points),\n      level: o,\n      rates: ee(o),\n      pity: ae(r),\n      tierIdx: u,\n      tierName: c.tierNames[u],\n      echoes: l,\n      skills: p(a.skills, \"Chuyên Tinh\"),\n      gear: p(a.equipment, \"Khắc Ấn\"),\n      materials: Gt,\n      partners: S,\n      furnace: Vt,\n      contract: J ? se(J[0], J[1], u) : null,\n      dream: pt(\"cradle_dream\", g => Zt.test(g), g => ({ name: String(g.invitation || \"\") || \"một Người Định Mệnh\" })),\n      narrate: pt(\"upper_narrative\", () => !0, g => ({ words: String(g.keyword || \"\") || \"do Amiya quyết định\" }))\n    };\n  }\n\n  var St = /【(?:Tầm Bảo Nguyên Thạch|Công Xưởng Nguyên Thạch·(?:Chuyên Tinh|Khắc Ấn))】[^\\n]*/;\n  var wt = (t, e) => `【Tầm Bảo Nguyên Thạch】 Tầm bảo ${t} lần｜Tiêu hao ${e} FP`;\n  var At = (t, e, r, n) => `【Công Xưởng Nguyên Thạch·${t}】「${e}」 → ${t} ${r}｜Tiêu hao ${n} FP`;\n\n  var oe = t => JSON.parse(JSON.stringify(f(t)));\n  var at = t => String(t ?? \"\").replace(/[｜|\\n]/g, \" \").trim();\n\n  function _(t) {\n    let e = oe(t);\n    e.protagonist = f(e.protagonist);\n    e.protagonist.inventory = f(e.protagonist.inventory);\n    e.protagonist.status_effects = f(e.protagonist.status_effects);\n    e.task_list = f(e.task_list);\n    e.events = f(e.events);\n    e.events[B] = f(e.events[B]);\n    return e;\n  }\n\n  var st = t => t.events[B];\n\n  function ot(t, e) {\n    let r = x(t.fate_points);\n    return r < e ? `Không đủ FP: cần ${e}, hiện có ${r}` : (t.fate_points = r - e, \"\");\n  }\n\n  function Tt(t, e) {\n    let r = _(t), n = Object.entries(e).filter(([s, u]) => c.materials[s] && u > 0);\n    if (!n.length) return { error: \"Hãy chọn số lượng muốn tinh luyện trước\" };\n    let a = n.reduce((s, [u, l]) => s + c.materials[u].price * l, 0),\n      o = ot(r, a);\n    if (o) return { error: o };\n    let i = r.protagonist.inventory;\n    for (let [s, u] of n) {\n      let l = c.materials[s], p = f(i[s]);\n      i[s] = {\n        quality: l.quality,\n        type: \"Nguyên liệu\",\n        tags: [\"Nguyên Thạch\"],\n        effects: {\n          \"Sửa đổi DC\": `+${l.dc}`,\n          \"Thay thế\": \"Có thể thay thế bất kỳ nguyên liệu nào cùng phẩm chất để đưa vào sản xuất chế tạo\"\n        },\n        description: \"Tinh thể do Amiya dùng sức mạnh vận mệnh tinh luyện từ Nguyên Thạch Chí Cao\",\n        ...p,\n        quantity: x(p.quantity) + u\n      };\n    }\n    return { stat: r, done: `Tinh luyện hoàn tất: ${n.map(([s, u]) => `${s}×${u}`).join(\", \")}, tiêu hao ${a} FP` };\n  }\n\n  function Mt(t, e, r) {\n    let n = _(t), a = w(n);\n    if (a.contract) return { error: \"Đã có một khế ước đang tiến hành rồi\" };\n    let o = c.contractTags.filter(p => r.includes(p.name));\n    if (!o.length) return { error: \"Khế ước phải chọn ít nhất một nhãn\" };\n    let i = o.reduce((p, S) => p + S.risk, 0),\n      s = i * c.contractBase[a.tierIdx],\n      u = at(e) || \"Trận chiến tiếp theo\",\n      l = at(f(n.world).time);\n    n.task_list[`${rt}·${u} (Cá nhân)`] = {\n      status: \"Đang tiến hành\",\n      attention_level: \"Cao\",\n      progress: \"Đã ký kết tại Thiết Bị Đầu Cuối Nguyên Thạch, Amiya đang dõi theo bản khế ước này trong ý thức\",\n      details: `Bên ủy thác: Amiya (Khế Ước Nguy Cơ) | Nhãn: ${o.map(p => p.name).join(\", \")} | Cấp độ nguy hiểm: ${i}`,\n      objective: `Đối tượng: ${u} | Thời hạn: ${l ? `Trong vòng ${c.contractTime} kể từ ${l}` : `Trong vòng ${c.contractTime}`} | Tuân thủ nghiêm ngặt nhãn khế ước trong suốt quá trình`,\n      reward: `Điểm Vận Mệnh+${s} | Cách nhận: Khi hoàn thành do Amiya trực tiếp phát`\n    };\n    return { stat: n, done: `Đã ký Khế Ước Nguy Cơ: ${u}, thù lao hoàn thành ${s} FP` };\n  }\n\n  function Ct(t) {\n    let e = _(t), r = nt(e.task_list);\n    return r ? (delete e.task_list[r[0]], { stat: e, done: \"Đã từ bỏ khế ước\" }) : { error: \"Không có khế ước nào đang tiến hành\" };\n  }\n\n  function Lt(t) {\n    let e = _(t), r = w(e).furnace;\n    if (r !== \"ready\") return { error: r === \"active\" ? \"Hồi Kết Lò Luyện đang được phát động rồi\" : \"Dư Tẫn Lò Luyện vẫn chưa tiêu tan\" };\n    e.protagonist.status_effects[\"Hồi Kết Lò Luyện\"] = { ...ie };\n    return { stat: e, done: \"Đã phát động Hồi Kết Lò Luyện, duy trì cho đến khi kết thúc trận chiến này\" };\n  }\n\n  var ie = {\n    type: \"Tăng Ích\",\n    effects: \"100% toàn bộ sát thương gây ra được tính là sát thương chuẩn\",\n    stacks: 1,\n    remaining_time: \"Cho đến khi kết thúc chiến đấu\",\n    source: \"Tinh thần-Amiya·Hồi Kết Lò Luyện; Gỡ bỏ khi trận chiến này kết thúc và nhận Dư Tẫn Lò Luyện\"\n  };\n\n  var It = t => Number.isFinite(t.floor) ? t.floor : Math.max(-1, ...(t.messages ?? []).map(e => e.id));\n\n  function _t(t, e, r = {}) {\n    let n = _(t), a = w(n, r.messages);\n    if (a.dream) return { error: `Đã hẹn cùng「${a.dream.name}」vào giấc mộng rồi` };\n    if (!a.partners.some(i => i.name === e)) return { error: `「${e}」không phải là Người Định Mệnh` };\n    let o = ot(n, c.dreamCost);\n    if (o) return { error: o };\n    st(n).cradle_dream = { invitation: e, paid: c.dreamCost, floor: It(r) };\n    return { stat: n, done: `Lần tới khi đi ngủ,「${e}」sẽ bước vào Giấc Mộng Nôi Ấm` };\n  }\n\n  function Ot(t, e, r = {}) {\n    let n = _(t), a = w(n, r.messages), o = at(e);\n    if (!o) return { error: \"Hãy viết ra mẫu người muốn gặp trước đã\" };\n    if (a.narrate) return { error: \"Cuộc gặp gỡ trước đó vẫn chưa diễn ra\" };\n    let i = Q(a.tierIdx), s = ot(n, i);\n    if (s) return { error: s };\n    st(n).upper_narrative = { keyword: o, paid: i, floor: It(r) };\n    return { stat: n, done: `Đã ghi lại cuộc gặp gỡ: ${o}, tiêu hao ${i} FP` };\n  }\n\n  function Nt(t, e, r = {}) {\n    let n = _(t),\n      a = w(n, r.messages),\n      labelMap = { cradle_dream: \"Giấc Mộng Nôi Ấm\", upper_narrative: \"Tự Sự Tầng Trên\" },\n      o = e === \"cradle_dream\" ? a.dream : e === \"upper_narrative\" ? a.narrate : null,\n      label = labelMap[e] || \"Lịch hẹn\";\n    if (!o) return { error: \"Không có lịch hẹn nào có thể hủy\" };\n    if (o.phase !== \"waiting\") return { error: `${label} đã bắt đầu rồi, không thể hủy` };\n    delete st(n)[e];\n    n.fate_points = x(n.fate_points) + o.paid;\n    return { stat: n, done: `Đã hủy ${label}, hoàn trả ${o.paid} FP` };\n  }\n\n  function le() {\n    try {\n      let t = b.document.getElementById(\"mes_stop\");\n      return !!t && b.getComputedStyle(t).display !== \"none\";\n    } catch {\n      return !1;\n    }\n  }\n\n  async function Ft(t, { core: e = \"Cốt Lõi Amiya\", speaker: r = \"Amiya\", redraw: n = !0 } = {}) {\n    let a = b.Mvu;\n    if (!a?.getMvuData || !a?.replaceMvuData) return { error: \"Không tìm thấy MVU, không thể ghi biến số\" };\n    if (le()) return { error: \"Phản hồi đang được tạo, vui lòng đợi viết xong rồi thao tác\" };\n    let o = { type: \"message\", message_id: \"latest\" }, i;\n    try {\n      i = JSON.parse(JSON.stringify(a.getMvuData(o) ?? {}));\n    } catch (u) {\n      return console.error(`[${e}] Đọc biến số thất bại:`, u), { error: \"Đọc biến số thất bại\" };\n    }\n    if (!i.stat_data || typeof i.stat_data != \"object\" || !(\"protagonist\" in i.stat_data)) {\n      return { error: `Tầng mới nhất chưa có biến số, hãy đợi ${r} phản hồi xong rồi thao tác` };\n    }\n    let s = t(i.stat_data);\n    if (s.error) return s;\n    i.stat_data = s.stat;\n    try {\n      await a.replaceMvuData(i, o);\n    } catch (u) {\n      return console.error(`[${e}] Ghi biến số thất bại:`, u), { error: \"Ghi biến số thất bại\" };\n    }\n    try {\n      await b.SillyTavern?.getContext?.()?.saveChat?.();\n    } catch (u) {\n      console.warn(`[${e}] Lưu trò chuyện thất bại, sẽ lưu cùng lúc khi gửi tin nhắn kế tiếp:`, u);\n    }\n    if (n) {\n      try {\n        let u = b.TavernHelper, l = u?.getLastMessageId?.();\n        typeof l == \"number\" && l >= 0 && await u.refreshOneMessage?.(l);\n      } catch (u) {\n        console.warn(`[${e}] Vẽ lại tầng tin nhắn thất bại:`, u);\n      }\n    }\n    return { done: s.done };\n  }\n\n  var PORTRAIT_CDN_BASE = \"https://cdn.poem-of-destiny.com/assets/1.2.2/auto-regex\";\n  var de = `${PORTRAIT_CDN_BASE}/portraits/amiya/terminal/%E9%98%BF%E7%B1%B3%E5%A8%85.png`;\n  var Pt = [\n    { key: \"recruit\", no: \"01\", name: \"Tầm Bảo\", en: \"HEADHUNT\" },\n    { key: \"forge\", no: \"02\", name: \"Công Xưởng\", en: \"WORKSHOP\" },\n    { key: \"contract\", no: \"03\", name: \"Khế Ước\", en: \"CONTINGENCY\" },\n    { key: \"cradle\", no: \"04\", name: \"Nôi Ấm\", en: \"CRADLE\" }\n  ];\n  var ue = {\n    recruit: \"Trong Nguyên Thạch đang ngủ say rất nhiều người…… Họ đều từng liều mình để sống. Tôi sẽ nhẹ nhàng đánh thức họ dậy.\",\n    forge: \"Nguyên Thạch có thể làm tổn thương người khác, cũng có thể bảo vệ mọi người. Cứ giao cho tôi, tôi sẽ rèn giũa nó thành dáng vẻ mà ngài cần.\",\n    contract: \"Nếu ngài nhất định phải đi…… xin hãy hứa với tôi, dù có chuyện gì cũng phải bình an trở về.\",\n    cradle: \"Mệt rồi thì hãy nghỉ ngơi đi. Trong giấc mơ có tôi ở đây, không ai có thể làm tổn thương ngài đâu.\"\n  };\n  var me = {\n    refine: \"Đã tinh luyện xong rồi, tôi đã đặt vào trong Nôi Nguyên Thạch.\",\n    sign: \"Tôi đã nhận bản khế ước này…… xin hãy hứa với tôi, nhất định phải bình an trở về.\",\n    abandon: \"Thế này là tốt rồi. Ngài bình an trở về quan trọng hơn bất kỳ thù lao nào.\",\n    furnace: \"……Tôi ở đây. Trận chiến này, hãy để tôi cùng gánh vác với ngài.\",\n    dream: \"Vâng, tối nay tôi sẽ dệt cho hai người một giấc mơ. Tôi chỉ là…… có hơi ghen tị một chút thôi.\",\n    narrate: \"Tôi đã ghi lại rồi. Ở khung cảnh tiếp theo, ngài sẽ gặp được người đó.\",\n    cancel: \"Trang này tôi tạm khép lại trước nhé, sức mạnh vận mệnh đã hoàn trả lại cho ngài rồi.\"\n  };\n  var fe = '<svg viewBox=\"0 0 64 64\" aria-hidden=\"true\"><g fill=\"currentColor\"><ellipse cx=\"23\" cy=\"15\" rx=\"4.6\" ry=\"14\" transform=\"rotate(-14 23 15)\"/><ellipse cx=\"41\" cy=\"15\" rx=\"4.6\" ry=\"14\" transform=\"rotate(14 41 15)\"/><circle cx=\"32\" cy=\"36\" r=\"12\"/><path d=\"M10 64c2-11 11-17 22-17s20 6 22 17z\"/></g></svg>';\n  var $ = t => String(t ?? \"\").replace(/[&<>\"']/g, e => ({ \"&\": \"&amp;\", \"<\": \"&lt;\", \">\": \"&gt;\", '\"': \"&quot;\", \"'\": \"&#39;\" })[e]);\n  var h = t => Number(t).toLocaleString(\"en-US\");\n  var kt = t => String(t).replaceAll(\"<user>\", \"ngài\");\n  var Rt = t => \"★\".repeat(t);\n  var Y = t => `${Number(t.toFixed(2))}%`;\n\n  function pe() {\n    try {\n      let t = b.SillyTavern?.getContext?.()?.chat;\n      return Array.isArray(t) ? t.filter(e => e && !e.is_user && typeof e.mes == \"string\").map(e => e.mes) : [];\n    } catch {\n      return [];\n    }\n  }\n\n  document.body.innerHTML = `\n<div class=\"tm\">\n  <div class=\"tm-backdrop\"></div>\n  <section class=\"tm-panel\" role=\"dialog\" aria-modal=\"true\" aria-label=\"Thiết Bị Đầu Cuối Nguyên Thạch\">\n    <header class=\"tm-top\">\n      <div class=\"tm-title\"><i class=\"tm-gem\"></i><div><b>Thiết Bị Đầu Cuối Nguyên Thạch</b><span>ORIGINIUM TERMINAL</span></div></div>\n      <div class=\"tm-stats\"></div>\n      <button class=\"tm-close\" type=\"button\" aria-label=\"Đóng thiết bị đầu cuối\">✕</button>\n    </header>\n    <nav class=\"tm-nav\">${Pt.map(t => `<button type=\"button\" data-tab=\"${t.key}\"><i>${t.no}</i><b>${t.name}</b><span>${t.en}</span></button>`).join(\"\")}</nav>\n    <aside class=\"tm-amiya\" aria-label=\"Amiya\">\n      <span class=\"tm-wordmark\" aria-hidden=\"true\">AMIYA</span>\n      <div class=\"tm-portrait\">${fe}<img src=\"${de}\" alt=\"\" decoding=\"async\"></div>\n      <div class=\"tm-identity\"><span>Người Kể Chuyện Nôi Ấm</span><h1>Amiya</h1><span class=\"tm-sign\">AMIYA / ORIGINIUM</span></div>\n      <p class=\"tm-line\"></p>\n    </aside>\n    <main class=\"tm-body\" tabindex=\"-1\"></main>\n  </section>\n  <div class=\"tm-toast\" role=\"status\"></div>\n</div>`;\n\n  var v = document.querySelector(\".tm\"),\n    T = v.querySelector(\".tm-body\"),\n    dt = v.querySelector(\".tm-stats\"),\n    N = v.querySelector(\".tm-portrait img\"),\n    F = v.querySelector(\".tm-line\"),\n    it = v.querySelector(\".tm-toast\");\n\n  N.addEventListener(\"error\", () => {\n    N.classList.remove(\"on\");\n    N.parentElement.classList.remove(\"has-portrait\");\n    N.removeAttribute(\"src\");\n  });\n  N.addEventListener(\"load\", () => {\n    N.classList.add(\"on\");\n    N.parentElement.classList.add(\"has-portrait\");\n  });\n\n  var A = \"recruit\",\n    m = null,\n    D = !1,\n    lt = null,\n    qt = 0,\n    d = {\n      forgeKind: \"Chuyên Tinh\",\n      tags: new Set(),\n      target: \"\",\n      refine: { \"Mảnh Nguyên Thạch\": 0, \"Nguyên Thạch Chí Thuần\": 0 },\n      words: \"\",\n      reply: null,\n      confirm: !1,\n      busy: !1\n    },\n    ut = () => window.matchMedia?.(\"(prefers-reduced-motion: reduce)\").matches,\n    k = { text: \"\", timer: 0 };\n\n  function ge(t) {\n    if (k.text === t) return;\n    k.text = t;\n    clearInterval(k.timer);\n    if (ut()) {\n      F.textContent = t;\n      return;\n    }\n    let e = 0;\n    F.textContent = \"\";\n    F.classList.add(\"typing\");\n    k.timer = setInterval(() => {\n      e = Math.min(t.length, e + 2);\n      F.textContent = t.slice(0, e);\n      e >= t.length && mt();\n    }, 32);\n  }\n\n  function mt() {\n    clearInterval(k.timer);\n    F.textContent = k.text;\n    F.classList.remove(\"typing\");\n  }\n  F.addEventListener(\"click\", mt);\n\n  var P = { value: null, frame: 0 };\n\n  function $e(t) {\n    let e = dt.querySelector(\".tm-fp b\"), r = P.value;\n    P.value = t;\n    cancelAnimationFrame(P.frame);\n    if (r === null || r === t || ut()) {\n      e.textContent = h(t);\n      return;\n    }\n    let n = e.parentElement;\n    n.classList.remove(\"down\", \"up\");\n    n.offsetWidth;\n    n.classList.add(t < r ? \"down\" : \"up\");\n    let a = performance.now(),\n      o = i => {\n        let s = Math.min(1, (i - a) / 650);\n        e.textContent = h(Math.round(r + (t - r) * (1 - (1 - s) ** 3)));\n        s < 1 && (P.frame = requestAnimationFrame(o));\n      };\n    P.frame = requestAnimationFrame(o);\n  }\n\n  function K(t) {\n    it.textContent = t;\n    it.classList.add(\"on\");\n    clearTimeout(K.timer);\n    K.timer = setTimeout(() => it.classList.remove(\"on\"), 2600);\n  }\n\n  function jt(t) {\n    if (!yt(t, St)) return K(\"Không tìm thấy ô nhập liệu của SillyTavern\");\n    Z(\"Phiếu lệnh đã được điền vào ô nhập liệu, hãy gửi cho Amiya\", \"success\");\n    V();\n  }\n\n  var ct = () => ({ floor: bt(), messages: X() });\n\n  async function O(t, e, r) {\n    if (d.busy) return;\n    d.busy = !0;\n    v.classList.add(\"busy\");\n    let n = \"\";\n    try {\n      let a = await Ft(e);\n      if (a.error) return K(a.error);\n      r?.();\n      d.reply = me[t];\n      n = t;\n      Z(a.done, \"success\");\n    } finally {\n      d.busy = !1;\n      v.classList.remove(\"busy\");\n      R({ fx: n });\n    }\n  }\n\n  var q = (t, e, r, n = \"\") => {\n    let a = r > m.fp;\n    return `<button type=\"button\" class=\"tm-btn\" data-act=\"${t}\" ${n} ${a ? \"disabled\" : \"\"}>\n    <b>${e}</b><small>${a ? `Còn thiếu ${h(r - m.fp)} FP` : `${h(r)} FP`}</small></button>`;\n  };\n  var M = (t, e, r, n = \"\") => `<section class=\"tm-sec\"><h3><b>${t}</b><span>${e}</span>${n ? `<em>${n}</em>` : \"\"}</h3>${r}</section>`;\n\n  function ve() {\n    let t = c.recruitPrice,\n      { soft: e, step: r, hard: n } = c.pity,\n      a = [6, 5, 4, 3].map(l => `<i class=\"s${l}\" style=\"flex:${m.rates[l]}\"></i>`).join(\"\"),\n      o = [6, 5, 4, 3].map(l => `<span class=\"s${l}\">${Rt(l)} ${Y(m.rates[l])}</span>`).join(\"\"),\n      i = Et(m.rates, m.pity + 1),\n      s = `<div class=\"rc-pity${m.pity >= e ? \" hot\" : \"\"}\">\n    <div class=\"rc-pity-top\"><b>Bảo hiểm ★6</b><span>Đã tầm bảo <em>${m.pity}</em> lần kể từ ★6 gần nhất · Tỷ lệ ★6 kế tiếp <em>${Y(i)}</em></span><small>Tối đa ${n - m.pity} lần nữa chắc chắn ra</small></div>\n    <div class=\"rc-pity-bar\" role=\"progressbar\" aria-valuemin=\"0\" aria-valuemax=\"${n}\" aria-valuenow=\"${m.pity}\"><i style=\"width:${m.pity / n * 100}%\"></i><span style=\"left:${e / n * 100}%\" title=\"Tăng tỷ lệ từ lần thứ ${e + 1}\"></span></div>\n  </div>`,\n      u = m.echoes.length\n        ? `<div class=\"rc-grid\">${m.echoes.map(l => `<details class=\"rc-op s${l.star}\"><summary><b class=\"rc-star\">${Rt(l.star)}</b><span class=\"rc-name\">${$(l.name)}</span>\n          <span class=\"rc-pot\" title=\"Tiềm Năng ${l.potential}\">${Array.from({ length: c.potentialMax }, (p, S) => `<i class=\"${S < l.potential ? \"on\" : \"\"}\"></i>`).join(\"\")}</span></summary>\n          <div class=\"rc-fx\">${l.desc ? `<p>${$(l.desc)}</p>` : \"\"}${l.effects.length ? `<ul>${l.effects.map(([p, S]) => `<li><b>${$(p)}</b>${$(S)}</li>`).join(\"\")}</ul>` : '<p class=\"tm-empty\">Hiệu quả tín vật chưa được ghi vào túi đồ.</p>'}</div></details>`).join(\"\")}</div>`\n        : '<p class=\"tm-empty\">Vẫn chưa đánh thức hồi hưởng nào.</p>';\n    return `\n  <div class=\"rc-banner\">\n    <div class=\"rc-copy\"><span>STANDARD HEADHUNTING</span><h2>Nôi Nguyên Thạch</h2><p>Đánh thức những linh hồn Terra đang ngủ say trong Nguyên Thạch Chí Cao, hóa thành hồi hưởng sát cánh cùng ngài</p></div>\n    <div class=\"rc-crystal\" aria-hidden=\"true\"><i></i><i></i><i></i></div>\n  </div>\n  <div class=\"rc-rates\"><div class=\"rc-bar\">${a}</div><div class=\"rc-legend\">${o}<em>Tỷ lệ ở Cấp ${m.level}</em></div></div>\n  ${s}\n  <div class=\"rc-actions\">\n    ${q(\"recruit-1\", \"Tầm bảo ×1\", t)}\n    ${q(\"recruit-10\", \"Tầm bảo ×10\", t * 10, \"data-big\")}\n  </div>\n  <p class=\"tm-hint\">Mỗi lần tầm bảo tốn ${h(t)} FP · Tầm bảo 10 lần chắc chắn có ít nhất một ★5 trở lên · Chắc chắn ra ★6 trong vòng ${n} lần · Nhấn「Nhận」trên thẻ kết quả để đưa vào túi đồ; hồi hưởng trùng lặp tăng Tiềm Năng, khi đạt tối đa Tiềm Năng sẽ đổi thành Mảnh Nguyên Thạch</p>\n  ${M(\"Danh Lục Hồi Hưởng\", \"ARCHIVE\", u, `${m.echoes.length} hồi hưởng · Nhấn để xem tín vật`)}\n  ${M(\"Quy Tắc Triệu Hồi\", \"RULES\", `<ul class=\"tm-list\">\n      <li>Tỷ lệ tăng theo cấp độ của ngài (không phải tầng bậc sinh mệnh): mỗi cấp ★6 +${c.recruitLevelBonus[6]}%, ★5 +${c.recruitLevelBonus[5]}%, trừ từ ★3; ở Cấp ${c.levelMax} đạt ★6 ${Y(c.recruitRates[6] + c.recruitLevelBonus[6] * (c.levelMax - 1))}, ★5 ${Y(c.recruitRates[5] + c.recruitLevelBonus[5] * (c.levelMax - 1))}</li>\n      <li>Bảo hiểm ★6: sau ${e} lần liên tiếp không ra ★6, mỗi lần tỷ lệ ★6 tăng +${r}%, lần thứ ${n} chắc chắn ra; khi ra ★6 sẽ đếm lại. Chỉ tính kết quả tầm bảo hiển thị trong phản hồi, tầng tin nhắn đã xóa không tính, tạo lại lấy theo lần hiển thị hiện tại</li>\n      <li>Tầm bảo 10 lần chắc chắn có ít nhất một ★5 trở lên</li>\n      <li>Mỗi tín vật hồi hưởng có thể triệu hồi một lần mỗi ngày, hồi hưởng hiện thân cho đến khi kết thúc chiến đấu hoặc khoảng một giờ</li>\n      <li>Số ★ chỉ đại diện cho độ hiếm, quyết định phẩm chất tín vật: ${[3, 4, 5, 6].map(l => `★${l} ${c.starQuality[l]}`).join(\" · \")}; năng lực của hồi hưởng tính theo phẩm chất, không liên quan đến tầng bậc sinh mệnh</li>\n      <li>Tiềm năng từ bậc 2 trở đi mỗi cấp giúp toàn bộ kiểm định của hồi hưởng đó +1, tối đa Tiềm Năng 6</li>\n    </ul>`)}`;\n  }\n\n  function be() {\n    let e = `<div class=\"tm-seg\">${[[\"Chuyên Tinh\", \"Chuyên Tinh Kỹ Năng\"], [\"Khắc Ấn\", \"Khắc Ấn Trang Bị\"], [\"Tinh Luyện\", \"Tinh Luyện Nguyên Thạch\"]].map(([s, u]) => `<button type=\"button\" data-act=\"forge-kind\" data-kind=\"${s}\" class=\"${d.forgeKind === s ? \"on\" : \"\"}\">${u}</button>`).join(\"\")}</div>`;\n    if (d.forgeKind === \"Tinh Luyện\") {\n      let s = Object.entries(d.refine).reduce((l, [p, S]) => l + c.materials[p].price * S, 0),\n        u = Object.entries(c.materials).map(([l, p]) => `<div class=\"fg-mat\">\n        <div class=\"fg-ore ${p.quality === \"Truyền Thuyết\" ? \"gold\" : \"\"}\" aria-hidden=\"true\"></div>\n        <div class=\"fg-mat-info\"><b>${l}</b><small>Nguyên liệu phẩm chất ${p.quality} · Sửa đổi DC +${p.dc} · Đang có ${m.materials[l]}</small><small>Có thể thay thế bất kỳ nguyên liệu nào cùng phẩm chất để đưa vào sản xuất chế tạo, sau khi tinh luyện sẽ cất thẳng vào túi đồ</small></div>\n        <div class=\"fg-step\"><button type=\"button\" data-act=\"refine-dec\" data-name=\"${l}\" aria-label=\"Giảm\">−</button><b>${d.refine[l]}</b><button type=\"button\" data-act=\"refine-inc\" data-name=\"${l}\" aria-label=\"Tăng\">+</button></div>\n        <span class=\"fg-price\">${h(p.price)} FP</span></div>`).join(\"\");\n      return `${e}${M(\"Tinh Luyện Nguyên Thạch\", \"REFINE\", `<div class=\"fg-mats\">${u}</div>`)}\n      <div class=\"tm-dock\"><span>Tổng cộng <b>${h(s)}</b> FP</span>${s ? q(\"refine\", \"Tinh luyện\", s) : '<button type=\"button\" class=\"tm-btn\" disabled><b>Tinh luyện</b><small>Chọn số lượng trước</small></button>'}</div>`;\n    }\n    let r = d.forgeKind,\n      n = r === \"Chuyên Tinh\" ? m.skills : m.gear,\n      a = `<div class=\"fg-levels\">${xt.map((s, u) => `<div><b>${r} ${I[u]}</b><span>${s}</span><small>×${c.forgeMult[u]}</small></div>`).join(\"\")}</div>`,\n      o = n.length\n        ? n.map(s => {\n            let u = [1, 2, 3].map(p => `<i class=\"${p <= s.level ? \"on\" : \"\"}\"></i>`).join(\"\"), l;\n            if (!s.quality) l = `<span class=\"fg-na\">Phẩm chất「${$(s.rawQuality || \"Không rõ\")}」không thể ${r}</span>`;\n            else if (s.level >= 3) l = `<span class=\"fg-max\">${r} 3 · Đã đạt tối đa</span>`;\n            else {\n              let p = s.level + 1;\n              l = q(\"forge\", `${r} ${I[p - 1]}`, et(s.quality, p), `data-name=\"${$(s.name)}\" data-level=\"${p}\"`);\n            }\n            return `<div class=\"fg-row\"><div class=\"fg-main\"><b>${$(s.name)}</b><small><span class=\"q q-${qClassMap[s.quality] || \"common\"}\">${$(s.rawQuality || \"Không rõ\")}</span>${$(s.type)}</small></div>\n          <div class=\"fg-pips\" title=\"${r} ${s.level ? I[s.level - 1] : \"Chưa bắt đầu\"}\">${u}</div>${l}</div>`;\n          }).join(\"\")\n        : `<p class=\"tm-empty\">${r === \"Chuyên Tinh\" ? \"Ngài chưa có kỹ năng nào.\" : \"Ngài chưa mang trang bị nào. Khắc Ấn chỉ có hiệu lực với trang bị đang mang.\"}</p>`,\n      i = Object.entries(c.forgeBase).filter(([s]) => s !== \"Duy Nhất\").map(([s, u]) => `${s} ${h(u)}`).join(\" · \");\n    return `${e}${a}${M(r === \"Chuyên Tinh\" ? \"Kỹ Năng\" : \"Trang Bị Đang Mang\", r === \"Chuyên Tinh\" ? \"SKILLS\" : \"GEAR\", `<div class=\"fg-rows\">${o}</div>`, `Chi phí cấp 1: ${i}`)}`;\n  }\n\n  function ye() {\n    let t = m.contract, e = c.contractBase[m.tierIdx];\n    if (t) {\n      return `<div class=\"ct-active\">\n      <div class=\"ct-band\"><i></i><b>Khế Ước Đang Tiến Hành</b><span>CONTINGENCY · ACTIVE</span></div>\n      <div class=\"ct-head\"><div class=\"ct-risk\"><small>Nguy hiểm</small><b>${t.risk}</b></div>\n        <div><h2>${$(t.target)}</h2><p>Thù lao hoàn thành <b>${h(t.reward)} FP</b>${t.deadline ? ` · Thời hạn: ${$(t.deadline)}` : \"\"}</p></div></div>\n      <ul class=\"ct-tags\">${t.tags.map(a => `<li><b>${a.name}</b><span>${$(kt(a.effect))}</span><i>${\"●\".repeat(a.risk)}</i></li>`).join(\"\")}</ul>\n      <p class=\"tm-hint ct-note\">Khế ước được ghi trong danh sách nhiệm vụ. Khi hoàn thành, thất bại hoặc quá thời hạn sẽ kết toán theo quy tắc nhiệm vụ.</p>\n      <div class=\"tm-row-end\"><button type=\"button\" class=\"tm-btn ghost danger\" data-act=\"abandon\"><b>${d.confirm ? \"Xác nhận từ bỏ\" : \"Từ bỏ khế ước\"}</b><small>${d.confirm ? \"Nhấn lần nữa, không phát thù lao\" : \"Không phát thù lao\"}</small></button></div>\n    </div>`;\n    }\n    let r = c.contractTags.filter(a => d.tags.has(a.name)).reduce((a, o) => a + o.risk, 0),\n      n = c.contractTags.map(a => `<button type=\"button\" class=\"ct-tag ${d.tags.has(a.name) ? \"on\" : \"\"}\" data-act=\"tag\" data-name=\"${a.name}\" aria-pressed=\"${d.tags.has(a.name)}\">\n      <span class=\"ct-tag-top\"><b>${a.name}</b><i>${\"●\".repeat(a.risk)}</i></span><small>${$(kt(a.effect))}</small></button>`).join(\"\");\n    return `\n  ${M(\"Đối Tượng Khế Ước\", \"TARGET\", `<input class=\"tm-input\" data-field=\"target\" maxlength=\"40\" placeholder=\"Trận chiến tiếp theo (cũng có thể ghi một nhiệm vụ cụ thể, ví dụ: Thảo phạt ghoul ở Hang Đá Xám)\" value=\"${$(d.target)}\">`)}\n  ${M(\"Nhãn Khế Ước\", \"TAGS\", `<div class=\"ct-grid\">${n}</div>`, `Thù lao = Cấp độ nguy hiểm × ${h(e)} FP · Thời hạn ${c.contractTime}`)}\n  <div class=\"tm-dock ct-dock\">\n    <div class=\"ct-sum\"><small>Nguy hiểm</small><b>${r}</b></div>\n    <span>Thù lao hoàn thành <b>${h(r * e)}</b> FP</span>\n    <button type=\"button\" class=\"tm-btn danger\" data-act=\"sign\" ${r ? \"\" : \"disabled\"}><b>Ký Khế Ước</b><small>${r ? `${d.tags.size} nhãn · Có hiệu lực ngay` : \"Chọn ít nhất một nhãn\"}</small></button>\n  </div>`;\n  }\n\n  function he() {\n    let t = { ready: \"Có thể phát động\", active: \"Đang phát động\", cooling: \"Dư tẫn đang hồi nguội\" }[m.furnace],\n      e = (key, o, i, s, u) => i.phase === \"waiting\"\n        ? `<div class=\"cr-pending\"><div><b>${o}</b><span>${s}</span></div>\n    <button type=\"button\" class=\"tm-btn ghost\" data-act=\"cancel\" data-name=\"${key}\"><b>Hủy bỏ</b><small>Hoàn lại ${h(i.paid)} FP</small></button></div>`\n        : `<div class=\"cr-pending now\"><div><b>${o}</b><span>${u}</span></div></div>`,\n      r = m.dream\n        ? e(\"cradle_dream\", \"Giấc Mộng Nôi Ấm\", m.dream, `Lần tới khi ngài nói đi ngủ, sẽ cùng「${$(m.dream.name)}」bước vào giấc mộng`, `Giấc mơ đêm nay cùng「${$(m.dream.name)}」đang được dệt nên`)\n        : m.partners.length\n          ? `<div class=\"cr-people\">${m.partners.map(o => `<div class=\"cr-person\"><div class=\"cr-avatar\">${$(o.name.slice(0, 1))}</div>\n          <div class=\"cr-info\"><b>${$(o.name)}</b>${o.present ? \"<em>Có mặt</em>\" : \"\"}<div class=\"cr-bar\"><i style=\"width:${Math.max(0, Math.min(100, o.affection))}%\"></i></div><small>Hảo cảm ${o.affection}</small></div>\n          ${q(\"dream\", \"Mời mộng\", c.dreamCost, `data-name=\"${$(o.name)}\"`)}</div>`).join(\"\")}</div>`\n          : '<p class=\"tm-empty\">Vẫn chưa có Người Định Mệnh nào. Sau khi kết lập Khế Ước Định Mệnh, có thể mời đối phương bước vào giấc mộng.</p>',\n      n = Q(m.tierIdx),\n      a = m.narrate\n        ? e(\"upper_narrative\", \"Tự Sự Tầng Trên\", m.narrate, `Khi gửi tin nhắn tiếp theo sẽ gặp gỡ: ${$(m.narrate.words)}`, `Cuộc gặp gỡ đang diễn ra: ${$(m.narrate.words)}`)\n        : `<div class=\"cr-narrate\"><input class=\"tm-input\" data-field=\"words\" maxlength=\"40\" placeholder=\"Ngài muốn gặp người như thế nào? Ví dụ: Tinh linh, cung thủ, ngoài lạnh trong nóng\" value=\"${$(d.words)}\">\n    ${q(\"narrate\", \"Viết Cuộc Gặp Gỡ\", n)}</div>\n    <p class=\"tm-hint\">Khi gửi tin nhắn tiếp theo, sẽ xuất hiện một nhân vật có tiềm năng cao phù hợp điều kiện và để lại ấn tượng tốt với ngài. Chi phí bằng một nửa chi phí kết ước ở tầng bậc hiện tại của ngài.</p>`;\n    return `\n  <div class=\"cr-furnace ${m.furnace}\">\n    <div class=\"cr-flame\" aria-hidden=\"true\"><i></i><i></i></div>\n    <div class=\"cr-furnace-text\"><span>FURNACE FINALE</span><h2>Hồi Kết Lò Luyện</h2><p>Mỗi ngày một lần, kéo dài đến khi kết thúc trận chiến này: toàn bộ sát thương ngài gây ra được tính là sát thương chuẩn. Sau đó để lại「Dư Tẫn Lò Luyện」trong 24 giờ. Trong chiến đấu cũng có thể hô trực tiếp để kích hoạt.</p></div>\n    <div class=\"cr-furnace-act\"><em>${t}</em><button type=\"button\" class=\"tm-btn\" data-act=\"furnace\" ${m.furnace === \"ready\" ? \"\" : \"disabled\"}><b>Phát động</b><small>Không tốn FP</small></button></div>\n  </div>\n  ${M(\"Giấc Mộng Nôi Ấm\", \"DREAM\", r, m.dream ? \"Đã hẹn trước\" : \"Vào mộng ở lượt ngài nói đi ngủ · Khi tỉnh dậy hảo cảm +5~10\")}\n  ${M(\"Tự Sự Tầng Trên\", \"NARRATE\", a, m.narrate ? \"Đã ghi lại\" : \"\")}`;\n  }\n\n  var Bt = { recruit: ve, forge: be, contract: ye, cradle: he };\n  dt.innerHTML = '<span class=\"tm-chip\"></span><span class=\"tm-fp\"><small>FP</small><b></b></span>';\n  var xe = dt.querySelector(\".tm-chip\");\n\n  function R({ enter: t = \"\", fx: e = \"\" } = {}) {\n    if (!D) return;\n    m = w(vt(), X(), pe());\n    xe.textContent = `Tầng ${m.tierName}`;\n    $e(m.fp);\n    v.dataset.tab = A;\n    v.querySelectorAll(\".tm-nav button\").forEach(a => a.classList.toggle(\"on\", a.dataset.tab === A));\n    ge(`「${d.reply ?? ue[A]}」`);\n    let r = T.scrollTop, n = [\"tm-view\", t && `enter ${t}`, e && `fx-${e}`].filter(Boolean).join(\" \");\n    T.innerHTML = `<div class=\"${n}\">${Bt[A]()}</div>`;\n    T.scrollTop = r;\n  }\n\n  function Dt(t, e = !1) {\n    Bt[t] || (t = \"recruit\");\n    let r = Pt.map(o => o.key),\n      n = e ? \"open\" : r.indexOf(t) < r.indexOf(A) ? \"prev\" : \"next\",\n      a = t !== A;\n    a && (T.scrollTop = 0, d.reply = null, d.confirm = !1);\n    A = t;\n    R({ enter: a || e ? n : \"\" });\n  }\n\n  v.querySelector(\".tm-nav\").addEventListener(\"click\", t => {\n    let e = t.target.closest(\"button[data-tab]\");\n    e && Dt(e.dataset.tab);\n  });\n\n  T.addEventListener(\"input\", t => {\n    let e = t.target.dataset?.field;\n    e === \"target\" && (d.target = t.target.value);\n    e === \"words\" && (d.words = t.target.value);\n  });\n\n  T.addEventListener(\"click\", t => {\n    let e = t.target.closest(\"[data-act]\");\n    if (!e || e.disabled) return;\n    let { act: r, name: n } = e.dataset;\n    switch (r) {\n      case \"recruit-1\":\n      case \"recruit-10\": {\n        let a = r === \"recruit-1\" ? 1 : 10;\n        return jt(wt(a, c.recruitPrice * a));\n      }\n      case \"forge-kind\":\n        return d.forgeKind = e.dataset.kind, R();\n      case \"forge\": {\n        let o = (d.forgeKind === \"Chuyên Tinh\" ? m.skills : m.gear).find(s => s.name === n),\n          i = Number(e.dataset.level);\n        return o && jt(At(d.forgeKind, o.name, i, et(o.quality, i)));\n      }\n      case \"refine-inc\":\n      case \"refine-dec\":\n        return d.refine[n] = Math.max(0, Math.min(9, d.refine[n] + (r === \"refine-inc\" ? 1 : -1))), R();\n      case \"refine\":\n        return O(\"refine\", a => Tt(a, d.refine), () => {\n          d.refine = { \"Mảnh Nguyên Thạch\": 0, \"Nguyên Thạch Chí Thuần\": 0 };\n        });\n      case \"tag\":\n        return d.tags.has(n) ? d.tags.delete(n) : d.tags.add(n), R();\n      case \"sign\":\n        return O(\"sign\", a => Mt(a, d.target, [...d.tags]), () => {\n          d.tags.clear();\n          d.target = \"\";\n        });\n      case \"abandon\":\n        return d.confirm ? (d.confirm = !1, O(\"abandon\", Ct)) : (d.confirm = !0, R());\n      case \"furnace\":\n        return O(\"furnace\", Lt);\n      case \"dream\":\n        return O(\"dream\", a => _t(a, n, ct()));\n      case \"narrate\":\n        return d.words.trim()\n          ? O(\"narrate\", a => Ot(a, d.words, ct()), () => { d.words = \"\"; })\n          : (T.querySelector('[data-field=\"words\"]')?.focus(), K(\"Hãy viết ra mẫu người muốn gặp trước đã\"));\n      case \"cancel\":\n        return O(\"cancel\", a => Nt(a, n, ct()));\n    }\n  });\n\n  function Ee(t = A) {\n    clearTimeout(qt);\n    v.classList.remove(\"closing\");\n    D = !0;\n    d.reply = null;\n    d.confirm = !1;\n    P.value = null;\n    k.text = \"\";\n    v.classList.add(\"active\");\n    lt ?? (lt = ht(() => R()));\n    Dt(t, !0);\n    T.focus({ preventScroll: !0 });\n    return !0;\n  }\n\n  function V() {\n    D && (\n      D = !1,\n      lt?.(),\n      lt = null,\n      mt(),\n      v.classList.add(\"closing\"),\n      qt = setTimeout(() => {\n        v.classList.remove(\"active\", \"closing\");\n        Kt.onClose?.();\n      }, ut() ? 0 : 180)\n    );\n  }\n\n  v.querySelector(\".tm-backdrop\").addEventListener(\"click\", V);\n  v.querySelector(\".tm-close\").addEventListener(\"click\", V);\n  window.addEventListener(\"keydown\", t => t.key === \"Escape\" && V());\n\n  var Kt = { open: Ee, close: V, onClose: null, isOpen: () => D };\n  window.amiyaTerminal = Kt;\n})();";
var b = {
  tierNames: ["Nhất", "Nhị", "Tam", "Tứ", "Ngũ", "Lục", "Thất"],
  contractFee: [200, 500, 2500, 5000, 50000, 150000, 150000],
  recruitPrice: 1000,
  recruitRates: { 6: 2, 5: 8, 4: 50, 3: 40 },
  recruitLevelBonus: { 6: 0.1, 5: 0.25 },
  levelMax: 25,
  pity: { soft: 30, step: 5, hard: 50 },
  starQuality: { 3: "Hiếm", 4: "Sử Thi", 5: "Truyền Thuyết", 6: "Thần Thoại" },
  potentialMax: 6,
  forgeBase: {
    "Thường": 100,
    "Ưu Tú": 300,
    "Hiếm": 1000,
    "Sử Thi": 3000,
    "Truyền Thuyết": 8000,
    "Thần Thoại": 20000,
    "Duy Nhất": 20000
  },
  forgeMult: [1, 2, 4],
  materials: {
    "Mảnh Nguyên Thạch": { price: 1500, quality: "Sử Thi", dc: 8 },
    "Nguyên Thạch Chí Thuần": { price: 6000, quality: "Truyền Thuyết", dc: 12 }
  },
  contractBase: [50, 100, 250, 500, 2500, 7500, 7500],
  contractTime: "3 ngày",
  contractTags: [
    { name: "Địch Mạnh", risk: 3, effect: "Tầng bậc sinh mệnh của phe địch +1" },
    { name: "Tăng Viện", risk: 2, effect: "Số lượng phe địch nhân đôi, hoặc xuất hiện thêm một kẻ địch tinh anh" },
    { name: "Không Viện Trợ", risk: 2, effect: "Đồng đội, vật triệu hồi và hồi hưởng không được tham chiến" },
    { name: "Phong Ấn", risk: 2, effect: "<user> không được sử dụng một kỹ năng có phẩm chất cao nhất" },
    { name: "Trọng Thương", risk: 2, effect: "<user> bước vào chiến đấu với một nửa lượng HP" },
    { name: "Xói Mòn", risk: 2, effect: "Mỗi hiệp <user> chịu sát thương chuẩn tương đương 5% giới hạn HP" },
    { name: "Đoạn Lương", risk: 1, effect: "Không được sử dụng dược phẩm và vật phẩm tiêu hao" },
    { name: "Giới Hạn Thời Gian", risk: 1, effect: "Phải hoàn thành trong vòng một ngày, trận chiến phải kết thúc trong mười hiệp" },
    { name: "Tĩnh Lặng", risk: 1, effect: "Amiya không cung cấp tình báo và lời khuyên" },
    { name: "Không Đường Lui", risk: 1, effect: "Không được rút lui, rút lui hoặc bỏ chạy sẽ bị tính là khế ước thất bại" }
  ],
  dreamCost: 500,
  sleepPattern: "ngủ|đi ngủ|vào giấc|thiếp đi|an giấc|nghỉ ngơi|nằm xuống|qua đêm|một giấc|vào mộng|nhập mộng"
};

var E = e => {
  let t = String(e ?? "").replace(/[,，]/g, "").match(/-?\d+/);
  return t ? Number(t[0]) : 0;
};
var l = e => e && typeof e == "object" && !Array.isArray(e) ? e : {};
var w = "amiya_core";
var ft = new RegExp(b.sleepPattern, "i");
var W = e => JSON.parse(JSON.stringify(l(e)));
var J = e => String(e ?? "").replace(/[｜|\n]/g, " ").trim();

function M(e) {
  let t = W(e);
  t.protagonist = l(t.protagonist);
  t.protagonist.inventory = l(t.protagonist.inventory);
  t.protagonist.status_effects = l(t.protagonist.status_effects);
  t.task_list = l(t.task_list);
  t.events = l(t.events);
  t.events[w] = l(t.events[w]);
  return t;
}

var I = e => e.events[w];
var A = "recruit";
var Q = /^Hồi Hưởng Tín Vật\s*[·.]\s*(.+)$/i;
var v = "Mảnh Nguyên Thạch";

function j(e) {
  return String(e ?? "").split(/\s*[;；]\s*/).map(t => t.trim()).filter(Boolean).map((t, a) => {
    let r = t.match(/^([^:：]{1,48})[:：]\s*(.+)$/);
    return r ? [r[1].trim(), r[2].trim()] : [`Hiệu quả ${a + 1}`, t];
  });
}

var T = (e, t) => Object.keys(e).find(a => a.match(Q)?.[1].trim() === t);
var _ = e => {
  let t = (Array.isArray(l(e).tags) ? e.tags : []).map(a => String(a).match(/^Tiềm Năng\s*(\d)/i)).find(Boolean);
  return t ? Number(t[1]) : 1;
};
var R = (e, t) => {
  let a = (Array.isArray(e.tags) ? e.tags : []).filter(r => !/^Tiềm Năng/i.test(String(r)));
  e.tags = [...a, `Tiềm Năng ${t}`];
};
var F = (e, t) => {
  let a = b.materials[v], r = l(e[v]), n = E(r.quantity) + t;
  n <= 0 ? delete e[v] : e[v] = {
    quality: a.quality,
    type: "Nguyên liệu",
    tags: ["Nguyên Thạch"],
    effects: {
      "Sửa đổi DC": `+${a.dc}`,
      "Thay thế": "Có thể thay thế bất kỳ nguyên liệu nào cùng phẩm chất để đưa vào sản xuất chế tạo"
    },
    description: "Tinh thể do Amiya dùng sức mạnh vận mệnh tinh luyện từ Nguyên Thạch Chí Cao",
    ...r,
    quantity: n
  };
};
var q = e => I(e)[A] = l(I(e)[A]);

function C(e, t) {
  let a = l(l(l(e).protagonist).inventory), r = T(a, t.name);
  return r ? _(a[r]) < b.potentialMax ? "potential" : "shard" : t.effects.length ? "new" : "missing";
}

function $(e, t, a) {
  let r = l(l(l(l(e).events)[w])[A])[t];
  return r && r.name === a ? r : null;
}

function L(e, t, a) {
  let r = M(e);
  if ($(r, a, t.name)) return { error: `「${t.name}」đã được nhận rồi` };
  let n = r.protagonist.inventory, o = C(r, t), i, c;
  if (o === "missing") return { error: `Trong túi đồ chưa có tín vật của「${t.name}」, hãy nhận thẻ có ghi hiệu quả tín vật trước` };
  if (o === "new") {
    n[`Hồi Hưởng Tín Vật·${t.name}`] = {
      quality: b.starQuality[t.star] ?? b.starQuality[3],
      type: "Tín vật triệu hồi",
      tags: ["Hồi Hưởng", `★${t.star}`, "Tiềm Năng 1"],
      effects: Object.fromEntries(t.effects),
      description: J(t.desc),
      quantity: 1
    };
    i = { name: t.name, method: "new", potential: 1 };
    c = `Tín vật của「${t.name}」đã được đưa vào Nôi Nguyên Thạch`;
  } else if (o === "potential") {
    let s = n[T(n, t.name)], p = _(s) + 1;
    R(s, p);
    i = { name: t.name, method: "potential", potential: p };
    c = `「${t.name}」đã nâng lên Tiềm Năng ${p}`;
  } else {
    F(n, 1);
    i = { name: t.name, method: "shard" };
    c = `「${t.name}」đã đạt tối đa Tiềm Năng, đổi thành Mảnh Nguyên Thạch×1`;
  }
  q(r)[a] = i;
  return { stat: r, done: c };
}

function P(e, t) {
  let a = M(e), r = 0;
  for (let { pull: n, key: o } of t) {
    let i = L(a, n, o);
    i.error || (a = i.stat, r += 1);
  }
  return r ? { stat: a, done: `Đã nhận ${r} kết quả tầm bảo`, count: r } : { error: "Không còn kết quả nào có thể nhận" };
}

function D(e, t, a) {
  let r = M(e), n = $(r, t, a);
  if (!n) return { error: "Thẻ này vẫn chưa được nhận" };
  let o = r.protagonist.inventory, i = T(o, a), c = i ? _(o[i]) : 0;
  if (n.method === "new") {
    if (!i) return { error: `Trong túi đồ đã không còn tín vật của「${a}」` };
    if (c > 1) return { error: `「${a}」đã được nâng Tiềm Năng sau đó, hãy thu hồi các thẻ sau trước` };
    delete o[i];
  } else if (n.method === "potential") {
    if (!i || c !== Number(n.potential)) return { error: `Tiềm Năng của「${a}」đã thay đổi sau đó, hãy thu hồi thẻ sau trước` };
    R(o[i], c - 1);
  } else {
    if (E(l(o[v]).quantity) < 1) return { error: "Mảnh Nguyên Thạch trong túi đồ đã được sử dụng hết" };
    F(o, -1);
  }
  delete q(r)[t];
  return { stat: r, done: `Đã thu hồi「${a}」` };
}

var g = (() => {
  if (typeof window > "u") return globalThis;
  try {
    return window.parent && window.parent !== window ? window.parent : window;
  } catch {
    return window;
  }
})();

function Z(e) {
  let t = globalThis[e];
  if (typeof t == "function") return t;
  let a = g.TavernHelper?.[e];
  return typeof a == "function" ? a : null;
}

function tt() {
  try {
    return g.SillyTavern?.getContext?.() ?? null;
  } catch {
    return null;
  }
}

function B() {
  let e = Z("getVariables");
  if (e) try {
    let a = e({ type: "message", message_id: "latest" });
    if (a?.stat_data) return a.stat_data;
  } catch {}
  let t = tt()?.chat;
  if (Array.isArray(t)) {
    for (let a = t.length - 1; a >= 0; a--) {
      let r = t[a], n = r?.variables?.[r.swipe_id ?? 0];
      if (n?.stat_data) return n.stat_data;
    }
  }
  return {};
}

function G(e, t = "info") {
  (globalThis.toastr ?? g.toastr)?.[t]?.(e);
}

function et() {
  try {
    let e = g.document.getElementById("mes_stop");
    return !!e && g.getComputedStyle(e).display !== "none";
  } catch {
    return !1;
  }
}

async function H(e, { core: t = "Cốt Lõi Amiya", speaker: a = "Amiya", redraw: r = !0 } = {}) {
  let n = g.Mvu;
  if (!n?.getMvuData || !n?.replaceMvuData) return { error: "Không tìm thấy MVU, không thể ghi biến số" };
  if (et()) return { error: "Phản hồi đang được tạo, vui lòng đợi viết xong rồi thao tác" };
  let o = { type: "message", message_id: "latest" }, i;
  try {
    i = JSON.parse(JSON.stringify(n.getMvuData(o) ?? {}));
  } catch (s) {
    return console.error(`[${t}] Đọc biến số thất bại:`, s), { error: "Đọc biến số thất bại" };
  }
  if (!i.stat_data || typeof i.stat_data != "object" || !("protagonist" in i.stat_data)) {
    return { error: `Tầng mới nhất chưa có biến số, hãy đợi ${a} phản hồi xong rồi thao tác` };
  }
  let c = e(i.stat_data);
  if (c.error) return c;
  i.stat_data = c.stat;
  try {
    await n.replaceMvuData(i, o);
  } catch (s) {
    return console.error(`[${t}] Ghi biến số thất bại:`, s), { error: "Ghi biến số thất bại" };
  }
  try {
    await g.SillyTavern?.getContext?.()?.saveChat?.();
  } catch (s) {
    console.warn(`[${t}] Lưu trò chuyện thất bại, sẽ lưu cùng lúc khi gửi tin nhắn kế tiếp:`, s);
  }
  if (r) {
    try {
      let s = g.TavernHelper, p = s?.getLastMessageId?.();
      typeof p == "number" && p >= 0 && await s.refreshOneMessage?.(p);
    } catch (s) {
      console.warn(`[${t}] Vẽ lại tầng tin nhắn thất bại:`, s);
    }
  }
  return { done: c.done };
}

var k = ".custom-amr-op";
var rt = {
  new: "Nhận",
  potential: "Tăng Tiềm Năng",
  shard: "Đổi Mảnh Nguyên Thạch",
  missing: "Chưa sở hữu"
};
var at = {
  new: "Đưa tín vật hồi hưởng này vào túi đồ",
  potential: "Trong túi đồ đã có hồi hưởng này, nhận để tăng Tiềm Năng +1",
  shard: "Hồi hưởng này đã tối đa Tiềm Năng, nhận để đổi lấy 1 Mảnh Nguyên Thạch",
  missing: "Trong túi đồ chưa có tín vật của hồi hưởng này, hãy nhận thẻ có ghi hiệu quả tín vật trước"
};

function z(e) {
  let t = e.closest(".mes"), a = t?.getAttribute("mesid");
  if (a == null) return null;
  let r = [...t.querySelectorAll(k)].indexOf(e),
    n = i => e.querySelector(i)?.textContent.trim() ?? "",
    o = Number(e.className.match(/custom-s([3-6])/)?.[1] ?? 3);
  return {
    key: `${a}-${r}`,
    pull: { star: o, name: n(".custom-amr-name"), desc: n("small"), effects: j(n(".custom-amr-fx")) }
  };
}

var K = (e, t) => {
  e && e.textContent !== t && (e.textContent = t);
};

function Y(e) {
  let t = e.querySelectorAll(`#chat ${k}`);
  if (!t.length) return;
  let a = B();
  for (let r of t) {
    let n = z(r);
    if (!n) continue;
    let o = !!$(a, n.key, n.pull.name), i = o ? "" : C(a, n.pull);
    r.classList.toggle("custom-amr-got", o);
    r.classList.toggle("custom-amr-na", i === "missing");
    let c = r.querySelector(".custom-amr-take");
    K(c, o ? "Đã nhận · Thu hồi" : rt[i]);
    let s = o ? "Nhấn lần nữa để thu hồi và lấy ra khỏi túi đồ" : at[i];
    c && c.title !== s && (c.title = s);
  }
  for (let r of e.querySelectorAll("#chat .custom-amr")) {
    let n = [...r.querySelectorAll(k)].some(i => !i.classList.contains("custom-amr-got") && !i.classList.contains("custom-amr-na")),
      o = r.querySelector(".custom-amr-all");
    o?.classList.toggle("custom-amr-done", !n);
    K(o, n ? "Nhận tất cả" : "Đã nhận tất cả");
  }
}

function U(e) {
  let t = !1,
    a = async (s, p) => {
      if (!t) {
        t = !0;
        s?.classList.add("custom-amr-busy");
        try {
          let f = await H(p);
          G(f.error ?? f.done, f.error ? "warning" : "success");
        } finally {
          t = !1;
          s?.classList.remove("custom-amr-busy");
          Y(e);
        }
      }
    },
    r = s => {
      let p = s.target?.closest?.(".custom-amr-take"),
        f = s.target?.closest?.(".custom-amr-all");
      if (!p && !f) return;
      s.preventDefault();
      s.stopPropagation();
      let S = (p ?? f).closest(".custom-amr");
      if (p) {
        let x = z(p.closest(k));
        if (!x) return;
        let { key: u, pull: m } = x;
        a(S, d => $(d, u, m.name) ? D(d, u, m.name) : L(d, m, u));
      } else if (!f.classList.contains("custom-amr-done")) {
        let x = [...S.querySelectorAll(k)].map(z).filter(Boolean);
        a(S, u => P(u, x));
      }
    };
  e.addEventListener("click", r, !0);
  let n = 0,
    o = () => {
      n || (n = setTimeout(() => {
        n = 0;
        try {
          Y(e);
        } catch (s) {
          console.warn("[Cốt Lõi Amiya] Đánh dấu kết quả tầm bảo thất bại:", s);
        }
      }, 120));
    },
    i = e.getElementById("chat") ?? e.body,
    c = new MutationObserver(o);
  c.observe(i, { childList: !0, subtree: !0 });
  o();
  return () => {
    c.disconnect();
    clearTimeout(n);
    e.removeEventListener("click", r, !0);
  };
}

var V = "amiya-core-terminal";
var nt = "position:fixed;inset:0;width:100%;height:100vh;height:100dvh;border:0;margin:0;padding:0;z-index:9990;background:transparent;color-scheme:normal;display:none";
var it = [[".custom-amr-open", "recruit"], [".custom-amy-open", null]];

function ot() {
  try {
    return window.parent && window.parent !== window ? window.parent : window;
  } catch {
    return window;
  }
}

function st(e) {
  return `<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&family=Rajdhani:wght@600;700&display=swap">
<style>${N}</style></head><body><script>window.AMIYA_ASSET_BASE=${JSON.stringify(e).replace(/</g, "\\u003c")};<\/script><script>${O}<\/script></body></html>`;
}

var h = null;

function _t({ base: e = "." } = {}) {
  if (h) return h.api;
  let t = ot(), a = t.document;
  try {
    t.AmiyaCore?.stop?.();
  } catch {}
  a.getElementById(V)?.remove();
  let r = null,
    n = null,
    o = null,
    i = () => n || (
      r = a.createElement("iframe"),
      r.id = V,
      r.title = "Thiết Bị Đầu Cuối Nguyên Thạch",
      r.style.cssText = nt,
      n = new Promise((m, d) => {
        r.addEventListener("load", () => {
          let y = r.contentWindow?.amiyaTerminal;
          if (!y) return d(new Error("Thiết Bị Đầu Cuối Nguyên Thạch chưa khởi động"));
          y.onClose = c;
          m(y);
        }, { once: !0 });
      }),
      r.srcdoc = st(e),
      a.body.append(r),
      n
    ),
    c = () => {
      if (r) {
        r.style.display = "none";
        try {
          o?.focus?.({ preventScroll: !0 });
        } catch {}
      }
    },
    s = async m => {
      try {
        let d = await i();
        if (h?.api !== u) return !1;
        o = a.activeElement;
        r.style.display = "block";
        d.open(m ?? void 0);
        r.focus();
        r.contentWindow.focus();
        return !0;
      } catch (d) {
        console.error("[Cốt Lõi Amiya] Mở Thiết Bị Đầu Cuối Nguyên Thạch thất bại:", d);
        t.toastr?.error?.("Không thể mở Thiết Bị Đầu Cuối Nguyên Thạch, hãy làm mới trang và thử lại");
        n = null;
        r?.remove();
        r = null;
        return !1;
      }
    },
    p = () => {
      try {
        r?.contentWindow?.amiyaTerminal?.close();
      } catch {}
      c();
    },
    f = m => {
      for (let [d, y] of it) {
        if (m.target?.closest?.(d)) {
          m.preventDefault();
          s(y);
          return;
        }
      }
    };
  a.addEventListener("click", f);
  let x = [U(a)];
  try {
    let m = globalThis.tavern_events?.CHAT_CHANGED,
      d = m && typeof globalThis.eventOn == "function" ? globalThis.eventOn(m, p) : null;
    d?.stop && x.push(() => d.stop());
  } catch {}
  let u = { open: s, close: p, stop: ct };
  h = { api: u, frame: () => r, stops: x, onChatClick: f, doc: a, win: t };
  t.AmiyaCore = u;
  return u;
}

function ct() {
  if (!h) return;
  let { api: e, frame: t, stops: a, onChatClick: r, doc: n, win: o } = h;
  h = null;
  for (let i of a) i();
  n.removeEventListener("click", r);
  t()?.remove();
  try {
    o.AmiyaCore === e && delete o.AmiyaCore;
  } catch {
    try {
      if (o.AmiyaCore === e) o.AmiyaCore = void 0;
    } catch {}
  }
}

export { _t as start, ct as stop };
