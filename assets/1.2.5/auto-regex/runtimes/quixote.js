var PORTRAIT_CDN_BASE = "https://cdn.poem-of-destiny.com/assets/1.2.2/auto-regex";
var ae = ":root{--ink: #2e2d28;--ink-2: #5d5a50;--ink-3: #746e62;--line: rgba(76, 65, 46, .2);--paper: #eee4cf;--paper-2: #e4d6b7;--rubric: #873d31;--rubric-2: #683127;--gold: #8d764d;--green: #626c51;--serif: 'Lora', Georgia, serif;--latin: \"IM Fell English\", Georgia, \"Times New Roman\", serif;--hand: 'Lora', Georgia, serif;--ink-rule: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 500 8' preserveAspectRatio='none'%3E%3Cpath d='M1 5 Q80 2 156 4 T310 3 T499 4' fill='none' stroke='%238d764d' stroke-width='1.2'/%3E%3Cpath d='M12 7 Q145 5 241 6 T474 5' fill='none' stroke='%238d764d' stroke-width='.4' opacity='.65'/%3E%3C/svg%3E\");--sans: system-ui, -apple-system, 'Segoe UI', sans-serif}*{box-sizing:border-box}html,body{margin:0;height:100%;overflow:hidden;background:transparent}body{color:var(--ink);font:14px/1.8 var(--serif);-webkit-font-smoothing:antialiased;-webkit-tap-highlight-color:transparent}button,input{font:inherit;color:inherit}button{cursor:pointer}button:focus-visible,input:focus-visible,.bk-body:focus-visible{outline:2px solid var(--rubric);outline-offset:4px}button:disabled{cursor:default}.bk{position:fixed;inset:0;display:none}.bk.active{display:block}.bk-backdrop{position:absolute;inset:0;background:#171815e0;animation:bk-fade .24s ease-out both}.bk-book{position:absolute;left:50%;top:50%;width:min(1240px,calc(100vw - 64px));height:min(850px,calc(100vh - 64px));transform:translate(-50%,-50%);animation:bk-open .28s ease-out both}.bk-cover{position:absolute;inset:0;display:grid;grid-template-columns:minmax(0,42fr) minmax(0,58fr);background:radial-gradient(ellipse at 0 90%,#a87b3926,transparent 36%),radial-gradient(ellipse at 95% 6%,#b48a4e1c,transparent 38%),radial-gradient(ellipse at 59% 100%,#b18c4d14,transparent 45%),var(--paper);border:1px solid #a59b85;box-shadow:0 20px 70px #0005,0 4px 0 -1px #d0c7b5,0 5px 0 -1px #8c8371,0 8px 0 -2px #dbd2c0;clip-path:polygon(0 .4%,15% .15%,36% .35%,53% 0,76% .2%,99.7% .05%,100% 23%,99.85% 54%,100% 78%,99.65% 99.6%,75% 99.85%,52% 99.55%,31% 100%,.25% 99.7%,0 74%,.2% 46%)}.bk-left,.bk-right{position:relative;min-height:0;min-width:0}.bk-left{display:flex;flex-direction:column;align-items:center;padding:32px 34px 20px;background:linear-gradient(90deg,transparent 94%,rgba(97,80,51,.055));text-align:center}.bk-right{display:flex;flex-direction:column;border-left:1px solid #897d642d;box-shadow:inset 15px 0 18px -20px #615033}.bk-title{flex:none}.bk-latin{display:block;color:var(--rubric);font:11px/1.4 var(--latin);letter-spacing:3px}.bk-title h1{margin:13px 0 9px;font:500 clamp(27px,2.65vw,39px)/1.4 var(--serif);letter-spacing:4px}.bk-title h1 span{display:block;font-size:1.3em;letter-spacing:.16em;padding-left:.16em}.bk-sub{margin:0;color:var(--ink-2);font-size:12px;letter-spacing:2px}.bk-orn{display:flex;align-items:center;gap:10px;width:100%;margin:15px 0 0;color:var(--ink-3);font:9px/1.3 var(--latin);letter-spacing:1.2px;white-space:nowrap}.bk-orn:before,.bk-orn:after{content:\"\";flex:1;height:1px;background:var(--line)}.bk-portrait{position:relative;flex:1;width:calc(100% + 32px);min-height:120px;margin:10px -16px 2px}.bk-portrait img,.bk-portrait svg{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;object-position:50% 65%}.bk-portrait img{display:none}.bk-portrait svg{padding:22px;color:#766650;opacity:.25}.bk-portrait.has-portrait img{display:block}.bk-portrait.has-portrait svg{display:none}.bk-rank{display:flex;align-items:baseline;justify-content:center;gap:10px;padding-top:8px}.bk-rank small{color:var(--ink-3);font-size:10px;letter-spacing:2px}.bk-rank b{color:var(--rubric);font-weight:500;font-size:15px;letter-spacing:2px}.bk-line{flex:none;max-width:30em;min-height:4.6em;margin:13px 0 16px;color:var(--ink-2);font-size:13px;line-height:1.9;text-align:left}.bk-imprint{display:flex;justify-content:space-between;gap:12px;width:100%;padding-top:10px;border-top:1px solid var(--line);color:var(--ink-3);font:9px/1.5 var(--latin);letter-spacing:1.5px}.bk-imprint span:last-child{font:10px/1.5 var(--serif);letter-spacing:2px}.bk-top{flex:none;display:grid;grid-template-columns:1fr auto;padding:20px 36px 0}.bk-running-title{align-self:center;color:var(--ink-3);font:9px/1.5 var(--latin);letter-spacing:1.6px}.bk-stats{display:flex;flex-wrap:wrap;align-items:baseline;gap:14px}.bk-stats>span{display:inline-flex;align-items:baseline;gap:5px}.bk-stats small,.bk-stats .tier{color:var(--ink-3);font-size:10px}.bk-stats b{font:16px/1.4 var(--latin);font-variant-numeric:tabular-nums;font-weight:400}.bk-stats span:first-child b{color:var(--rubric)}.bk-tabs{grid-column:1 / -1;display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:0;margin-top:19px;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}.bk-tabs button{position:relative;border:0;border-radius:0;background:transparent;padding:10px 3px 9px;color:var(--ink-3);transition:color .18s}.bk-tabs button:after{content:\"\";position:absolute;left:22%;right:22%;bottom:-1px;height:2px;background:transparent}.bk-tabs button.on:after{background:var(--rubric)}.bk-tabs button:hover{color:var(--ink)}.bk-tabs small{display:block;font:9px/1.3 var(--latin);margin-bottom:4px}.bk-tabs b{display:block;font-weight:500;font-size:13px;letter-spacing:2px}.bk-tabs span{display:none}.bk-body{flex:1;min-height:0;padding:24px 36px 30px;overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:#a89b815c transparent}.bk-body::-webkit-scrollbar{width:4px}.bk-body::-webkit-scrollbar-thumb{background:#a89b815c}.bk-folio{flex:none;min-height:26px;color:var(--ink-3);text-align:center;font:12px/1.4 var(--latin)}.bk-close{position:absolute;right:0;top:-27px;display:flex;align-items:center;gap:9px;height:24px;padding:0 1px;border:0;background:transparent;color:#e7ddc8;font:20px/1 var(--sans)}.bk-close span{font:10px/1 var(--serif);letter-spacing:2px}.bk-page-heading{margin:0 0 29px}.bk-page-heading>span{color:var(--rubric);font:11px/1.5 var(--latin);letter-spacing:1.5px}.bk-page-heading h2{margin:8px 0 9px;font:500 34px/1.4 var(--serif);letter-spacing:5px}.bk-page-heading p{margin:0;color:var(--ink-3);font-size:12px;line-height:1.8}.bk-view.enter{animation:bk-rise .22s ease-out both}.bk-sec{margin-top:28px}.bk-sec h3{display:flex;flex-wrap:wrap;align-items:baseline;gap:7px 12px;margin:0 0 14px;padding-bottom:9px;border-bottom:1px solid var(--line)}.bk-sec h3 b{font-size:15px;font-weight:500;letter-spacing:1px}.bk-sec h3 span{color:var(--ink-3);font:italic 11px/1.4 var(--latin)}.bk-sec h3 em{margin-left:auto;color:var(--ink-3);font-size:10px;font-style:normal;font-weight:400}.bk-hint{margin:20px 0 0;color:var(--ink-3);font-size:11px;line-height:1.9}.bk-empty{padding:25px 8px;text-align:center;color:var(--ink-2)}.bk-empty p{margin:0 0 8px;font-size:14px}.bk-empty small,.bk-empty.small{font-size:11px;color:var(--ink-3)}.bk-btn{flex:none;display:inline-flex;flex-direction:column;align-items:center;justify-content:center;min-height:43px;padding:8px 15px;border:1px solid var(--rubric);border-radius:0;background:var(--rubric);color:#f7f1e6;line-height:1.5;transition:background .15s,color .15s}.bk-btn b{font-weight:500;font-size:12px;letter-spacing:1px}.bk-btn small{font-size:10px;opacity:.85;margin-top:2px}.bk-btn:hover:not(:disabled){background:var(--rubric-2)}.bk-btn:disabled{opacity:.45;background:transparent;border-color:var(--line);color:var(--ink-2)}.bk-btn.ghost{color:var(--rubric);background:transparent;border-color:#873d3155}.bk-btn.ghost:hover:not(:disabled){background:#873d310a}.bk.busy .bk-btn{pointer-events:none;opacity:.5}.nw{white-space:nowrap}.bk-q{color:var(--ink-2);border-bottom:1px solid #8d764d66;padding:0 2px 1px;font-size:11px}.bk-q.q4,.bk-q.q5,.bk-q.q6{color:var(--rubric)}.bk-seg{display:flex;gap:20px;margin-top:23px;border-bottom:1px solid var(--line)}.bk-seg button{padding:8px 0;background:transparent;border:0;border-bottom:2px solid transparent;font-size:12px;color:var(--ink-3)}.bk-seg button.on{color:var(--rubric);border-bottom-color:var(--rubric)}.lg-head{display:flex;gap:20px;align-items:center}.lg-crest{flex:none;display:grid;place-items:center;width:54px;height:68px;border-right:1px solid var(--line);color:var(--rubric);font:43px/1 var(--latin)}.lg-name{min-width:0}.lg-name>small{color:var(--ink-3);font-size:10px;letter-spacing:2px}.lg-name h2{margin:3px 0 6px;font-size:23px;font-weight:500;letter-spacing:2px}.lg-name p{margin:0;font-size:11px;color:var(--ink-2)}.lg-name b{font-weight:500;color:var(--rubric)}.lg-progress{margin:19px 0 0}.lg-bar{height:2px;background:#8d764d33}.lg-bar i{display:block;height:100%;background:var(--rubric)}.lg-progress p{margin:7px 0 0;font-size:10px;color:var(--ink-3);text-align:right}.lg-progress b{color:var(--rubric);font-weight:500}.lg-vision{display:flex;gap:22px;align-items:flex-start}.lg-truth{flex:none;min-width:85px;padding:4px 15px 4px 0;border-right:1px solid var(--line)}.lg-truth>b{display:block;font:43px/1.2 var(--latin);color:var(--rubric)}.lg-truth b small{font-size:18px;margin-left:2px}.lg-truth>span{color:var(--ink-3);font-size:9px}.lg-vision-main{min-width:0}.lg-vision-main p{margin:0 0 14px;font-size:12px;color:var(--ink-2)}.lg-ladder{list-style:none;margin:0;padding:0}.lg-step{display:grid;grid-template-columns:29px minmax(0,1fr) auto;gap:12px;padding:18px 0;border-bottom:1px solid var(--line)}.lg-step:last-child{border-bottom:0}.lg-num{color:var(--ink-3);font:24px/1.4 var(--latin)}.lg-step.now .lg-num{color:var(--rubric)}.lg-step h4{margin:0 0 7px;font-weight:500;font-size:13px}.lg-step h4 small{display:inline-block;margin-left:10px;color:var(--ink-3);font:10px/1.5 var(--sans)}.lg-step p{margin:0;font-size:11px;color:var(--ink-2)}.lg-step p b{display:block;font-weight:500;margin-bottom:3px}.lg-tags{display:flex;flex-wrap:wrap;gap:8px 15px;margin-top:9px;color:var(--ink-3);font-size:10px}.lg-mark{font-size:9px;color:var(--ink-3);padding-top:4px}.lg-step.now .lg-mark{color:var(--rubric)}.lg-step.lock{opacity:.65}.ch-item{display:flex;align-items:flex-start;gap:15px;padding:16px 0;border-bottom:1px solid var(--line)}.ch-item:first-child{padding-top:2px}.ch-item:last-child{border-bottom:0}.ch-main{flex:1;min-width:0}.ch-no{color:var(--rubric);font-size:10px;letter-spacing:1px}.ch-item h4{margin:7px 0;font-size:14px;line-height:1.9;font-weight:500}.ch-item p{margin:0;color:var(--ink-3);font-size:11px}.ch-seal{flex:none;display:flex;flex-direction:column;align-items:center;gap:4px;padding-top:4px;color:var(--gold)}.ch-seal b{font-size:12px;font-weight:500;letter-spacing:.6px;white-space:nowrap}.ch-seal small{font:17px/1 var(--latin)}[data-grade=\"Tráng Cử\" i] .ch-seal,[data-grade=\"Truyền Kỳ\" i] .ch-seal{color:var(--rubric)}.bk-rules{list-style:none;padding:0;margin:0}.bk-rules li{padding:8px 0;color:var(--ink-2);font-size:11px}.bk-rules b{display:inline-block;min-width:112px;margin-right:6px;font-weight:500;color:var(--rubric)}.bk-input{width:100%;background:transparent;padding:11px 1px;border:0;border-bottom:1px solid #8d764d8c;border-radius:0;font-size:13px;line-height:1.8}.bk-input::placeholder{color:var(--ink-3);font-size:11px}select.bk-input{color:inherit;font-family:inherit}.bl-form{display:grid;gap:6px;margin-bottom:12px}.ch-item p.ch-sung{margin-top:6px;color:var(--gold)}.bk-dock,.bk-row-end{display:flex;align-items:center;justify-content:space-between;gap:15px;margin-top:24px;padding-top:16px;border-top:1px solid var(--line)}.bk-dock>span{font-size:10px;color:var(--ink-3)}.bk-row-end{justify-content:flex-end}.vw-active,.ld-current,.pm-intro,.lb-current{display:flex;gap:20px;align-items:flex-start;padding-bottom:20px;border-bottom:1px solid var(--line)}.vw-seal{flex:none;font:500 20px/1.2 var(--hand);color:var(--rubric);border-right:1px solid var(--line);padding:0 16px 0 0;white-space:nowrap}.vw-main,.ld-info{flex:1;min-width:0}.vw-main>small,.ld-info>small,.lb-current small{font-size:10px;color:var(--ink-3);letter-spacing:1px}.vw-main h2,.ld-info h2,.lb-current h2{font-size:22px;line-height:1.7;font-weight:500;margin:5px 0 12px}.vw-main p,.ld-info p,.lb-current p{margin:0;font-size:12px;color:var(--ink-2)}.vw-main b{font-weight:500;color:var(--rubric)}.vw-done,.vw-broken{padding:15px 18px;margin-top:18px;border-left:2px solid var(--rubric);background:#873d3106;font-size:12px}.vw-done p,.vw-broken p{margin:0 0 12px}.vw-broken>b{font-weight:500;color:var(--rubric)}.vw-demand{color:var(--ink-2);font-size:13px;line-height:2}.vw-types{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px}.vw-type{padding:10px 5px;border:1px solid var(--line);border-radius:0;background:transparent;color:var(--ink-2)}.vw-type b{font-size:12px;font-weight:500}.vw-type small{display:none}.vw-type-description{margin:10px 0 0;color:var(--ink-3);font-size:11px}.vw-type.on{border-color:var(--rubric);color:var(--rubric);background:#873d3106}.vw-types button:hover,.vw-weight:hover:not(:disabled){border-color:var(--rubric)}.vw-weights{display:grid;gap:10px}.vw-weight{border:1px solid var(--line);border-radius:0;padding:14px 16px;background:transparent;text-align:left}.vw-weight.on{border-left:3px solid var(--rubric);padding-left:14px;background:#873d3105}.vw-weight-top{display:flex;align-items:center;gap:12px;margin-bottom:5px}.vw-weight-top i{font-style:normal;font-size:14px;font-weight:600;color:var(--gold)}.vw-weight-top b{font-weight:500;font-size:13px}.vw-weight-top em{margin-left:auto;color:var(--rubric);font-style:normal;font-size:10px}.vw-weight>small{display:block;font-size:11px;color:var(--ink-2)}.vw-weight .vw-lock{color:var(--rubric);margin-top:6px;font-size:10px}.vw-weight:disabled{opacity:.45}.lb-spine,.lb-cover{flex:none;display:grid;place-items:center;width:39px;color:var(--rubric);border:1px solid var(--line);border-left:3px solid var(--gold)}.lb-spine{align-self:stretch;min-height:85px}.lb-spine:after{content:\"LIBRO\";writing-mode:vertical-rl;font:11px/1 var(--latin);letter-spacing:3px}.lb-cover{height:55px;font-size:22px}.lb-current .lb-scene,.lb-scene,.lb-current .lb-vow,.lb-vow{color:var(--ink-3);font-size:11px;margin-top:5px}.lb-shelf{display:grid}.lb-book,.st-item{display:flex;align-items:flex-start;gap:16px;padding:20px 0;border-bottom:1px solid var(--line)}.lb-book:first-child,.st-item:first-child{padding-top:4px}.lb-book:last-child,.st-item:last-child{border-bottom:0}.lb-book.locked{opacity:.55}.lb-main,.st-main{flex:1;min-width:0}.lb-main>b,.st-main>b{font-size:14px;font-weight:500}.lb-main p,.st-main p{margin:7px 0 0;color:var(--ink-2);font-size:11px;line-height:1.9}.lb-tag{flex:none;align-self:center;color:var(--ink-3);font-size:10px}.lb-tag.on{color:var(--rubric)}.st-icon{flex:none;width:27px;color:var(--gold);font:29px/1.4 var(--latin)}.st-icon.balm:before{content:\"I\"}.st-icon.horse:before{content:\"II\"}.st-main>small{display:block;color:var(--ink-3);font-size:10px;margin-top:5px}.pm-glory{display:flex;flex-direction:column;flex:none;padding-right:20px;border-right:1px solid var(--line);text-align:center}.pm-glory b{font:40px/1.2 var(--latin);color:var(--rubric)}.pm-glory span{color:var(--ink-3);font-size:10px}.pm-intro>p{margin:0;font-size:12px;line-height:2;color:var(--ink-2)}.pm-pending{display:flex;align-items:center;gap:16px;margin-top:20px;padding:15px 0;border-bottom:1px solid var(--line)}.pm-pending>div{flex:1;min-width:0}.pm-pending b{font-size:13px;font-weight:500;color:var(--rubric)}.pm-pending span{display:block;color:var(--ink-3);font-size:10px;margin-top:6px}.pm-row{display:flex;gap:18px;align-items:center;padding:16px 0;border-bottom:1px solid var(--line)}.pm-row:last-child{border:0}.pm-main{flex:1;min-width:0}.pm-main>b{font-size:14px;font-weight:500}.pm-main>small{display:flex;flex-wrap:wrap;gap:7px;align-items:baseline;margin-top:7px}.pm-main i,.pm-main em{color:var(--ink-3);font-size:10px;font-style:normal}.pm-main .pm-mark{color:var(--rubric)}.pm-na{font-size:10px;color:var(--ink-3);text-align:right}.ld-rose{flex:none;color:var(--rubric);font:43px/1.4 var(--latin)}.ld-info .ld-note{font-size:11px;color:var(--ink-3);line-height:1.9;margin-top:12px}.ld-bar{height:2px;background:#8d764d26;max-width:200px;margin:12px 0 7px}.ld-bar i{display:block;height:100%;background:var(--rubric)}.ld-person{display:flex;gap:16px;align-items:center;padding:18px 0;border-bottom:1px solid var(--line)}.ld-person:last-child{border-bottom:0}.ld-avatar{flex:none;display:grid;place-items:center;width:37px;height:46px;border:1px solid var(--line);color:var(--gold);font-size:19px}.ld-person-main{flex:1;min-width:0}.ld-person-main>b{font-size:14px;font-weight:500}.ld-person-main em{color:var(--rubric);font-size:9px;font-style:normal;margin-left:8px}.ld-person-main em.here{color:var(--green)}.ld-person-main>small{color:var(--ink-3);font-size:10px}.ld-person-main .ld-bar{margin-top:9px}.bk-toast{position:absolute;left:50%;bottom:38px;transform:translate(-50%,8px);max-width:calc(100% - 40px);padding:12px 20px;background:var(--ink);color:var(--paper);border:1px solid #c6b89c;opacity:0;pointer-events:none;font-size:12px;transition:opacity .2s,transform .2s}.bk-toast.on{opacity:1;transform:translate(-50%)}.bk.closing .bk-book,.bk.closing .bk-backdrop{opacity:0;transition:opacity .18s}@keyframes bk-fade{0%{opacity:0}to{opacity:1}}@keyframes bk-open{0%{opacity:0;transform:translate(-50%,calc(-50% + 8px))}to{opacity:1;transform:translate(-50%,-50%)}}@keyframes bk-rise{0%{opacity:0;transform:translateY(5px)}to{opacity:1;transform:translateY(0)}}@media(max-width:1050px){.bk-book{width:calc(100vw - 40px);height:calc(100vh - 56px)}.bk-left{padding:25px 23px 18px}.bk-top{padding:18px 25px 0}.bk-running-title{font-size:8px;letter-spacing:.8px}.bk-stats{gap:10px}.bk-stats .tier{display:none}.bk-body{padding:22px 25px 28px}.bk-rank{gap:6px}}@media(max-width:760px){.bk-book{inset:0;width:100%;height:100%;transform:none;animation:bk-fade .22s both}.bk-cover{position:absolute;display:flex;flex-direction:column;border:0;box-shadow:none}.bk-left{display:grid;grid-template-columns:minmax(0,1fr) 112px;grid-template-rows:auto auto auto;align-items:center;flex:none;padding:max(22px,env(safe-area-inset-top)) 24px 16px;border-bottom:1px solid var(--line);background:transparent;text-align:left}.bk-title{grid-column:1;grid-row:1}.bk-latin{font-size:8px;letter-spacing:1.7px}.bk-title h1{margin:7px 0 6px;font-size:20px;line-height:1.6;letter-spacing:2px}.bk-title h1 span{display:inline;font-size:1em;letter-spacing:2px;padding:0}.bk-sub{font-size:10px;letter-spacing:1px}.bk-orn,.bk-imprint{display:none}.bk-portrait{grid-column:2;grid-row:1 / 4;width:120px;height:154px;min-height:0;margin:0 -5px 0 0}.bk-rank{grid-column:1;grid-row:2;justify-content:flex-start;padding-top:8px}.bk-rank small{font-size:8px;letter-spacing:1px}.bk-rank b{font-size:11px;letter-spacing:1px}.bk-line{grid-column:1;grid-row:3;max-width:26em;min-height:0;margin:9px 0 0;padding-right:7px;font-size:10px;line-height:1.9}.bk-right{flex:1;min-height:0;border-left:0;box-shadow:none}.bk-top{display:flex;flex-wrap:wrap;padding:11px 22px 0}.bk-running-title{align-self:center;margin-right:auto;font-size:8px;letter-spacing:1px}.bk-stats{gap:12px}.bk-stats b{font-size:15px}.bk-tabs{flex-basis:100%;margin-top:10px}.bk-tabs button{padding:7px 0 9px;min-height:46px}.bk-tabs b{font-size:12px;letter-spacing:1px}.bk-tabs small{font-size:8px;margin-bottom:3px}.bk-body{padding:22px 24px 25px}.bk-page-heading{margin-bottom:24px}.bk-page-heading h2{font-size:28px;margin:6px 0}.bk-page-heading p{font-size:11px}.bk-close{top:max(7px,env(safe-area-inset-top));right:10px;color:var(--ink-3);z-index:2;width:32px;height:32px;justify-content:center;font-size:22px}.bk-close span{display:none}.bk-folio{min-height:max(22px,env(safe-area-inset-bottom))}.lg-name h2{font-size:21px}.lg-head{gap:16px}.lg-crest{width:43px}.lg-truth{min-width:75px;padding-right:12px}.lg-truth>b{font-size:36px}.lg-vision{gap:16px}.lg-vision-main .bk-btn{width:100%;padding:8px 10px}.lg-step{grid-template-columns:25px minmax(0,1fr);gap:10px}.lg-mark{display:none}.bk-dock{align-items:flex-start}.bk-dock .bk-btn{max-width:58%}.vw-active,.ld-current,.lb-current,.pm-intro{gap:14px}.vw-main h2,.ld-info h2,.lb-current h2{font-size:19px}.vw-type{padding:10px 2px}.vw-type b{font-size:10.5px}.lb-cover{width:29px;height:44px;font-size:18px}.lb-book,.st-item{flex-wrap:wrap;gap:12px}.lb-main,.st-main{min-width:calc(100% - 50px);flex-basis:0}.lb-book .bk-btn,.lb-book .lb-tag,.st-item .bk-btn,.st-item .lb-tag{margin-left:auto}.pm-row,.ld-person,.ld-current{flex-wrap:wrap;gap:12px}.pm-row .bk-btn,.ld-current .bk-btn{margin-left:auto}.pm-na{max-width:40%}.ld-person-main{min-width:95px}.pm-pending{flex-wrap:wrap}}@media(max-height:670px)and (min-width:761px){.bk-title h1{font-size:26px;margin:6px 0}.bk-left{padding-top:20px}.bk-orn{margin-top:10px}.bk-line{margin:8px 0;min-height:3.8em;font-size:11px}}@media(max-width:760px)and (max-height:700px){.bk-left{grid-template-columns:minmax(0,1fr) 86px;padding:14px 22px 12px}.bk-portrait{width:90px;height:120px}.bk-line{font-size:9px}.bk-body{padding-top:17px}}@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation:none!important;transition:none!important}}.bk-left{padding:32px 34px 20px;isolation:isolate}.bk-left:before{content:\"La Mancha\";position:absolute;right:10px;top:34%;z-index:-1;color:#9c774323;font:italic 62px/1 var(--latin);transform:rotate(-15deg);pointer-events:none}.bk-title{align-self:flex-start;text-align:left;width:100%;padding-left:13px}.bk-latin{letter-spacing:2.5px}.bk-title h1{margin:12px 0 7px;font:400 clamp(22px,2vw,28px)/1.3 var(--hand);letter-spacing:1.5px}.bk-title h1 span{display:block;width:max-content;position:relative;margin-left:24px;margin-top:2px;font-size:1.5em;letter-spacing:2.5px;padding:0;transform:rotate(-3.5deg)}.bk-title h1 span:after{content:\"\";position:absolute;left:-12px;right:-27px;bottom:-3px;height:8px;background:var(--ink-rule) 50% / 100% 100% no-repeat;transform:rotate(-2deg)}.bk-sub{text-align:right;padding-right:27px;font:14px/1.5 var(--hand);transform:rotate(2deg)}.bk-orn{margin-top:10px;width:92%;margin-right:auto;font-size:8px;justify-content:flex-start;letter-spacing:1.3px}.bk-orn:before{display:none}.bk-orn:after{background:var(--ink-rule) 50% / 100% 100% no-repeat;height:6px}.bk-portrait{width:calc(100% + 45px);margin:-8px -23px 0;z-index:1}.bk-portrait img{transform:rotate(-3deg) translate(5px)}.bk-margin-note{position:absolute;right:4px;bottom:13%;z-index:2;color:#7b5b3c;font:13px/1.8 var(--hand);text-align:left;transform:rotate(8deg)}.bk-margin-note:before{content:\"\";position:absolute;left:-21px;top:4px;width:16px;height:27px;border-left:1px solid #94744888;border-bottom:1px solid #94744888;border-radius:0 0 0 85%;transform:rotate(-30deg)}.bk-rank{justify-content:flex-start;align-self:flex-start;gap:9px;padding-left:17px;transform:rotate(-1.5deg)}.bk-rank b{font:18px/1.4 var(--hand)}.bk-line{align-self:flex-start;position:relative;min-height:4.3em;max-width:26em;margin:12px 8px 15px;padding:0 0 0 16px;font:16px/1.85 var(--hand);transform:rotate(-1deg)}.bk-line:before{content:\"\";position:absolute;left:2px;top:8px;bottom:11px;width:1px;background:#873d3177;transform:rotate(4deg)}.bk-sketch{position:absolute;left:9px;bottom:90px;width:102px;height:128px;color:#806a46;opacity:.2;transform:rotate(-9deg);pointer-events:none;z-index:-1}.bk-imprint{border:0;position:relative}.bk-imprint:before{content:\"\";position:absolute;left:0;right:8px;top:0;height:5px;background:var(--ink-rule) 50% / 100% 100% no-repeat;opacity:.7}.bk-right{background:radial-gradient(ellipse at 93% 83%,#9e743808,transparent 40%)}.bk-running-title{font-style:italic;font-size:10px;letter-spacing:1px;transform:rotate(-.7deg)}.bk-tabs{border-top:0;border-bottom:0;position:relative;margin-top:15px;padding-bottom:4px;gap:3px}.bk-tabs:after{content:\"\";position:absolute;left:-5px;right:0;bottom:0;height:7px;background:var(--ink-rule) 50% / 100% 100% no-repeat;pointer-events:none}.bk-tabs b{font:12.5px/1.3 var(--hand);letter-spacing:.3px}.bk-tabs button:nth-child(2n){transform:translateY(3px) rotate(1deg)}.bk-tabs button:nth-child(odd){transform:rotate(-1.2deg)}.bk-tabs button:after{left:19%;right:15%;bottom:5px;height:5px;background:transparent}.bk-tabs button.on:after{background:var(--ink-rule) 50% / 100% 100% no-repeat;transform:rotate(-4deg)}.bk-tabs button.on{color:var(--rubric)}.bk-page-heading{position:relative;padding-left:8px;margin-bottom:27px}.bk-page-heading>span{display:block;transform:rotate(-1deg)}.bk-page-heading h2{position:relative;display:inline-block;font:36px/1.25 var(--hand);letter-spacing:1.5px;margin:9px 0 13px -4px;transform:rotate(-2deg)}.bk-page-heading h2:after{content:\"\";position:absolute;left:-8px;right:-28px;bottom:-5px;height:7px;background:var(--ink-rule) 50% / 100% 100% no-repeat;opacity:.75}.bk-page-heading p{font:15px/1.8 var(--hand);color:#766147;margin-left:15px;transform:rotate(-.6deg)}.bk-sec h3{position:relative;border:0;padding-bottom:10px}.bk-sec h3:after{content:\"\";position:absolute;left:-3px;right:7px;bottom:0;height:5px;background:var(--ink-rule) 50% / 100% 100% no-repeat;opacity:.7}.bk-sec h3 b{font:19px/1.5 var(--hand);letter-spacing:1px}.bk-sec:nth-of-type(2n) h3:after{right:23px;transform:rotate(.4deg)}.lg-crest{border-right:0;width:56px;font-style:italic;font-size:54px;transform:rotate(-5deg)}.lg-name h2{font:29px/1.5 var(--hand);letter-spacing:1px}.lg-bar{height:4px;background:#8d764d1f;transform:rotate(-.5deg)}.lg-bar i{clip-path:polygon(0 20%,8% 10%,22% 26%,38% 0,59% 15%,82% 0,100% 22%,98% 82%,75% 95%,53% 75%,34% 100%,12% 86%,0 100%)}.lg-truth{border-right:0;position:relative}.lg-truth:after{content:\"\";position:absolute;right:0;top:5px;bottom:3px;width:1px;background:#8d764d55;transform:rotate(3deg)}.lg-truth>b{font-style:italic}.ch-item{border-bottom:0;position:relative;padding-bottom:18px}.ch-item:after{content:\"\";position:absolute;left:8px;right:13px;bottom:0;height:4px;background:var(--ink-rule) 50% / 100% 100% no-repeat;opacity:.4}.ch-item:nth-child(2n){margin-left:12px;margin-right:3px}.ch-item h4{font:18px/1.75 var(--hand)}.ch-no{display:inline-block;transform:rotate(-2deg);font-family:var(--hand);font-size:13px}.ch-seal{align-items:flex-end;transform:rotate(2deg);padding-top:10px}.ch-seal b{font:13px/1.2 var(--hand);letter-spacing:.6px;white-space:nowrap}.bk-btn{background:#873d31ed;border-color:#753a2b;border-radius:2px 1px 3px}.bk-btn.ghost{background:transparent}.bk-btn b{font:15px/1.5 var(--hand);letter-spacing:1px}.bk-btn:not(:disabled):hover{background:#71342a}.bk-btn.ghost:not(:disabled):hover{background:#873d310e}.bk-folio{font-style:italic;transform:rotate(-1deg)}.vw-main h2,.ld-info h2,.lb-current h2{font-family:var(--hand);font-size:26px}.vw-weight{border-style:solid;border-color:#8d764d44;border-radius:1px 4px 2px 1px}.vw-weight:nth-child(2){margin-left:6px}.vw-weight:nth-child(3){margin-right:5px}.lb-book:nth-child(2n) .lb-cover{transform:rotate(3deg)}.lb-cover,.ld-avatar{font-family:var(--hand);transform:rotate(-2deg)}@media(max-width:760px){.bk-cover{clip-path:none;background:radial-gradient(ellipse at 0 12%,#b08b4c1d,transparent 45%),var(--paper)}.bk-left{padding-top:23px}.bk-left:before{top:47%;left:40px;right:auto;font-size:36px;opacity:.8}.bk-title{padding-left:0}.bk-title h1{font-family:var(--hand);font-size:21px;letter-spacing:.5px}.bk-title h1 span{display:inline;margin:0;padding:0;font-size:1em;letter-spacing:.5px;transform:none}.bk-title h1 span:after{display:none}.bk-sub{text-align:left;font:12px/1.5 var(--hand);padding:0;transform:rotate(-1deg)}.bk-portrait{width:130px;height:155px;margin-left:-7px}.bk-portrait img{transform:rotate(-2deg)}.bk-margin-note,.bk-sketch{display:none}.bk-rank{padding:6px 0 0;transform:none}.bk-rank b{font-size:14px}.bk-line{margin:10px 0 0;padding:0 8px 0 0;min-height:0;font:12px/1.65 var(--hand)}.bk-line:before{display:none}.bk-tabs{margin-top:8px}.bk-tabs b{font-size:10.5px;letter-spacing:0;white-space:normal;line-height:1.25}.bk-page-heading{padding-left:3px}.bk-page-heading h2{font-size:26px;letter-spacing:.8px;margin-top:7px}.bk-page-heading p{font-size:13px;margin-left:4px}.bk-sec h3 b{font-size:18px}.lg-name h2{font:25px/1.5 var(--hand)}.lg-crest{font-size:45px}.ch-item:nth-child(2n){margin-left:5px}.ch-item h4{font-size:17px}.bk-btn b{font-size:15px}.vw-main h2,.ld-info h2,.lb-current h2{font-size:23px}}@media(max-width:760px)and (max-height:700px){.bk-portrait{width:97px;height:126px}.bk-title h1{font-size:20px}.bk-line{font-size:11px}}";
var oe = "(() => {\n  var PORTRAIT_CDN_BASE = \"https://cdn.poem-of-destiny.com/assets/1.2.2/auto-regex\";\n  var I = (() => {\n    if (typeof window > \"u\") return globalThis;\n    try {\n      return window.parent && window.parent !== window ? window.parent : window;\n    } catch {\n      return window;\n    }\n  })();\n\n  function ee(e) {\n    let t = globalThis[e];\n    if (typeof t == \"function\") return t;\n    let s = I.TavernHelper?.[e];\n    return typeof s == \"function\" ? s : null;\n  }\n\n  function pe() {\n    try {\n      return I.SillyTavern?.getContext?.() ?? null;\n    } catch {\n      return null;\n    }\n  }\n\n  function fe(e = 1 / 0) {\n    let s = pe()?.chat;\n    if (Array.isArray(s)) {\n      let r = [];\n      for (let o = Math.max(0, s.length - e); o < s.length; o++) {\n        let l = s[o];\n        if (!l || l.is_system || typeof l.mes != \"string\") continue;\n        r.push({\n          id: o,\n          role: l.is_user ? \"user\" : \"assistant\",\n          text: l.mes,\n          stat: l.variables?.[l.swipe_id ?? 0]?.stat_data\n        });\n      }\n      return r;\n    }\n    let a = ee(\"getChatMessages\"), n = ee(\"getLastMessageId\");\n    if (!a || !n) return [];\n    try {\n      let r = n();\n      return a(`${Math.max(0, r - e + 1)}-${r}`)\n        .filter(o => o.role !== \"system\")\n        .map(o => ({\n          id: o.message_id,\n          role: o.role,\n          text: o.message ?? \"\",\n          stat: o.data?.stat_data\n        }));\n    } catch {\n      return [];\n    }\n  }\n\n  function xe() {\n    let e = ee(\"getVariables\");\n    if (e) try {\n      let s = e({ type: \"message\", message_id: \"latest\" });\n      if (s?.stat_data) return s.stat_data;\n    } catch {}\n    let t = pe()?.chat;\n    if (Array.isArray(t)) {\n      for (let s = t.length - 1; s >= 0; s--) {\n        let a = t[s], n = a?.variables?.[a.swipe_id ?? 0];\n        if (n?.stat_data) return n.stat_data;\n      }\n    }\n    return {};\n  }\n\n  function Se() {\n    let e = pe()?.chat;\n    return Array.isArray(e) ? e.length - 1 : -1;\n  }\n\n  function dt() {\n    try {\n      return I.document.querySelector(\"#send_textarea\");\n    } catch {\n      return null;\n    }\n  }\n\n  function te(e, t) {\n    let s = dt();\n    if (!s) return !1;\n    let a = s.value.trim(), n;\n    t && t.test(a) ? n = a.replace(t, e) : n = a ? `${e}\\n${a}` : e;\n    s.value = n;\n    s.dispatchEvent(new Event(\"input\", { bubbles: !0 }));\n    return !0;\n  }\n\n  function se(e, t = \"info\") {\n    (globalThis.toastr ?? I.toastr)?.[t]?.(e);\n  }\n\n  function Ee(e) {\n    let t = ee(\"eventOn\"),\n      s = globalThis.tavern_events ?? I.TavernHelper?.tavern_events ?? {},\n      a = 0,\n      n = () => { clearTimeout(a); a = setTimeout(e, 250); },\n      r = [];\n    if (t) {\n      for (let o of [\n        s.MESSAGE_RECEIVED ?? \"message_received\",\n        s.MESSAGE_UPDATED ?? \"message_updated\",\n        s.MESSAGE_SWIPED ?? \"message_swiped\",\n        s.MESSAGE_DELETED ?? \"message_deleted\",\n        s.MESSAGE_EDITED ?? \"message_edited\",\n        \"mag_variable_update_ended\"\n      ]) {\n        try {\n          let l = t(o, n);\n          l?.stop && r.push(() => l.stop());\n        } catch {}\n      }\n    }\n    return () => {\n      clearTimeout(a);\n      for (let o of r) o();\n    };\n  }\n\n  var i = {\"tierNames\":[\"Nhất\",\"Nhị\",\"Tam\",\"Tứ\",\"Ngũ\",\"Lục\",\"Thất\"],\"contractFee\":[200,500,2500,5000,50000,150000,150000],\"qualities\":[\"Thường\",\"Ưu Tú\",\"Hiếm\",\"Sử Thi\",\"Truyền Thuyết\",\"Thần Thoại\"],\"deeds\":{\"Nghĩa Cử\":1,\"Tráng Cử\":4,\"Truyền Kỳ\":12},\"deedGap\":8,\"ranks\":[{\"name\":\"Cận Vệ\",\"need\":0,\"truth\":40,\"beyond\":1,\"valor\":3,\"zeal\":10,\"fame\":\"Chưa có ai từng nghe nói về <user>, người ngoài chỉ xem <user> là một mạo hiểm giả bình thường\",\"perk\":null},{\"name\":\"Kỵ Sĩ Du Hiệp\",\"need\":10,\"truth\":50,\"beyond\":1,\"valor\":4,\"zeal\":15,\"fame\":\"Các thôn trấn nơi <user> từng hành hiệp và vùng lân cận có vài lời đồn rải rác, phần lớn không nói rõ được tên của <user>\",\"perk\":{\"name\":\"Rocinante\",\"effect\":\"Có thể dắt ngựa gầy Rocinante từ Hành Trang trong Sách Truyền Kỳ làm tọa kỵ\"}},{\"name\":\"Kỵ Sĩ U Sầu\",\"need\":30,\"truth\":60,\"beyond\":2,\"valor\":5,\"zeal\":20,\"fame\":\"Danh hiệu 「Kỵ Sĩ U Sầu」 lan truyền tại những nơi <user> từng đi qua, còn được thi nhân lang thang phổ vào ca dao: có người mộ danh tìm tới cầu cứu, mang theo ủy thác và rắc rối; cũng có kẻ đem <user> ra làm trò cười\",\"perk\":{\"name\":\"U Sầu\",\"effect\":\"Mỗi trận chiến một lần, khi HP của <user> lần đầu giảm xuống dưới 30% giới hạn tối đa, nhận tăng ích 「U Sầu」: tất cả kiểm định +3 (giá trị cộng thêm độc lập), duy trì 3 hiệp\"}},{\"name\":\"Kỵ Sĩ Sư Tử\",\"need\":70,\"truth\":70,\"beyond\":2,\"valor\":6,\"zeal\":25,\"fame\":\"Trong phạm vi cả một quốc gia đều có người từng nghe đến sự tích của <user>. Quý tộc sẽ mời <user> dự tiệc, có người thật lòng kính trọng, có kẻ chỉ muốn lấy vị kỵ sĩ điên này làm trò tiêu khiển; kẻ ác và các thế lực từng kết thù với <user> sẽ đề phòng, dò la tung tích của <user>\",\"perk\":{\"name\":\"Khiến Cả Sư Tử Cũng Phải Nhường Bước\",\"effect\":\"Kẻ địch có tầng bậc sinh mệnh thấp hơn <user> sẽ tăng ngưỡng chiến ý thêm 10 điểm phần trăm, dễ dao động hoặc sụp đổ sớm hơn\"}},{\"name\":\"Truyền Kỳ La Mancha\",\"need\":150,\"truth\":80,\"beyond\":3,\"valor\":7,\"zeal\":30,\"fame\":\"Truyền kỳ của <user> được viết thành sách, truyền xướng khắp nơi, người phương xa cũng từng đọc qua các chương trong đó. Danh tiếng chiêu mời kẻ bắt chước: thỉnh thoảng sẽ có kỵ sĩ giả mạo đội danh <user> đi lừa gạt phô trương, làm hoen ố thanh danh của <user>, chờ <user> đi vạch trần\",\"perk\":{\"name\":\"Vận Mệnh Làm Thật\",\"effect\":\"Lần xung phong đầu tiên mỗi ngày thế giới chắc chắn thành sự thật; trong cuộc mạo hiểm cuồng tưởng hóa thật, mỗi trận chiến một lần, một đòn tấn công kiểm định của <user> nhắm vào Kẻ Địch Cuồng Tưởng không chịu bất lợi do thua kém tầng bậc sinh mệnh, đổi sang tung 1d20. Sau khi <user> giải cứu hoặc thủ hộ một khu dân cư, thế lực địa phương có thể báo đáp <user> bằng danh hiệu như lãnh chúa, tổng đốc hoặc kỵ sĩ danh dự; việc có phong tặng hay không, là thật hay giả do lập trường và lợi ích địa phương quyết định, Don Quixote luôn tin là thật\"}}],\"faith\":10,\"promoteCost\":{\"Ưu Tú\":2,\"Hiếm\":4,\"Sử Thi\":8,\"Truyền Thuyết\":14,\"Thần Thoại\":24},\"promoteFp\":{\"Ưu Tú\":300,\"Hiếm\":1000,\"Sử Thi\":3000,\"Truyền Thuyết\":8000,\"Thần Thoại\":20000},\"delusionGap\":5,\"questMin\":3,\"questSpan\":12,\"shame\":{\"name\":\"Thảm Hại\",\"type\":\"Giảm Ích\",\"effects\":\"Kiểm định liên quan đến Tiên Công và Né Tránh -2\",\"remaining_time\":\"4 giờ\",\"source\":\"Don Quixote·Cuồng Tưởng Hụt Bước; Tự tan biến sau khi hết thời gian\"},\"vowTypes\":{\"Thảo Phạt\":\"Đánh bại ma vật, ác đồ hoặc kẻ địch chỉ định\",\"Hộ Tống\":\"Đưa người hoặc vật chỉ định đến nơi an toàn\",\"Giải Cứu\":\"Cứu người bị giam cầm, bắt cóc hoặc đang lâm vào nguy khốn\",\"Thủ Hộ\":\"Bảo vệ người, địa điểm hoặc vật phẩm chỉ định trong thời hạn\",\"Thám Hiểm\":\"Làm rõ hoặc đặt chân đến di tích, bí cảnh hoặc chân tướng chỉ định\"},\"vows\":{\"Khinh Thệ\":{\"grade\":\"Nghĩa Cử\",\"days\":\"1 ngày\",\"rank\":0,\"demand\":\"Thử thách tương đương với tầng bậc sinh mệnh của <user>\"},\"Trọng Thệ\":{\"grade\":\"Tráng Cử\",\"days\":\"3 ngày\",\"rank\":0,\"demand\":\"Đối thủ cao hơn <user> một tầng bậc sinh mệnh, hoặc cùng tầng bậc nhưng chiếm ưu thế rõ rệt về số lượng, địa lợi (tính cả đồng hành của <user>); phải trải qua ít nhất hai giai đoạn thử thách\"},\"Huyết Thệ\":{\"grade\":\"Truyền Kỳ\",\"days\":\"7 ngày\",\"rank\":1,\"demand\":\"Đối thủ là tinh anh hoặc thủ lĩnh cao hơn <user> từ một tầng bậc sinh mệnh trở lên, hoặc liên quan đến sự tồn vong của cả một vùng; không được rút lui, rút lui tức là bội thệ\"}},\"broken\":{\"name\":\"Bội Thệ\",\"type\":\"Giảm Ích\",\"effects\":\"Tất cả kiểm định -2, không thể lập Thệ Ước Kỵ Sĩ mới\",\"remaining_time\":\"3 ngày\",\"source\":\"Don Quixote·Thệ Ước Kỵ Sĩ; Tự tan biến sau khi hết thời gian\"},\"books\":[{\"name\":\"Amadis Xứ Gaule\",\"price\":0,\"rank\":0,\"bonus\":\"Trong chiến đấu một chọi một, kiểm định liên quan đến chính xác và né tránh +2\",\"scene\":\"Trong các cuộc đối đầu công khai có người đứng xem như quyết đấu, tỷ võ, người xem sẽ nhớ danh hiệu và lối đánh của <user>, sự tích của <user> theo họ mà lan truyền xa hơn\",\"vow\":\"Không được từ chối lời mời quyết đấu công khai; trong quyết đấu không dùng đạo cụ hỗ trợ, cũng không nhận sự trợ giúp từ người ngoài\"},{\"name\":\"Bạch Kỵ Sĩ Tirant\",\"price\":3000,\"rank\":0,\"bonus\":\"Kiểm định Tiên Công +3, Kháng Trạng Thái +2\",\"scene\":\"Nhận biết được huy hiệu, cờ xí và gia huy, biết đối phương thuộc gia tộc hoặc thế lực nào và lập trường tại địa phương; trong các dịp cung đình, yến tiệc và đàm phán, kiểm định Tinh Thần +2\",\"vow\":\"Khi lần đầu gặp quý nhân phải xưng rõ danh hiệu kỵ sĩ và công tích của bản thân; không được giấu giếm thân phận, cải trang hay lén lút\"},{\"name\":\"Palmerin Xứ Anh\",\"price\":3000,\"rank\":0,\"bonus\":\"Sát thương phải chịu khi thủ hộ người khác -20%, mỗi trận chiến có thể đỡ thay đồng hành một đòn tấn công\",\"scene\":\"Khi người được <user> hộ tống hoặc thủ hộ ở bên cạnh, trước khi phục kích hay đánh lén ập đến, <user> sẽ có dự cảm bất an (chỉ biết có nguy hiểm, không rõ từ đâu tới)\",\"vow\":\"Thấy kẻ yếu bị ức hiếp bắt buộc phải ra tay, bất kể đối phương là ai, có bao nhiêu người; trước khi người được thủ hộ thoát hiểm không được rời đi\"},{\"name\":\"Bài Ca Của Roland\",\"price\":8000,\"rank\":1,\"bonus\":\"Khi số lượng bên địch đông hơn bên ta, sát thương gây ra +20%\",\"scene\":\"Có thể nhìn từ dấu vết để lại trên chiến trường (thi hài, binh khí, trận hình, vết máu) để biết nơi đây từng diễn ra trận chiến thế nào, bên nào chiếm thượng phong, người sống sót đã đi về đâu\",\"vow\":\"Trong chiến đấu không được rút lui hay bỏ chạy; khi địch đông ta ít cũng không được cầu viện bên ngoài\"},{\"name\":\"Truyền Kỳ Chén Thánh\",\"price\":15000,\"rank\":2,\"bonus\":\"Sát thương gây ra lên vong linh, ác ma và quyến thuộc tà thần +25%\",\"scene\":\"Khi đến gần vật phẩm hoặc địa điểm bị nguyền rủa hay được chúc phúc sẽ có dự cảm, phân biệt được là thánh hay tà, nhưng không nói rõ được hiệu quả cụ thể\",\"vow\":\"Không được nói dối; không nhận hối lộ, tang vật và tài sản bất nghĩa\"},{\"name\":\"Kỵ Sĩ Esplandian\",\"price\":30000,\"rank\":3,\"bonus\":\"Khi cưỡi ngựa, kiểm định Tiên Công và Chạy Trốn +5, đòn tấn công đầu tiên khi xung phong chắc chắn trúng đích\",\"scene\":\"Khi cưỡi ngựa đi đường, thời gian di chuyển tính theo phương tiện giao thông và tốc độ tham chiếu -25%\",\"vow\":\"Trước khi bắt đầu chiến đấu phải lớn tiếng tuyên chiến, không được đánh lén; không được tấn công kẻ địch đã bỏ chạy hoặc xin tha\"}],\"lapse\":{\"name\":\"Thất Đạo\",\"type\":\"Giảm Ích\",\"effects\":\"Tất cả kiểm định -5, mất hiệu lực cộng thêm và hiệu quả tình huống của Đạo Kỵ Sĩ\",\"remaining_time\":\"24 giờ\",\"source\":\"Don Quixote·Vi Phạm Giới Luật; Tự tan biến sau khi hết thời gian\"},\"balmCost\":[100,200,500,1000,5000,15000,15000],\"urgeCost\":[200,400,1000,2000,10000,30000,30000],\"balladCost\":[100,300,800,2000,8000,20000,20000]};\n  var be = Object.keys(i.deeds), R = \"Hương Cao Fierabras\", H = \"Rocinante\";\n\n  var x = e => {\n    let t = String(e ?? \"\").replace(/[,，]/g, \"\").match(/-?\\d+/);\n    return t ? Number(t[0]) : 0;\n  };\n  var c = e => e && typeof e == \"object\" && !Array.isArray(e) ? e : {};\n  var pt = e => e === !0 || /^(true|có|đã kết lập|đã lập)$/i.test(String(e ?? \"\").trim());\n  var B = \"quixote_core\", Ie = \"Thệ Ước Kỵ Sĩ\", ne = \"Đạo Kỵ Sĩ\";\n  var normGrade = g => be.find(k => k.toLowerCase() === String(g ?? \"\").trim().toLowerCase()) ?? be[0];\n\n  function ae(e) {\n    let t = String(e ?? \"\"), s = t.match(/[1-7]/);\n    if (s) return Number(s[0]) - 1;\n    let a = t.match(/Nhất|Nhị|Tam|Tứ|Ngũ|Lục|Thất/i);\n    if (a) {\n      let idx = i.tierNames.findIndex(r => r.toLowerCase() === a[0].toLowerCase());\n      if (idx >= 0) return idx;\n    }\n    return 0;\n  }\n\n  function ft(e) {\n    let t = String(e ?? \"\").trim().toLowerCase();\n    return t ? i.qualities.findIndex(s => t.startsWith(s.toLowerCase())) : -1;\n  }\n\n  function bt(e) {\n    let t = 0;\n    i.ranks.forEach((s, a) => { e >= s.need && (t = a); });\n    return t;\n  }\n\n  var Oe = e => Math.min(e, i.qualities.length - 1);\n  var mt = (e, t) => Math.min(i.qualities.length - 1, Oe(e) + i.ranks[t].beyond);\n  var G = e => (String(c(c(e).world).time ?? \"\").match(/^(.*?Ngày\\s*\\d+)/i)?.[1] ?? \"\").trim();\n  var q = e => c(c(c(e).events)[B]);\n\n  function re(e) {\n    return Object.entries(c(q(e).legend)).map(([t, s]) => {\n      let a = c(s), [n, r] = t.split(\"-\").map(x);\n      return {\n        key: t,\n        floor: n,\n        index: r,\n        grade: normGrade(a.grade),\n        title: String(a.title ?? \"\"),\n        story: String(a.story ?? \"\"),\n        glory: x(a.glory),\n        source: String(a.source ?? \"Nghĩa Cử\")\n      };\n    }).sort((t, s) => t.floor - s.floor || t.index - s.index);\n  }\n\n  var Me = e => (Array.isArray(q(e).promotion) ? q(e).promotion : []).filter(t => t && typeof t == \"object\");\n\n  function qe(e) {\n    let t = re(e).reduce((a, n) => a + n.glory, 0),\n      s = Me(e).reduce((a, n) => a + x(n.glory), 0);\n    return { total: t, spent: s, left: Math.max(0, t - s) };\n  }\n\n  function me(e, t) {\n    let s = Number(c(e).floor);\n    if (!Number.isFinite(s)) return \"waiting\";\n    let a = t.find(n => n.role === \"user\" && n.id > s);\n    return a ? (t.some(n => n.role === \"assistant\" && n.id > a.id) ? \"done\" : \"now\") : \"waiting\";\n  }\n\n  var gt = String.raw`<delusion>([^｜|<\\n]+)[｜|]([^｜|<\\n]+)(?:[｜|]([^<\\n]*))?<\\/delusion>`;\n  var $t = String.raw`<charge>\\s*(Thành Thật|Hụt Bước|Thất Bại)\\s*[｜|]([^<\\n]*)<\\/charge>`;\n  var ts = String.raw`<deed>\\s*(Nghĩa Cử|Tráng Cử|Truyền Kỳ)\\s*[｜|]([^｜|<\\n]+)(?:[｜|]([^<\\n]*))?<\\/deed>`;\n  var ss = new RegExp(gt, \"g\");\n  var _e = new RegExp($t, \"gi\");\n  var Te = /<deed>\\s*(Nghĩa Cử|Tráng Cử|Truyền Kỳ)\\s*[｜|]/i;\n\n  function Le(e) {\n    let t = e.filter(l => l.role === \"assistant\"),\n      s = t.map(l => String(l.text ?? \"\")),\n      a = -1;\n    s.forEach((l, u) => { l.includes(\"<delusion>\") && (a = u); });\n    let n = a < 0 ? 1 / 0 : s.length - 1 - a, r = null;\n    for (let l = s.length - 1; l >= 0; l--) {\n      let u = [...s[l].matchAll(_e)];\n      if (!u.length) continue;\n      let f = u[u.length - 1];\n      if (f[1].toLowerCase() !== \"thành thật\") break;\n      let $ = s[l].slice(f.index + f[0].length),\n        h = Te.test($) || s.slice(l + 1).some(k => Te.test(k)),\n        b = s.length - 1 - l;\n      !h && b < i.questSpan && (r = { name: f[2].trim(), age: b, id: t[l].id ?? l });\n      break;\n    }\n    let o = r ? 0 : Math.max(0, i.delusionGap - n);\n    return { since: n, quest: r, wait: o, ready: !r && n >= i.delusionGap };\n  }\n\n  function vt(e) {\n    let t = [];\n    for (let s of e) {\n      if (s.role !== \"assistant\") continue;\n      let a = [...String(s.text ?? \"\").matchAll(_e)].filter(n => n[1].toLowerCase() !== \"thất bại\");\n      a.length && t.push({\n        id: s.id,\n        hit: a[a.length - 1][1].toLowerCase() === \"thành thật\",\n        day: G(s.stat)\n      });\n    }\n    return t;\n  }\n\n  function ht(e, t, s) {\n    let a = vt(t), n = 0;\n    for (let l = a.length - 1; l >= 0 && !a[l].hit; l--) n++;\n    let r = n * i.faith,\n      o = e === i.ranks.length - 1 && !!s && !a.some(l => l.day === s);\n    return { rate: o ? 100 : Math.min(100, i.ranks[e].truth + r), bonus: r, destined: o };\n  }\n\n  function De(e, t, s = 1 / 0) {\n    let a = re(e).filter(r => r.source === \"Nghĩa Cử\" && r.floor < s);\n    if (!a.length) return 1 / 0;\n    let n = a[a.length - 1].floor;\n    return t.filter(r => r.role === \"assistant\" && r.id > n && r.id < s).length + 1;\n  }\n\n  function U(e) {\n    let t = c(q(e).oaths);\n    if (!t.weight) return null;\n    let s = String(t.weight),\n      a = i.vows[s] ?? i.vows[\"Khinh Thệ\"],\n      n = String(t.task ?? \"\"),\n      r = c(c(c(e).task_list)[n]),\n      o = String(r.status ?? \"\"),\n      l = Object.keys(c(c(c(e).protagonist).status_effects)).some(f => f.startsWith(i.broken.name)),\n      u = \"open\";\n    t.result ? u = \"closed\" : (/thất bại|từ bỏ|hủy bỏ|hết hạn|quá hạn/i.test(o) || l) && (u = \"failed\");\n    return {\n      type: String(t.type ?? \"\"),\n      target: String(t.target ?? t.objective ?? \"\"),\n      weight: s,\n      grade: a.grade,\n      days: a.days,\n      demand: a.demand,\n      task: n,\n      taskStatus: o,\n      done: /hoàn thành|đạt được/i.test(o),\n      floor: x(t.floor),\n      state: u\n    };\n  }\n\n  function je(e, t, s, a) {\n    let n = a.filter(f => f.id < s),\n      r = U(e),\n      o = r && r.state === \"open\" && s > r.floor ? r : null,\n      tg = normGrade(t.grade),\n      l = tg === \"Tráng Cử\" || tg === \"Truyền Kỳ\";\n    if (o && (l || o.grade === \"Nghĩa Cử\")) {\n      return { grade: o.grade, source: \"Thệ Ước\", allowed: !0, vow: o };\n    }\n    if (l) {\n      let f = Le(n).quest,\n        $ = f && re(e).some(h => h.source === `Cuồng Tưởng@${f.id}`);\n      if (f && !$) return { grade: \"Tráng Cử\", source: `Cuồng Tưởng@${f.id}`, allowed: !0, quest: f };\n    }\n    let u = De(e, a, s);\n    return {\n      grade: \"Nghĩa Cử\",\n      source: \"Nghĩa Cử\",\n      allowed: u >= i.deedGap,\n      wait: Math.max(0, i.deedGap - u),\n      downgraded: l\n    };\n  }\n\n  function Ae(e, t, s, a) {\n    return Object.entries(c(e)).map(([n, r]) => {\n      let o = c(r),\n        l = String(o.quality ?? \"\"),\n        u = ft(l),\n        f = u + 1,\n        $ = Array.isArray(o.tags) ? o.tags.map(String) : [],\n        h = \"ok\";\n      u < 0 ? h = \"na\" : f >= i.qualities.length ? h = \"max\" : f > t && (h = \"cap\");\n      let b = h === \"ok\" ? i.qualities[f] : \"\",\n        k = b ? i.promoteCost[b] : 0,\n        L = b ? i.promoteFp[b] : 0;\n      return {\n        name: n,\n        rawQuality: l,\n        q: u,\n        next: b,\n        cost: k,\n        fpCost: L,\n        short: h === \"ok\" && (k > s || L > a),\n        type: String(o.type ?? \"\"),\n        promoted: $.some(A => A.startsWith(\"Thăng Cấp Vinh Dự\")),\n        status: h\n      };\n    });\n  }\n\n  function ge(e, t) {\n    let s = c(q(e).study),\n      a = new Set(Array.isArray(s.owned) ? s.owned.map(String) : []),\n      n = c(c(c(e).protagonist).status_effects),\n      r = Object.keys(n).find(f => f.startsWith(ne) || f.startsWith(\"Kỵ Sĩ Chi Đạo\")),\n      o = r ? (r.match(/《([^》]+)》/)?.[1] ?? i.books.find(f => r.includes(f.name))?.name ?? \"\") : \"\",\n      l = G(e),\n      u = Object.keys(n).find(f => f.startsWith(i.lapse.name));\n    return {\n      lapse: u ? { name: u, time: String(c(n[u]).remaining_time ?? \"\") } : null,\n      books: i.books.map(f => ({\n        ...f,\n        owned: f.price === 0 || a.has(f.name),\n        locked: t < f.rank,\n        current: f.name === o\n      })),\n      current: o,\n      wayKey: r ?? \"\",\n      canSwap: !l || String(s.book_change_day ?? \"\") !== l\n    };\n  }\n\n  function yt(e, t = []) {\n    let s = c(q(e).urge);\n    return Object.keys(s).length ? { fp: x(s.fp ?? s.FP), phase: me(s, t) } : null;\n  }\n\n  function wt(e, t = []) {\n    let s = c(q(e).chant), a = c(q(e).legend);\n    return Object.entries(s).map(([n, r]) => {\n      let o = c(r);\n      return {\n        key: n,\n        title: String(c(a[n]).title ?? \"\"),\n        target: String(o.target ?? \"\"),\n        fp: x(o.fp ?? o.FP),\n        phase: me(o, t)\n      };\n    });\n  }\n\n  function $e(e, t) {\n    let s = c(c(c(e).protagonist).inventory),\n      a = c(q(e).pack),\n      n = G(e);\n    return {\n      balm: x(c(s[R]).quantity),\n      balmCost: i.balmCost[t],\n      brewed: !!n && String(a.brew_day ?? \"\") === n,\n      horse: !!s[H]\n    };\n  }\n\n  function S(e, t = []) {\n    let s = c(e),\n      a = c(s.protagonist),\n      n = ae(a.life_tier),\n      r = x(s.fate_points),\n      o = qe(s),\n      l = bt(o.total),\n      u = mt(n, l),\n      f = q(s),\n      $ = Me(s).map(y => ({\n        name: String(y.target ?? \"\"),\n        category: String(y.category ?? y.slot ?? \"\"),\n        from: String(y.from ?? \"\"),\n        to: String(y.to ?? \"\"),\n        glory: x(y.glory),\n        fp: x(y.fp ?? y.FP),\n        phase: me(y, t)\n      })),\n      h = Object.entries(c(s.partners_list)).map(([y, de]) => {\n        let D = c(de);\n        return {\n          name: y,\n          affection: x(D.affection ?? D.affinity),\n          contract: pt(D.destined_contract),\n          present: (D.is_present ?? D.present) === !0\n        };\n      }),\n      b = String(f.beloved ?? \"\").trim(),\n      k = b ? (h.find(y => y.name === b) ?? {\n        name: b, affection: null, contract: !1, present: !1, missing: !0\n      }) : null,\n      L = c(a.status_effects),\n      A = Object.keys(L).find(y => y.startsWith(i.broken.name));\n    return {\n      fp: r,\n      tierIdx: n,\n      tierName: i.tierNames[n],\n      tierQuality: i.qualities[Oe(n)],\n      glory: o,\n      deeds: re(s),\n      rankIdx: l,\n      rank: i.ranks[l],\n      next: i.ranks[l + 1] ?? null,\n      cap: u,\n      skills: Ae(a.skills, u, o.left, r),\n      gear: Ae(a.equipment, u, o.left, r),\n      pending: $.find(y => y.phase === \"waiting\") ?? null,\n      promoting: $.find(y => y.phase === \"now\") ?? null,\n      people: h,\n      lady: k,\n      vow: U(s),\n      broken: A ? { name: A, time: String(c(L[A]).remaining_time ?? \"\") } : null,\n      library: ge(s, l),\n      satchel: $e(s, n),\n      deedWait: Math.max(0, i.deedGap - De(s, t)),\n      delusion: Le(t),\n      truth: ht(l, t, G(s)),\n      urge: yt(s, t),\n      urgeCost: i.urgeCost[n],\n      ballads: wt(s, t),\n      balladCost: i.balladCost[n]\n    };\n  }\n\n  var ve = /【(?:Xung Phong Vào Cối Xay Gió|Cuồng Tưởng Của Kỵ Sĩ)】[^\\n]*/;\n  var Ne = /【Phong Tước Kỵ Sĩ】[^\\n]*/;\n  var kt = \"【Cuồng Tưởng Của Kỵ Sĩ】\";\n  var he = () => `${kt} Ngài ơi, hãy nhìn quanh xem có cuộc mạo hiểm nào đáng để chiến đấu không`;\n  var Re = e => `【Phong Tước Kỵ Sĩ】 ${e}`;\n\n  function xt(e) {\n    if (!Number.isInteger(e) || e < 1 || e >= 4000) return String(e);\n    let t = [[1000,\"M\"],[900,\"CM\"],[500,\"D\"],[400,\"CD\"],[100,\"C\"],[90,\"XC\"],[50,\"L\"],[40,\"XL\"],[10,\"X\"],[9,\"IX\"],[5,\"V\"],[4,\"IV\"],[1,\"I\"]];\n    let s = \"\", a = e;\n    for (let [n, r] of t) {\n      while (a >= n) { s += r; a -= n; }\n    }\n    return s;\n  }\n\n  var Pe = e => `Chương ${xt(e)}`;\n  var Fe = e => i.deeds[normGrade(e)];\n  var St = e => JSON.parse(JSON.stringify(c(e)));\n  var W = (e, t = 80) => String(e ?? \"\").replace(/[｜|\\n]/g, \" \").trim().slice(0, t);\n\n  function E(e) {\n    let t = St(e);\n    t.events = c(t.events);\n    t.events[B] = c(t.events[B]);\n    t.protagonist = c(t.protagonist);\n    t.protagonist.inventory = c(t.protagonist.inventory);\n    t.protagonist.status_effects = c(t.protagonist.status_effects);\n    t.task_list = c(t.task_list);\n    return t;\n  }\n\n  var v = e => e.events[B], Et = e => v(e).legend = c(v(e).legend), Tt = e => W(c(e.world).time);\n\n  function z(e, t) {\n    let s = x(e.fate_points);\n    return s < t ? `FP không đủ: cần ${t}, hiện có ${s}` : (e.fate_points = s - t, \"\");\n  }\n\n  var At = e => ({\n    type: e.type,\n    effects: e.effects,\n    stacks: 1,\n    remaining_time: e.remaining_time,\n    source: e.source\n  });\n\n  function Ct(e, t, s) {\n    let a = c(c(c(c(c(e).events)[B]).legend))[t];\n    return a && a.title === s ? a : null;\n  }\n\n  function It(e, t, s, a = {}) {\n    let n = E(e), r = W(t.title, 60);\n    if (!r) return { error: \"Thẻ công tích này chưa có tiêu đề\" };\n    if (Ct(n, s, r)) return { error: \"Chương này đã được nạp vào truyền kỳ rồi\" };\n    let o = x(s.split(\"-\")[0]), l = je(n, t, o, a.messages ?? []);\n    if (!l.allowed) return { error: `Nghĩa Cử mỗi ${i.deedGap} lượt chỉ nạp tối đa một chương, cần đợi thêm ${l.wait} lượt` };\n    let u = Fe(l.grade);\n    Et(n)[s] = {\n      grade: l.grade,\n      title: r,\n      story: W(t.story, 120),\n      glory: u,\n      source: l.source\n    };\n    if (l.source === \"Thệ Ước\") {\n      v(n).oaths = { ...c(v(n).oaths), result: \"Đạt được\" };\n      delete n.task_list[l.vow.task];\n    }\n    let f = S(e).rankIdx,\n      $ = S(n).rankIdx,\n      h = $ > f ? `, thăng tiến thành「${i.ranks[$].name}」` : \"\",\n      b = l.downgraded\n        ? \" (không phải thệ ước cũng không phải mạo hiểm cuồng tưởng thành thật, tính theo Nghĩa Cử)\"\n        : l.source === \"Thệ Ước\"\n          ? `, ${l.vow.weight} đã hoàn thành`\n          : \"\";\n    return {\n      stat: n,\n      done: `「${r}」đã nạp vào truyền kỳ, Vinh Dự +${u}${b}${h}`,\n      rankUp: $ > f,\n      judged: l\n    };\n  }\n\n  function Ge(e, t = {}) {\n    let s = U(e);\n    if (!s || s.state !== \"open\") return { error: \"Hiện không có thệ ước nào đang tiến hành\" };\n    if (!s.done) return { error: \"Trong danh sách nhiệm vụ, thệ ước này chưa được đánh dấu hoàn thành\" };\n    let a = Math.max(s.floor + 1, Q(t)),\n      n = W(c(c(c(e).task_list)[s.task]).progress, 120),\n      r = {\n        grade: s.grade,\n        title: `Ký sự kỵ sĩ thực thi ${s.weight} ${s.type}「${s.target}」`,\n        story: n || `${s.weight} đã hoàn thành`\n      };\n    return It(e, r, `${a}-Thệ Ước`, t);\n  }\n\n  var Q = e => Number.isFinite(e.floor) ? e.floor : Math.max(-1, ...(e.messages ?? []).map(t => t.id));\n\n  function We(e, t, s, a = {}) {\n    let n = E(e), r = S(n, a.messages);\n    if (r.pending) return { error: `Đang chờ nghi thức thăng cấp cho「${r.pending.name}」, hãy gửi một tin nhắn hoặc hủy bỏ trước` };\n    if (r.promoting) return { error: `「${r.promoting.name}」đang tiến hành thăng cấp, hãy đợi Don Quixote hồi đáp xong` };\n    let l = (t === \"Kỹ năng\" ? r.skills : t === \"Trang bị\" ? r.gear : []).find($ => $.name === s);\n    if (!l) return { error: `Không tìm thấy「${s}」trong ${t === \"Trang bị\" ? \"trang bị đang mặc\" : \"kỹ năng\"}` };\n    if (l.status === \"na\") return { error: `Phẩm chất「${l.rawQuality || \"Không rõ\"}」của「${s}」không thể thăng cấp` };\n    if (l.status === \"max\") return { error: `「${s}」đã đạt phẩm chất Thần Thoại rồi` };\n    if (l.status === \"cap\") return { error: `${r.rank.name} chỉ có thể thăng cấp tối đa lên ${i.qualities[r.cap]}, cần thăng cấp bậc mới có thể tiến xa hơn` };\n    if (r.glory.left < l.cost) return { error: `Vinh Dự không đủ: cần ${l.cost}, hiện có ${r.glory.left}` };\n    let u = z(n, l.fpCost);\n    if (u) return { error: u };\n    let f = Array.isArray(v(n).promotion) ? v(n).promotion : [];\n    v(n).promotion = [...f, {\n      target: s,\n      category: t,\n      from: i.qualities[l.q],\n      to: l.next,\n      glory: l.cost,\n      fp: l.fpCost,\n      floor: Q(a)\n    }];\n    return { stat: n, done: `「${s}」sẽ thăng cấp lên ${l.next}, nghi thức sẽ diễn ra khi gửi tin nhắn tiếp theo` };\n  }\n\n  function Ve(e, t = {}) {\n    let s = E(e), a = S(s, t.messages);\n    if (!a.pending) return { error: a.promoting ? \"Nghi thức thăng cấp đã bắt đầu, không thể hủy\" : \"Không có lượt thăng cấp nào đang chờ\" };\n    let n = Array.isArray(v(s).promotion) ? v(s).promotion : [];\n    v(s).promotion = n.slice(0, -1);\n    s.fate_points = x(s.fate_points) + a.pending.fp;\n    return {\n      stat: s,\n      done: `Đã hủy thăng cấp「${a.pending.name}」, hoàn lại ${a.pending.glory} Vinh Dự${a.pending.fp ? ` và ${a.pending.fp} FP` : \"\"}`\n    };\n  }\n\n  function He(e, t = {}) {\n    let s = E(e), a = S(s, t.messages);\n    if (a.delusion.quest) return { error: `Cuộc mạo hiểm của cuồng tưởng「${a.delusion.quest.name}」vẫn chưa kết thúc` };\n    if (a.delusion.ready) return { error: \"Không cần thúc giục, ngài đang nhìn ra xa rồi, cứ nhờ ngài nhìn quanh là được\" };\n    if (a.urge && a.urge.phase !== \"done\") return { error: \"Đã thúc giục rồi, gửi tin nhắn đi là ngài sẽ lập tức lên đường tìm kiếm\" };\n    let n = z(s, a.urgeCost);\n    if (n) return { error: n };\n    v(s).urge = { floor: Q(t), fp: a.urgeCost };\n    return { stat: s, done: `Đã tiêu hao ${a.urgeCost} FP, gửi tin nhắn tiếp theo ngài sẽ lập tức tìm kiếm mạo hiểm` };\n  }\n\n  function Be(e, t = {}) {\n    let s = E(e), a = S(s, t.messages);\n    if (!a.urge || a.urge.phase !== \"waiting\") {\n      return { error: a.urge?.phase === \"now\" ? \"Ngài đã lên đường đi tìm rồi, không thể hủy\" : \"Không có lượt thúc giục nào đang chờ\" };\n    }\n    delete v(s).urge;\n    s.fate_points = x(s.fate_points) + a.urge.fp;\n    return { stat: s, done: `Đã hủy thúc giục, hoàn lại ${a.urge.fp} FP` };\n  }\n\n  function Ke(e, t, s, a = {}) {\n    let n = E(e), r = S(n, a.messages), o = r.deeds.find($ => $.key === t);\n    if (!o) return { error: \"Trong sách không có chương này\" };\n    if (r.ballads.some($ => $.key === t)) return { error: `「${o.title}」đã được truyền xướng rồi` };\n    let l = r.ballads.find($ => $.phase !== \"done\");\n    if (l) return { error: `Bài ca「${l.title}」vẫn đang trên đường truyền tới, hãy gửi một tin nhắn rồi mới gửi tiếp bài khác` };\n    let u = W(s, 40);\n    if (!u) return { error: \"Hãy viết tên người nghe hoặc nơi muốn truyền xướng tới trước\" };\n    let f = z(n, r.balladCost);\n    if (f) return { error: f };\n    v(n).chant = {\n      ...c(v(n).chant),\n      [t]: { target: u, fp: r.balladCost, floor: Q(a) }\n    };\n    return { stat: n, done: `Thi nhân lang thang đã nhận ${r.balladCost} FP, chuẩn bị hát truyền「${o.title}」tới「${u}」` };\n  }\n\n  function Ue(e, t = {}) {\n    let s = E(e), n = S(s, t.messages).ballads.find(o => o.phase === \"waiting\");\n    if (!n) return { error: \"Không có bài ca truyền xướng nào đang chờ\" };\n    let r = { ...c(v(s).chant) };\n    delete r[n.key];\n    v(s).chant = r;\n    s.fate_points = x(s.fate_points) + n.fp;\n    return { stat: s, done: `Đã thu hồi bài ca「${n.title}」, hoàn lại ${n.fp} FP` };\n  }\n\n  function ze(e, { type: t, target: s, weight: a }, n = {}) {\n    let r = E(e), o = S(r), l = i.vows[a];\n    if (!l) return { error: \"Hãy chọn phân lượng thệ ước trước\" };\n    if (!i.vowTypes[t]) return { error: \"Hãy chọn loại hình thệ ước trước\" };\n    let u = W(s, 40);\n    if (!u) return { error: \"Hãy viết mục tiêu thệ ước trước\" };\n    if (o.broken) return { error: `Trạng thái Bội Thệ vẫn chưa tan biến (${o.broken.time}), hiện không thể lập thệ` };\n    if (o.vow && o.vow.state === \"open\") return { error: `Thệ ước về「${o.vow.target}」vẫn chưa hoàn thành` };\n    if (o.rankIdx < l.rank) return { error: `${a} đòi hỏi cấp bậc ${i.ranks[l.rank].name} trở lên mới có thể lập` };\n    let f = `${Ie}·${u} (Cá nhân)`, $ = Tt(r);\n    r.task_list[f] = {\n      status: \"Đang tiến hành\",\n      attention_level: \"Cao\",\n      progress: \"Đã lập thệ trong Sách Truyền Kỳ, Don Quixote chứng kiến trong ý thức\",\n      details: `Thệ ước: ${t} (${i.vowTypes[t]}) | Phân lượng: ${a} | Độ khó: ${l.demand.replaceAll(\"<user>\", \"người lập thệ\")}`,\n      objective: `Mục tiêu: ${u} | Thời hạn: ${$ ? `trong vòng ${l.days} kể từ ${$}` : `trong vòng ${l.days}`}`,\n      reward: `Khi hoàn thành nhận một chương công tích ${l.grade}; thất bại, quá hạn hoặc từ bỏ sẽ thành Bội Thệ`\n    };\n    v(r).oaths = { type: t, target: u, weight: a, task: f, floor: Q(n) };\n    return { stat: r, done: `Lập ${a} nhân danh kỵ sĩ: ${t}「${u}」, thời hạn ${l.days}` };\n  }\n\n  function Qe(e) {\n    let t = E(e), s = U(t);\n    if (!s || s.state !== \"open\") return { error: \"Hiện không có thệ ước nào đang tiến hành\" };\n    delete t.task_list[s.task];\n    v(t).oaths = { ...c(v(t).oaths), result: \"Từ bỏ\" };\n    t.protagonist.status_effects[i.broken.name] = At(i.broken);\n    return { stat: t, done: `Đã từ bỏ thệ ước「${s.target}」, nhận Bội Thệ ${i.broken.remaining_time}` };\n  }\n\n  function Je(e, t) {\n    let s = E(e), n = S(s).library.books.find(l => l.name === t);\n    if (!n) return { error: `Trong Thư Trai không có《${t}》` };\n    if (n.owned) return { error: `《${t}》đã có trong Thư Trai rồi` };\n    if (n.locked) return { error: `《${t}》cần cấp bậc ${i.ranks[n.rank].name} trở lên mới lĩnh hội được` };\n    let r = z(s, n.price);\n    if (r) return { error: r };\n    let o = c(v(s).study);\n    v(s).study = { ...o, owned: [...(Array.isArray(o.owned) ? o.owned : []), t] };\n    return { stat: s, done: `Đã đặt《${t}》vào Thư Trai, tiêu hao ${n.price} FP` };\n  }\n\n  function Xe(e, t) {\n    let s = E(e), a = ge(s, S(s).rankIdx), n = a.books.find(o => o.name === t);\n    if (!n || !n.owned) return { error: `Trong Thư Trai chưa có《${t}》` };\n    if (n.current) return { error: `Bạn đang tuân giữ Đạo Kỵ Sĩ của《${t}》rồi` };\n    if (a.current && !a.canSwap) return { error: \"Hôm nay đã đổi Đạo Kỵ Sĩ một lần rồi, ngày mai hãy đổi tiếp\" };\n    let r = s.protagonist.status_effects;\n    for (let o of Object.keys(r)) {\n      if (o.startsWith(ne) || o.startsWith(\"Kỵ Sĩ Chi Đạo\")) delete r[o];\n    }\n    r[`${ne} (《${t}》)`] = {\n      type: \"Đặc Biệt\",\n      effects: `${n.bonus}; Tình huống: ${n.scene.replaceAll(\"<user>\", \"Người tuân giữ\")}; Giới luật: ${n.vow}`,\n      stacks: 1,\n      remaining_time: \"Vĩnh viễn\",\n      source: \"Don Quixote·Thư Trai Kỵ Sĩ; Gỡ bỏ khi đổi sách trong Sách Truyền Kỳ\"\n    };\n    v(s).study = { ...c(v(s).study), book_change_day: G(s) };\n    return { stat: s, done: `Từ hôm nay tuân giữ《${t}》: ${n.bonus}` };\n  }\n\n  var Ye = e => i.qualities[Math.min(ae(c(e.protagonist).life_tier), i.qualities.length - 1)];\n\n  function Ze(e) {\n    let t = E(e), s = $e(t, ae(t.protagonist.life_tier));\n    if (s.brewed) return { error: \"Hôm nay đã sắc một bình rồi, vạc thuốc cần nghỉ một ngày\" };\n    let a = z(t, s.balmCost);\n    if (a) return { error: a };\n    let n = t.protagonist.inventory, r = c(n[R]);\n    n[R] = {\n      quality: Ye(t),\n      type: \"Vật Phẩm Tiêu Hao\",\n      tags: [\"Dược Tề\", \"Don Quixote\"],\n      effects: {\n        \"Hồi Phục\": \"Hồi phục 50% giới hạn HP tối đa và giải trừ một hiệu ứng giảm ích\",\n        \"Tác Dụng Phụ\": \"Sau khi uống có 50% tỷ lệ nôn mửa dữ dội, hiệp sau không thể hành động\"\n      },\n      description: \"Thứ hương cao được Don Quixote sắc theo bí phương trong tiểu thuyết kỵ sĩ, nghe nói có thể giúp kỵ sĩ bị chém làm đôi liền lại như cũ, chỉ là mùi vị thật khó quên\",\n      ...r,\n      quantity: x(r.quantity) + 1\n    };\n    v(t).pack = { ...c(v(t).pack), brew_day: G(t) };\n    return { stat: t, done: `Đã sắc xong một bình ${R}, tiêu hao ${s.balmCost} FP` };\n  }\n\n  function et(e) {\n    let t = E(e), s = S(t);\n    if (s.rankIdx < 1) return { error: `Phải đạt ${i.ranks[1].name}, Rocinante mới chịu theo bạn` };\n    if (s.satchel.horse) return { error: \"Rocinante đã ở bên cạnh bạn rồi\" };\n    t.protagonist.inventory[H] = {\n      quality: Ye(t),\n      type: \"Tọa Kỵ\",\n      tags: [\"Tọa Kỵ\", \"Triệu Hồi\", \"Don Quixote\"],\n      effects: {\n        \"Tùy Lúc Triệu Hồi\": \"Có thể triệu hồi làm tọa kỵ bất cứ lúc nào, khi chịu sát thương chí mạng sẽ hóa thành hư ảnh tan biến, ngày hôm sau có thể triệu hồi lại\",\n        \"Cưỡi Ngựa Xung Phong\": \"Sát thương đòn tấn công đầu tiên khi xung phong lúc đang cưỡi ngựa tăng 50%\"\n      },\n      description: \"Con ngựa gầy của Don Quixote, gầy trơ xương nhưng chưa từng chùn bước khi xung phong\",\n      quantity: 1\n    };\n    return { stat: t, done: \"Rocinante khẽ hí một tiếng, từ nay đồng hành bên cạnh bạn\" };\n  }\n\n  function tt(e, t) {\n    let s = E(e), a = W(t, 40);\n    if (!Object.prototype.hasOwnProperty.call(c(s.partners_list), a)) {\n      return { error: `Không tìm thấy「${a}」trong danh sách quan hệ` };\n    }\n    if (v(s).beloved === a) return { error: `「${a}」đã là Người Trong Mộng của bạn rồi` };\n    v(s).beloved = a;\n    return { stat: s, done: `Từ nay về sau, mọi công tích của bạn đều hiến dâng cho「${a}」` };\n  }\n\n  function st(e) {\n    let t = E(e);\n    if (!v(t).beloved) return { error: \"Bạn chưa chỉ định Người Trong Mộng nào\" };\n    let s = v(t).beloved;\n    delete v(t).beloved;\n    return { stat: t, done: `Ngừng hiến dâng công tích cho「${s}」` };\n  }\n\n  function Mt() {\n    try {\n      let e = I.document.getElementById(\"mes_stop\");\n      return !!e && I.getComputedStyle(e).display !== \"none\";\n    } catch {\n      return !1;\n    }\n  }\n\n  async function nt(e, { core: t = \"Cốt Lõi Don Quixote\", speaker: s = \"Don Quixote\", redraw: a = !0 } = {}) {\n    let n = I.Mvu;\n    if (!n?.getMvuData || !n?.replaceMvuData) return { error: \"Không tìm thấy MVU, không thể ghi biến\" };\n    if (Mt()) return { error: \"Hồi đáp đang được tạo, hãy đợi viết xong rồi thao tác\" };\n    let r = { type: \"message\", message_id: \"latest\" }, o;\n    try {\n      o = JSON.parse(JSON.stringify(n.getMvuData(r) ?? {}));\n    } catch (u) {\n      return console.error(`[${t}] Đọc biến thất bại:`, u), { error: \"Đọc biến thất bại\" };\n    }\n    if (!o.stat_data || typeof o.stat_data != \"object\" || !(\"protagonist\" in o.stat_data)) {\n      return { error: `Tầng tin nhắn mới nhất chưa có biến, hãy đợi ${s} hồi đáp xong rồi thao tác` };\n    }\n    let l = e(o.stat_data);\n    if (l.error) return l;\n    o.stat_data = l.stat;\n    try {\n      await n.replaceMvuData(o, r);\n    } catch (u) {\n      return console.error(`[${t}] Ghi biến thất bại:`, u), { error: \"Ghi biến thất bại\" };\n    }\n    try {\n      await I.SillyTavern?.getContext?.()?.saveChat?.();\n    } catch (u) {\n      console.warn(`[${t}] Lưu trò chuyện tạm thất bại, sẽ được lưu ở lần gửi kế tiếp:`, u);\n    }\n    if (a) try {\n      let u = I.TavernHelper, f = u?.getLastMessageId?.();\n      typeof f == \"number\" && f >= 0 && await u.refreshOneMessage?.(f);\n    } catch (u) {\n      console.warn(`[${t}] Vẽ lại tin nhắn thất bại:`, u);\n    }\n    return { done: l.done };\n  }\n\n  var qt = `${PORTRAIT_CDN_BASE}/portraits/quixote/book/%E5%A0%82%E5%90%89%E8%AF%83%E5%BE%B7.png`;\n  var J = [\n    { key: \"legend\", name: \"Truyền Kỳ\", en: \"Leyenda\" },\n    { key: \"vow\", name: \"Thệ Ước\", en: \"Votos\" },\n    { key: \"library\", name: \"Thư Trai\", en: \"Libros\" },\n    { key: \"satchel\", name: \"Hành Trang\", en: \"Alforjas\" },\n    { key: \"promote\", name: \"Thăng Cấp\", en: \"Honra\" },\n    { key: \"lady\", name: \"Người Trong Mộng\", en: \"Dama\" }\n  ];\n  var _t = {\n    legend: \"Viết dũng khí thành câu chuyện, để lại câu chuyện cho người đời sau.\",\n    vow: \"Một lời đã nói ra, tức là phó thác danh dự của bản thân cho vận mệnh.\",\n    library: \"Mọi cuộc mạo hiểm vĩ đại đều từng bắt đầu từ một trang sách được mở ra.\",\n    satchel: \"Một con ngựa gầy, một bình hương cao, thế là đủ để lên đường lần nữa.\",\n    promote: \"Khiến những vật cũ từng kề vai sát cánh xứng đáng với truyền kỳ mới.\",\n    lady: \"Luôn có một cái tên xứng đáng được viết ở đầu mỗi chương truyện.\"\n  };\n  var le = [\"I\", \"II\", \"III\", \"IV\", \"V\", \"VI\", \"VII\"];\n  var Lt = {\n    legend: \"Sancho, giá trị của một kỵ sĩ không nằm ở bộ giáp hắn mặc, mà ở thứ hắn dám xung phong lao vào!\",\n    vow: \"Lời thề là xương sống của kỵ sĩ, Sancho. Lời đã thốt ra, dù đánh đổi bằng mạng sống cũng phải thực hiện.\",\n    library: \"Những cuốn sách này chẳng phải sách nhảm đâu! Mỗi trang đều viết Đạo Kỵ Sĩ chân chính — ừ thì, phần lớn là vậy.\",\n    satchel: \"Trong hành trang của kỵ sĩ luôn phải có một bình hương cao và một con chiến mã. Ngựa của ta à? Đương nhiên là tuấn mã tuyệt nhất thiên hạ rồi.\",\n    promote: \"Vinh Dự là tài sản duy nhất của kỵ sĩ. Hãy dùng nó cho những thứ xứng đáng, bạn của ta.\",\n    lady: \"Kỵ sĩ mà không có người trong mộng, thì chẳng khác nào cái cây không lá, cái xác không hồn!\"\n  };\n  var Dt = {\n    swear: \"Ta đã nghe thấy, vận mệnh cũng đã nghe thấy! Từ khoảnh khắc này, danh dự của ngươi gắn liền với lời thề ấy.\",\n    fulfill: \"Lời thề đã ứng nghiệm! Sancho, mang mực lại đây — chương này ta phải viết bằng nét chữ đẹp nhất.\",\n    abandon: \"……Ta sẽ không nói nhiều thêm. Chỉ hãy nhớ kỹ dư vị này, Sancho, đừng để nó lặp lại nữa.\",\n    buy: \"Lại thêm một cuốn sách hay! Đặt nó cạnh Amadis đi, chúng sẽ hòa thuận với nhau lắm đấy.\",\n    follow: \"Rất tốt! Từ hôm nay, hãy hành xử như vị kỵ sĩ trong cuốn sách này.\",\n    brew: \"Mau ngửi mùi này xem! Bí phương của Fierabras đấy, uống vào bảo đảm vết thương lành hết — ọc, chắc sẽ hơi buồn nôn một chút thôi.\",\n    horse: \"Rocinante! Nó là con tuấn mã tốt nhất thiên hạ. Đừng thấy nó gầy mà coi thường, lúc xung phong chạy nhanh hơn ai hết đấy.\",\n    promote: \"Tuyệt lắm! Lượt tới, ta sẽ đích thân chủ trì nghi thức thăng cấp cho nó! Quỳ xuống nào — ồ, không phải ngươi, Sancho, là nó cơ.\",\n    cancel: \"Cũng được, Vinh Dự cứ giữ lại trong hành trang trước đã, đợi món đồ xứng đáng hơn xuất hiện.\",\n    lady: \"Lựa chọn thật cao quý! Từ nay về sau, mỗi cú xung phong của ngươi đều là vì người ấy!\",\n    clear: \"……Trái tim kỵ sĩ rồi sẽ lại tìm thấy phương hướng. Trước lúc đó, cứ để Dulcinea trông giữ vị trí này vậy.\",\n    urge: \"Ngươi nói phải lắm, Sancho! Kỵ sĩ sao có thể ngồi chờ mạo hiểm tự tìm đến? Rocinante, dậy nào, chúng ta lên đường ngay!\",\n    unurge: \"Thôi được, để Rocinante gặm thêm vài ngụm cỏ vậy.\",\n    ballad: \"Hãy để tiếng đàn hạc vang lên! Sẽ có một ngày, ngay cả các thiếu nữ xứ Toboso cũng sẽ hát bài ca này.\",\n    unballad: \"Bài ca này cứ giữ lại trong sách trước đã, câu chuyện hay chẳng sợ chờ đợi.\"\n  };\n  var jt = {\n    \"Thường\": \"q0\",\n    \"Ưu Tú\": \"q1\",\n    \"Hiếm\": \"q2\",\n    \"Sử Thi\": \"q3\",\n    \"Truyền Thuyết\": \"q4\",\n    \"Thần Thoại\": \"q5\",\n    \"Duy Nhất\": \"q6\"\n  };\n  var at = { \"Khinh Thệ\": \"Khinh\", \"Trọng Thệ\": \"Trọng\", \"Huyết Thệ\": \"Huyết\" };\n  var Nt = `<svg viewBox=\"0 0 120 200\" aria-hidden=\"true\"><g fill=\"currentColor\"><path d=\"M46 34c2-11 8-16 16-16s14 5 16 16z\"/><path d=\"M36 37c0-3 11-5 26-5s26 2 26 5v3H36z\"/><ellipse cx=\"62\" cy=\"52\" rx=\"11\" ry=\"14\"/><path d=\"M55 62c1 12 4 18 7 21 3-3 6-9 7-21z\"/><path d=\"M30 200l4-70c1-26 12-40 28-40s27 14 28 40l4 70z\"/><path d=\"M20 112c0-14 8-22 18-22l4 44c-12 0-22-8-22-22z\"/><path d=\"M95 6l4 1-14 193h-4z\"/></g></svg>`;\n  var d = e => String(e ?? \"\").replace(/[&<>\"']/g, t => ({ \"&\": \"&amp;\", \"<\": \"&lt;\", \">\": \"&gt;\", '\"': \"&quot;\", \"'\": \"&#39;\" })[t]);\n  var F = e => Number(e).toLocaleString(\"en-US\");\n  var K = e => String(e).replaceAll(\"<user>\", \"bạn\");\n\n  function Rt() {\n    try {\n      return String(I.SillyTavern?.getContext?.()?.name1 ?? \"\").trim();\n    } catch {\n      return \"\";\n    }\n  }\n\n  document.body.innerHTML = `\n<div class=\"bk\">\n  <div class=\"bk-backdrop\"></div>\n  <section class=\"bk-book\" role=\"dialog\" aria-modal=\"true\" aria-label=\"Sách Truyền Kỳ\">\n    <div class=\"bk-cover\">\n      <aside class=\"bk-left\" aria-label=\"Don Quixote\">\n        <div class=\"bk-title\">\n          <span class=\"bk-latin\">EL INGENIOSO HIDALGO</span>\n          <h1>Chàng Kỵ Sĩ<span> Cuồng Tưởng</span></h1>\n          <p class=\"bk-sub\"></p>\n        </div>\n        <div class=\"bk-orn\" aria-hidden=\"true\">DON QUIJOTE DE LA MANCHA</div>\n        <figure class=\"bk-portrait\">${Nt}<img src=\"${qt}\" alt=\"Don Quixote cưỡi ngựa gầy Rocinante, giương mâu xung phong\" decoding=\"async\">\n          <figcaption class=\"bk-margin-note\">Thế nhân bảo là cối xay gió.<br>Ngài bảo, là gã khổng lồ.</figcaption>\n        </figure>\n        <div class=\"bk-rank\"><small>Cấp Bậc Hiện Tại</small><b></b></div>\n        <p class=\"bk-line\"></p>\n        <svg class=\"bk-sketch\" viewBox=\"0 0 150 180\" aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M52 155 62 74 87 73 101 157M58 75 76 53 93 74M70 151 71 132 82 131 83 153M48 157 110 160M39 165 125 163M76 80 25 27 29 23 81 76 128 28 134 33 84 84 132 134 127 140 77 89 31 138 26 133 74 82M77 78 79 90M63 105 89 107M65 117 91 119\"/><path d=\"m55 153 11-74m22 1 12 74M42 163 28 166M116 160 134 162\" opacity=\".5\"/></svg>\n        <div class=\"bk-imprint\"><span>LA MANCHA</span><span>Mệnh Định Chi Thi · Sách Truyền Kỳ</span></div>\n      </aside>\n      <main class=\"bk-right\">\n        <div class=\"bk-top\">\n          <div class=\"bk-running-title\">LIBRO DE CABALLERÍAS</div>\n          <div class=\"bk-stats\"></div>\n          <nav class=\"bk-tabs\" aria-label=\"Mục lục Sách Truyền Kỳ\">${J.map((e, t) => `<button type=\"button\" data-tab=\"${e.key}\" aria-controls=\"quixote-book-page\"><small>${le[t]}</small><b>${e.name}</b><span>${e.en}</span></button>`).join(\"\")}</nav>\n        </div>\n        <div class=\"bk-body\" id=\"quixote-book-page\" tabindex=\"-1\" role=\"region\" aria-label=\"Truyền Kỳ\"></div>\n        <div class=\"bk-folio\" aria-hidden=\"true\"></div>\n      </main>\n    </div>\n    <button class=\"bk-close\" type=\"button\" aria-label=\"Đóng Sách Truyền Kỳ\"><span>Đóng Sách</span> ×</button>\n  </section>\n  <div class=\"bk-toast\" role=\"status\"></div>\n</div>`;\n\n  var w = document.querySelector(\".bk\"),\n    _ = w.querySelector(\".bk-body\"),\n    Pt = w.querySelector(\".bk-stats\"),\n    X = w.querySelector(\".bk-portrait img\"),\n    Ft = w.querySelector(\".bk-line\"),\n    Gt = w.querySelector(\".bk-rank b\"),\n    Wt = w.querySelector(\".bk-sub\"),\n    Vt = w.querySelector(\".bk-folio\"),\n    ye = w.querySelector(\".bk-toast\");\n\n  X.addEventListener(\"error\", () => {\n    X.parentElement.classList.remove(\"has-portrait\");\n    X.removeAttribute(\"src\");\n  });\n  X.addEventListener(\"load\", () => X.parentElement.classList.add(\"has-portrait\"));\n\n  var M = \"legend\", m = null, Y = !1, ke = null, rt = 0;\n  var p = {\n    slot: \"Kỹ năng\",\n    vowType: \"Thảo Phạt\",\n    vowWeight: \"Khinh Thệ\",\n    vowTarget: \"\",\n    balladKey: \"\",\n    balladTarget: \"\",\n    reply: null,\n    confirm: \"\",\n    busy: !1\n  };\n  var Ht = () => window.matchMedia?.(\"(prefers-reduced-motion: reduce)\").matches;\n  function Bt(e) { Ft.textContent = e; }\n  function ie(e) {\n    ye.textContent = e;\n    ye.classList.add(\"on\");\n    clearTimeout(ie.timer);\n    ie.timer = setTimeout(() => ye.classList.remove(\"on\"), 2600);\n  }\n  var P = () => ({ floor: Se(), messages: fe() });\n\n  async function T(e, t, { reset: s, after: a, redraw: n = !0 } = {}) {\n    if (p.busy) return;\n    p.busy = !0;\n    w.classList.add(\"busy\");\n    let r = \"\";\n    try {\n      let o = await nt(t, { core: \"Cốt Lõi Don Quixote\", speaker: \"Don Quixote\", redraw: n });\n      if (o.error) return ie(o.error);\n      s?.();\n      a?.();\n      p.reply = Dt[e];\n      r = e;\n      se(o.done, \"success\");\n    } finally {\n      p.busy = !1;\n      w.classList.remove(\"busy\");\n      V({ fx: r });\n    }\n  }\n\n  var O = (e, t, s, a = \"\") => `<section class=\"bk-sec\"><h3><b>${e}</b><span>${t}</span>${a ? `<em>${a}</em>` : \"\"}</h3>${s}</section>`;\n  var oe = e => {\n    let qClass = jt[e] ?? jt[Object.keys(jt).find(k => k.toLowerCase() === String(e ?? \"\").trim().toLowerCase())] ?? \"q0\";\n    return `<span class=\"bk-q ${qClass}\">${d(e || \"Không rõ\")}</span>`;\n  };\n  var ce = (e, t, s, a = \"\", n = !1) => {\n    let r = s > m.fp;\n    return `<button type=\"button\" class=\"bk-btn\" data-act=\"${e}\" ${a} ${r || n ? \"disabled\" : \"\"}><b>${t}</b><small>${r ? `Còn thiếu ${F(s - m.fp)} FP` : s ? `${F(s)} FP` : \"Không tốn FP\"}</small></button>`;\n  };\n\n  function Kt() {\n    let { glory: e, rank: t, next: s, rankIdx: a, delusion: n, truth: r } = m,\n      o = t.need,\n      l = s ? s.need : t.need,\n      u = s ? Math.min(1, (e.total - o) / (l - o)) : 1,\n      f = `<div class=\"lg-progress\"><div class=\"lg-bar\" role=\"progressbar\" aria-valuemin=\"${o}\" aria-valuemax=\"${l}\" aria-valuenow=\"${e.total}\"><i style=\"width:${u * 100}%\"></i></div><p>${s ? `Còn thiếu <b>${s.need - e.total}</b> Vinh Dự để đạt「${s.name}」` : \"Bạn đã là Truyền Kỳ La Mancha, trên đời chẳng còn cấp bậc nào cao hơn\"}</p></div>`,\n      $, h = !1;\n    n.quest\n      ? $ = `Cuồng tưởng「${d(n.quest.name)}」đã thành sự thật, cuộc mạo hiểm vẫn chưa kết thúc. Đánh xong trận này rồi hãy viết chương mới.`\n      : n.ready\n        ? ($ = \"Ngài đang nheo mắt nhìn ra phương xa, bất cứ lúc nào cũng có thể phát hiện gã khổng lồ tiếp theo.\", h = !0)\n        : $ = `Cơn cuồng tưởng trước vừa mới trôi qua, đi thêm <b>${n.wait}</b> lượt nữa ngài mới thấy gã khổng lồ mới.`;\n    let b = m.urge && m.urge.phase !== \"done\" ? m.urge : null;\n    let k = `<button type=\"button\" class=\"bk-btn\" data-act=\"ask\" ${h ? \"\" : \"disabled\"}><b>Nhờ Ngài Nhìn Quanh</b><small>${h ? \"Ghi vào ô nhập liệu, sau khi gửi ngài sẽ tìm mạo hiểm\" : \"Hiện chưa thể nhờ\"}</small></button>`;\n    !h && !n.quest && (\n      b?.phase === \"waiting\"\n        ? ($ = \"Bạn đã thúc giục ngài rồi. Khi gửi tin nhắn tiếp theo, ngài sẽ chẳng màng nghỉ ngơi mà lập tức tìm kiếm mạo hiểm khắp nơi.\",\n           k = `<button type=\"button\" class=\"bk-btn ghost\" data-act=\"unurge\"><b>Hủy Thúc Giục</b><small>Hoàn lại ${F(b.fp)} FP</small></button>`)\n        : b?.phase === \"now\"\n          ? ($ = \"Ngài đã lên đường tìm kiếm mạo hiểm rồi.\", k = \"\")\n          : k = `${k}${ce(\"urge\", \"Giục Ngài Đi Tìm Ngay\", m.urgeCost)}`\n    );\n    let L = `<div class=\"lg-vision\"><div class=\"lg-truth\"><b>${r.rate}<small>%</small></b><span>${r.destined ? \"Lần xung phong đầu tiên hôm nay, vận mệnh làm thật\" : r.bonus ? `Tỷ lệ cuồng tưởng thành thật (Niềm tin +${r.bonus}%)` : \"Tỷ lệ cuồng tưởng thành thật\"}</span></div><div class=\"lg-vision-main\"><p>${$}</p><div class=\"bk-row-end\">${k}</div></div></div>`;\n    let A = new Map(m.ballads.map(g => [g.key, g]));\n    let y = m.deeds.length\n      ? `<div class=\"ch-list\">${m.deeds.map((g, C) => ({ ...g, no: C + 1 })).reverse().map((g, C) => `<article class=\"ch-item${C === 0 ? \" latest\" : \"\"}\" data-grade=\"${d(g.grade)}\"><div class=\"ch-main\"><span class=\"ch-no\">${Pe(g.no)}</span><h4>${d(g.title)}</h4>${g.story ? `<p>${d(g.story)}</p>` : \"\"}${A.has(g.key) ? `<p class=\"ch-sung\">Đã truyền xướng tới「${d(A.get(g.key).target)}」</p>` : \"\"}</div><div class=\"ch-seal\"><b>${d(g.grade)}</b><small>+${g.glory}</small></div></article>`).join(\"\")}</div>`\n      : '<div class=\"bk-empty\"><p>Cuốn sách này vẫn còn trống trơn……</p><small>Khi trong hồi đáp xuất hiện thẻ công tích, nhấn「Nạp Vào Truyền Kỳ」để ghi vào đây.</small></div>';\n    let de = i.ranks.map((g, C) => {\n      let j = C < a ? \"done\" : C === a ? \"now\" : \"lock\";\n      let ue = g.perk\n        ? `<p><b>${d(g.perk.name)}</b>${d(K(g.perk.effect))}</p>`\n        : \"<p><b>Kỵ Sĩ Không Phải Ảo Tưởng · Xung Phong Về Phía Cối Xay Gió</b>Đối với kẻ địch không yếu hơn bạn, chính xác và né tránh được cộng thêm riêng; sát thương lên Kẻ Địch Cuồng Tưởng và Kẻ Địch Thệ Ước tăng thêm. Cả hai đều tăng theo cấp bậc</p>\";\n      return `<li class=\"lg-step ${j}\"><span class=\"lg-num\">${le[C]}</span><div class=\"lg-step-main\"><h4>${d(g.name)}<small>${g.need ? `Vinh Dự tích lũy ${g.need}` : \"Khởi điểm\"}</small></h4>${ue}<p><b>Danh Tiếng</b>${d(K(g.fame))}</p><div class=\"lg-tags\"><span>Thành thật ${g.truth}%</span><span>Chính xác/Né +${g.valor}</span><span>Sát thương Kẻ Địch Cuồng Tưởng +${g.zeal}%</span><span>Thăng cấp vượt tầng bậc ${g.beyond} bậc</span></div></div><span class=\"lg-mark\">${j === \"now\" ? \"Hiện tại\" : j === \"done\" ? \"Đã đạt\" : \"Chưa đạt\"}</span></li>`;\n    }).join(\"\");\n    let D = \"\";\n    if (m.deeds.length) {\n      let g = m.ballads.find(j => j.phase !== \"done\"),\n        C = m.deeds.filter(j => !A.has(j.key));\n      if (g) {\n        D = g.phase === \"waiting\"\n          ? `<p class=\"bk-hint\">Thi nhân lang thang đang mang theo「${d(g.title)}」chuẩn bị lên đường, sau khi gửi tin nhắn tiếp theo, bài ca này sẽ truyền tới「${d(g.target)}」.</p><div class=\"bk-row-end\"><button type=\"button\" class=\"bk-btn ghost\" data-act=\"unballad\"><b>Thu Hồi</b><small>Hoàn lại ${F(g.fp)} FP</small></button></div>`\n          : `<p class=\"bk-hint\">「${d(g.title)}」đang được hát truyền tới「${d(g.target)}」.</p>`;\n      } else if (!C.length) {\n        D = '<p class=\"bk-hint\">Mỗi chương đều đã được truyền xướng rồi.</p>';\n      } else {\n        C.some(N => N.key === p.balladKey) || (p.balladKey = C[C.length - 1].key);\n        let j = C.slice().reverse().map(N => `<option value=\"${d(N.key)}\" ${N.key === p.balladKey ? \"selected\" : \"\"}>${d(N.title)} (${d(N.grade)})</option>`).join(\"\"),\n          ue = m.people.map(N => `<option value=\"${d(N.name)}\"></option>`).join(\"\");\n        D = `<div class=\"bl-form\"><select class=\"bk-input\" data-field=\"balladKey\" aria-label=\"Chương muốn truyền xướng\">${j}</select><input class=\"bk-input\" data-field=\"balladTarget\" list=\"qx-ballad-people\" maxlength=\"40\" aria-label=\"Hát cho ai nghe\" placeholder=\"Hát cho ai nghe hoặc truyền tới đâu: tên người, thị trấn, thế lực\" value=\"${d(p.balladTarget)}\"><datalist id=\"qx-ballad-people\">${ue}</datalist></div><div class=\"bk-row-end\">${ce(\"ballad\", \"Ủy Thác Thi Nhân\", m.balladCost, \"\", !p.balladTarget.trim())}</div><p class=\"bk-hint\">Mỗi chương chỉ có thể truyền xướng một lần. Bài ca truyền tới nơi cần mất nhiều ngày, chi tiết khó tránh sai lệch; người nghe nghĩ thế nào còn tùy lập trường và tính cách của họ.</p>`;\n      }\n    }\n    let ct = `<ul class=\"bk-rules\"><li><b>Nghĩa Cử +${i.deeds[\"Nghĩa Cử\"]}</b>Hành động thiện lương xuất phát từ tinh thần kỵ sĩ, mỗi ${i.deedGap} lượt chỉ nạp tối đa một chương${m.deedWait ? ` (còn ${m.deedWait} lượt)` : \"\"}</li><li><b>Tráng Cử +${i.deeds[\"Tráng Cử\"]}</b>Hoàn thành Trọng Thệ, hoặc đánh xong một cuộc mạo hiểm cuồng tưởng thành thật</li><li><b>Truyền Kỳ +${i.deeds[\"Truyền Kỳ\"]}</b>Hoàn thành Huyết Thệ</li></ul>`;\n    return `<div class=\"lg-head\"><div class=\"lg-crest\" aria-hidden=\"true\"><span>${le[a]}</span></div><div class=\"lg-name\"><small>Cấp Bậc Kỵ Sĩ</small><h2>${d(t.name)}</h2><p>Vinh Dự tích lũy <b>${e.total}</b> · Khả dụng <b>${e.left}</b> · Đã nạp ${m.deeds.length} chương</p></div></div>${f}${O(\"Cuồng Tưởng Của Kỵ Sĩ\", \"Visiones\", L)}${O(\"Các Chương Truyền Kỳ\", \"Capítulos\", y, m.deeds.length ? `Tổng ${m.deeds.length} chương` : \"\")}${D ? O(\"Truyền Xướng\", \"Romances\", D) : \"\"}${O(\"Nguồn Gốc Vinh Dự\", \"Gloria\", ct)}${O(\"Con Đường Cấp Bậc\", \"Orden de caballería\", `<ol class=\"lg-ladder\">${de}</ol>`)}`;\n  }\n\n  function Ut() {\n    let { vow: e, broken: t, rankIdx: s } = m;\n    if (e && e.state === \"open\") {\n      let o = e.done\n        ? `<div class=\"vw-done\"><p>Nhiệm vụ đã được đánh dấu hoàn thành. Nhấn「Nạp Vào Truyền Kỳ」trên thẻ công tích trong hồi đáp, hoặc nạp trực tiếp tại đây.</p><button type=\"button\" class=\"bk-btn\" data-act=\"fulfill\"><b>Nạp Vào Truyền Kỳ</b><small>${d(e.grade)} · Vinh Dự +${i.deeds[e.grade]}</small></button></div>`\n        : \"\";\n      return `<div class=\"vw-active\" data-weight=\"${d(e.weight)}\"><div class=\"vw-seal\" aria-hidden=\"true\">${at[e.weight] ?? \"Thệ\"}</div><div class=\"vw-main\"><small>${d(e.weight)} · ${d(e.type)}</small><h2>${d(e.target)}</h2><p>Thời hạn ${d(e.days)} · Khi hoàn thành nhận một chương <b>${d(e.grade)}</b> (Vinh Dự +${i.deeds[e.grade]})</p></div></div>${o}${O(\"Phân Lượng Thệ Ước\", \"Exigencia\", `<p class=\"vw-demand\">${d(K(e.demand))}</p>`)}<p class=\"bk-hint\">Thệ ước được ghi trong danh sách nhiệm vụ「${d(e.task)}」, do Don Quixote sắp xếp cốt truyện theo đúng độ khó. Thất bại, quá hạn hoặc từ bỏ đều thành Bội Thệ: ${d(i.broken.effects)}, duy trì ${d(i.broken.remaining_time)}.</p><div class=\"bk-row-end\"><button type=\"button\" class=\"bk-btn ghost danger\" data-act=\"abandon\"><b>${p.confirm === \"abandon\" ? \"Xác Nhận Từ Bỏ\" : \"Từ Bỏ Thệ Ước\"}</b><small>${p.confirm === \"abandon\" ? \"Nhấn thêm lần nữa, lập tức Bội Thệ\" : \"Sẽ thành Bội Thệ\"}</small></button></div>`;\n    }\n    if (t) {\n      return `<div class=\"vw-broken\"><b>Bội Thệ</b><p>Bạn đã vi phạm lời thề kỵ sĩ.「${d(t.name)}」vẫn còn ${d(t.time || \"một khoảng thời gian\")}, trước khi tan biến không thể lập thệ ước mới.</p></div>`;\n    }\n    let a = Object.entries(i.vowTypes).map(([o, l]) => `<button type=\"button\" class=\"vw-type ${p.vowType === o ? \"on\" : \"\"}\" data-act=\"vow-type\" data-name=\"${o}\" aria-pressed=\"${p.vowType === o}\"><b>${o}</b><small>${d(l)}</small></button>`).join(\"\");\n    let n = Object.entries(i.vows).map(([o, l]) => {\n      let u = s < l.rank;\n      return `<button type=\"button\" class=\"vw-weight ${p.vowWeight === o ? \"on\" : \"\"}\" data-weight=\"${o}\" data-act=\"vow-weight\" data-name=\"${o}\" ${u ? \"disabled\" : \"\"} aria-pressed=\"${p.vowWeight === o}\"><span class=\"vw-weight-top\"><i>${at[o]}</i><b>${o}</b><em>${l.grade} +${i.deeds[l.grade]}</em></span><small>Thời hạn ${l.days} · ${d(K(l.demand))}</small>${u ? `<small class=\"vw-lock\">Cần ${i.ranks[l.rank].name} trở lên mới lập được</small>` : \"\"}</button>`;\n    }).join(\"\");\n    return `${e && e.state === \"failed\" ? '<p class=\"vw-done\">Thệ ước trước đã thất bại rồi.</p>' : \"\"}${O(\"Loại Hình Thệ Ước\", \"Empresa\", `<div class=\"vw-types\">${a}</div><p class=\"vw-type-description\">${d(i.vowTypes[p.vowType])}</p>`)}${O(\"Mục Tiêu Thệ Ước\", \"Objeto\", `<input class=\"bk-input\" data-field=\"vowTarget\" aria-label=\"Mục tiêu thệ ước\" maxlength=\"40\" placeholder=\"Ví dụ: Thảo phạt hang ổ ma vật dưới Hẻm Tia Lửa\" value=\"${d(p.vowTarget)}\">` )}${O(\"Phân Lượng Thệ Ước\", \"Peso\", `<div class=\"vw-weights\">${n}</div>`)}<div class=\"bk-dock\"><span>Cùng một lúc chỉ có thể lập một thệ ước, thất bại tức là Bội Thệ</span><button type=\"button\" class=\"bk-btn\" data-act=\"swear\" ${p.vowTarget.trim() ? \"\" : \"disabled\"}><b>Lập Thệ Nhân Danh Kỵ Sĩ</b><small>${p.vowTarget.trim() ? `${p.vowWeight} · ${p.vowType}` : \"Hãy viết mục tiêu trước\"}</small></button></div>`;\n  }\n\n  function zt() {\n    let { library: e } = m,\n      t = e.books.find(r => r.current),\n      s = t\n        ? `<div class=\"lb-current\"><div class=\"lb-spine\" aria-hidden=\"true\"></div><div><small>Đạo Kỵ Sĩ đang tuân giữ</small><h2>《${d(t.name)}》</h2><p>${d(t.bonus)}</p><p class=\"lb-scene\">Tình huống: ${d(K(t.scene))}</p><p class=\"lb-vow\">Giới luật: ${d(t.vow)}</p></div></div>`\n        : '<div class=\"lb-current none\"><div class=\"lb-spine\" aria-hidden=\"true\"></div><div><small>Đạo Kỵ Sĩ đang tuân giữ</small><h2>Chưa Chọn</h2><p>Chọn một cuốn từ giá sách và hành xử như vị kỵ sĩ trong sách.</p></div></div>',\n      a = `${e.lapse ? `<p class=\"bk-hint\">Bạn đã vi phạm giới luật, trên người đang mang「${d(e.lapse.name)}」(còn ${d(e.lapse.time || \"một khoảng thời gian\")}): ${d(i.lapse.effects)}.</p>` : \"\"}${t && !e.canSwap ? '<p class=\"bk-hint\">Hôm nay đã đổi Đạo Kỵ Sĩ một lần rồi, ngày mai mới đổi lại được.</p>' : \"\"}`,\n      n = e.books.map(r => {\n        let o;\n        r.current\n          ? o = '<span class=\"lb-tag on\">Đang Tuân Giữ</span>'\n          : r.locked\n            ? o = `<span class=\"lb-tag\">Mở khóa ở ${i.ranks[r.rank].name}</span>`\n            : r.owned\n              ? o = `<button type=\"button\" class=\"bk-btn ghost\" data-act=\"follow\" data-name=\"${d(r.name)}\" ${t && !e.canSwap ? \"disabled\" : \"\"}><b>Tuân Giữ</b><small>${t ? \"Thay thế hiện tại\" : \"Ghi vào trạng thái\"}</small></button>`\n              : o = ce(\"buy\", p.confirm === `buy:${r.name}` ? \"Xác Nhận Mua\" : \"Mua Sách\", r.price, `data-name=\"${d(r.name)}\"`);\n        return `<div class=\"lb-book${r.locked ? \" locked\" : \"\"}${r.current ? \" current\" : \"\"}\"><div class=\"lb-cover\" aria-hidden=\"true\"><span>${d(r.name.slice(0, 1))}</span></div><div class=\"lb-main\"><b>《${d(r.name)}》</b><p>${d(r.bonus)}</p><p class=\"lb-scene\">Tình huống: ${d(K(r.scene))}</p><p class=\"lb-vow\">Giới luật: ${d(r.vow)}</p></div>${o}</div>`;\n      }).join(\"\");\n    return `${s}${a}${O(\"Tiểu Thuyết Kỵ Sĩ\", \"Libros de caballerías\", `<div class=\"lb-shelf\">${n}</div>`, \"Cùng lúc chỉ tuân giữ một cuốn\")}<p class=\"bk-hint\">Cuốn sách đang tuân giữ được ghi vào hiệu ứng trạng thái「Đạo Kỵ Sĩ (《Tên sách》)」, mô hình sẽ sắp xếp tình tiết theo cộng thêm và giới luật; nếu vi phạm giới luật, cộng thêm trong ngày đó mất hiệu lực. Mỗi ngày thế giới đổi được một lần.</p>`;\n  }\n\n  function Qt() {\n    let { satchel: e, rankIdx: t } = m,\n      s = `<div class=\"st-item\"><div class=\"st-icon balm\" aria-hidden=\"true\"></div><div class=\"st-main\"><b>${R}</b><small>Đang có ${e.balm} bình · Phẩm chất theo tầng bậc sinh mệnh</small><p>Hồi phục 50% giới hạn HP tối đa và giải trừ một hiệu ứng giảm ích. Tác dụng phụ: sau khi uống có 50% tỷ lệ nôn mửa dữ dội, hiệp sau không thể hành động.</p></div>${e.brewed ? '<span class=\"lb-tag\">Hôm nay đã sắc rồi</span>' : ce(\"brew\", \"Sắc Một Bình\", e.balmCost)}</div>`,\n      a;\n    e.horse\n      ? a = '<span class=\"lb-tag on\">Đang Ở Bên Bạn</span>'\n      : t < 1\n        ? a = `<span class=\"lb-tag\">Mở khóa ở ${i.ranks[1].name}</span>`\n        : a = '<button type=\"button\" class=\"bk-btn\" data-act=\"horse\"><b>Dắt Ngựa</b><small>Đưa vào túi đồ</small></button>';\n    let n = `<div class=\"st-item\"><div class=\"st-icon horse\" aria-hidden=\"true\"></div><div class=\"st-main\"><b>${H}</b><small>Tọa kỵ · Phẩm chất theo tầng bậc sinh mệnh</small><p>Có thể triệu hồi làm tọa kỵ bất cứ lúc nào, sát thương đòn tấn công đầu tiên khi xung phong lúc đang cưỡi ngựa tăng 50%. Khi chịu sát thương chí mạng sẽ hóa thành hư ảnh tan biến, ngày hôm sau có thể triệu hồi lại.</p></div>${a}</div>`;\n    return `${O(\"Hành Trang Kỵ Sĩ\", \"Alforjas\", `<div class=\"st-list\">${s}${n}</div>`)}<p class=\"bk-hint\">Cả hai món đều được đưa thẳng vào túi đồ và sử dụng theo đúng hiệu quả ghi trên vật phẩm. Hương cao mỗi ngày thế giới chỉ có thể sắc một bình.</p>`;\n  }\n\n  function Jt() {\n    let { pending: e, promoting: t, glory: s, rank: a, cap: n, tierQuality: r } = m,\n      o = \"\";\n    e\n      ? o = `<div class=\"pm-pending\"><div><b>「${d(e.name)}」sẽ thăng cấp lên ${d(e.to)}</b><span>Khi gửi tin nhắn tiếp theo, Don Quixote sẽ chủ trì nghi thức cho nó</span></div><button type=\"button\" class=\"bk-btn ghost\" data-act=\"cancel\"><b>Hủy Bỏ</b><small>Hoàn lại ${e.glory} Vinh Dự${e.fp ? ` · ${F(e.fp)} FP` : \"\"}</small></button></div>`\n      : t && (o = `<div class=\"pm-pending now\"><div><b>Nghi thức thăng cấp của「${d(t.name)}」đang diễn ra</b><span>Hãy đợi Don Quixote hồi đáp xong rồi quay lại</span></div></div>`);\n    let l = `<div class=\"bk-seg\">${[\"Kỹ năng\", \"Trang bị\"].map(b => `<button type=\"button\" data-act=\"slot\" data-slot=\"${b}\" class=\"${p.slot === b ? \"on\" : \"\"}\">${b === \"Trang bị\" ? \"Trang bị đang mặc\" : \"Kỹ năng\"}</button>`).join(\"\")}</div>`,\n      u = p.slot === \"Kỹ năng\" ? m.skills : m.gear,\n      f = !!(e || t),\n      $ = u.length\n        ? u.map(b => {\n            let k;\n            if (b.status === \"na\") k = `<span class=\"pm-na\">Phẩm chất ${d(b.rawQuality || \"Không rõ\")} không thể thăng cấp</span>`;\n            else if (b.status === \"max\") k = '<span class=\"pm-na\">Đã đạt Thần Thoại</span>';\n            else if (b.status === \"cap\") k = `<span class=\"pm-na\">${d(a.name)} tối đa tới ${i.qualities[n]}</span>`;\n            else {\n              let A = `${b.cost} Vinh Dự · ${F(b.fpCost)} FP`;\n              b.cost > s.left ? A = `Còn thiếu ${b.cost - s.left} Vinh Dự` : b.fpCost > m.fp && (A = `Còn thiếu ${F(b.fpCost - m.fp)} FP`);\n              k = `<button type=\"button\" class=\"bk-btn\" data-act=\"promote\" data-name=\"${d(b.name)}\" ${b.short || f ? \"disabled\" : \"\"}><b>Thăng Cấp</b><small>${A}</small></button>`;\n            }\n            let L = b.status === \"ok\" ? `<i>→</i>${oe(b.next)}` : \"\";\n            return `<div class=\"pm-row${b.promoted ? \" promoted\" : \"\"}\"><div class=\"pm-main\"><b>${d(b.name)}</b><small>${oe(b.rawQuality)}${L}${b.type ? `<em>${d(b.type)}</em>` : \"\"}${b.promoted ? '<em class=\"pm-mark\">Đã từng Thăng Cấp</em>' : \"\"}</small></div>${k}</div>`;\n          }).join(\"\")\n        : `<p class=\"bk-empty small\">${p.slot === \"Kỹ năng\" ? \"Bạn chưa có kỹ năng nào.\" : \"Bạn chưa mặc trang bị nào. Thăng Cấp Vinh Dự chỉ áp dụng cho trang bị đang mặc.\"}</p>`,\n      h = Object.keys(i.promoteCost).map(b => `${b} ${i.promoteCost[b]}`).join(\" · \");\n    return `<div class=\"pm-intro\"><div class=\"pm-glory\"><b>${s.left}</b><span>Vinh Dự khả dụng</span></div><p>Tiêu hao Vinh Dự và FP để nâng một kỹ năng hoặc trang bị đang mặc lên một bậc phẩm chất. Giới hạn phẩm chất ở tầng bậc của bạn là <span class=\"nw\">${oe(r)},</span> ${d(a.name)} có thể thăng cấp tối đa lên <span class=\"nw\">${oe(i.qualities[n])}.</span></p></div>${o}${l}${O(p.slot === \"Kỹ năng\" ? \"Kỹ năng\" : \"Trang bị đang mặc\", p.slot === \"Kỹ năng\" ? \"Destrezas\" : \"Armas\", `<div class=\"pm-rows\">${$}</div>`, `Vinh Dự cần để nâng bậc: ${h}`)}<p class=\"bk-hint\">Vinh Dự và FP sẽ được trừ ngay tại chỗ; khi gửi tin nhắn tiếp theo, Don Quixote sẽ chủ trì nghi thức và viết lại hiệu quả theo phẩm chất mới. Trước khi gửi tin nhắn có thể hủy bỏ.</p>`;\n  }\n\n  function Xt() {\n    let { lady: e, people: t } = m,\n      s = o => `<div class=\"ld-bar\"><i style=\"width:${Math.max(0, Math.min(100, o))}%\"></i></div>`,\n      a = e\n        ? `<div class=\"ld-current\"><div class=\"ld-rose\" aria-hidden=\"true\">❦</div><div class=\"ld-info\"><small>Người Trong Mộng Của Tôi</small><h2>${d(e.name)}</h2>${e.missing ? \"<p>Người này hiện không còn trong danh sách quan hệ nữa.</p>\" : `${s(e.affection)}<p>Hảo cảm ${e.affection}${e.contract ? \" · Người Định Mệnh\" : \"\"}${e.present ? \" · Đang có mặt\" : \"\"}</p>`}<p class=\"ld-note\">Mỗi phần công tích của bạn đều sẽ truyền đến tai người ấy qua lời đồn, thư từ hoặc tận mắt chứng kiến.</p></div><button type=\"button\" class=\"bk-btn ghost\" data-act=\"clear\"><b>${p.confirm === \"clear\" ? \"Xác Nhận\" : \"Thu Hồi\"}</b><small>${p.confirm === \"clear\" ? \"Nhấn thêm lần nữa\" : \"Ngừng hiến dâng công tích\"}</small></button></div>`\n        : '<div class=\"ld-current none\"><div class=\"ld-rose\" aria-hidden=\"true\">❦</div><div class=\"ld-info\"><small>Người Trong Mộng Của Tôi</small><h2>Dulcinea?</h2><p class=\"ld-note\">Bạn chưa có Người Trong Mộng. Trước lúc đó, ngài vẫn khăng khăng thay bạn hiến dâng công tích cho nàng Dulcinea xứ Toboso trong tưởng tượng.</p></div></div>',\n      n = t.filter(o => !e || o.name !== e.name),\n      r = n.length\n        ? `<div class=\"ld-people\">${n.map(o => `<div class=\"ld-person\"><div class=\"ld-avatar\">${d(o.name.slice(0, 1))}</div><div class=\"ld-person-main\"><b>${d(o.name)}</b>${o.contract ? \"<em>Người Định Mệnh</em>\" : \"\"}${o.present ? '<em class=\"here\">Có mặt</em>' : \"\"}${s(o.affection)}<small>Hảo cảm ${o.affection}</small></div><button type=\"button\" class=\"bk-btn\" data-act=\"lady\" data-name=\"${d(o.name)}\"><b>Hiến Dâng Công Tích</b><small>Lập làm Người Trong Mộng</small></button></div>`).join(\"\")}</div>`\n        : '<p class=\"bk-empty small\">Trong danh sách quan hệ chưa có ai khác. Sau khi gặp gỡ người xứng đáng để phụng sự, hãy quay lại trang này.</p>';\n    return `${a}${O(e ? \"Đổi Người Trong Mộng\" : \"Chọn Người Trong Mộng\", \"Damas\", r)}<p class=\"bk-hint\">Người Trong Mộng có thể thay đổi bất cứ lúc nào. Khi đối phương biết đến công tích của bạn, hảo cảm tăng theo: Nghĩa Cử +1~3, Tráng Cử +3~5, Truyền Kỳ +5~10.</p>`;\n  }\n\n  var ot = { legend: Kt, vow: Ut, library: zt, satchel: Qt, promote: Jt, lady: Xt };\n\n  function V({ enter: e = \"\", fx: t = \"\" } = {}) {\n    if (!Y) return;\n    m = S(xe(), fe());\n    let s = Rt();\n    Wt.textContent = s ? `—— Truyện Về ${s} ——` : \"—— Truyện Về Sancho ——\";\n    Gt.textContent = m.rank.name;\n    Pt.innerHTML = `<span><small>Vinh Dự</small><b>${m.glory.left}</b></span><span><small>FP</small><b>${F(m.fp)}</b></span><span class=\"tier\">${m.tierName} Giai</span>`;\n    w.dataset.tab = M;\n    w.querySelectorAll(\".bk-tabs button\").forEach(l => {\n      let u = l.dataset.tab === M;\n      l.classList.toggle(\"on\", u);\n      u ? l.setAttribute(\"aria-current\", \"page\") : l.removeAttribute(\"aria-current\");\n    });\n    Vt.textContent = `— ${le[J.findIndex(l => l.key === M)].toLowerCase()} —`;\n    Bt(`「${p.reply ?? Lt[M]}」`);\n    let a = _.scrollTop,\n      n = [\"bk-view\", e && `enter ${e}`, t && `fx-${t}`].filter(Boolean).join(\" \"),\n      r = J.findIndex(l => l.key === M),\n      o = J[r];\n    _.setAttribute(\"aria-label\", o.name);\n    _.innerHTML = `<div class=\"${n}\"><header class=\"bk-page-heading\"><span>Quyển ${le[r]} · ${o.en}</span><h2>${o.name}</h2><p>${_t[M]}</p></header>${ot[M]()}</div>`;\n    _.scrollTop = a;\n  }\n\n  function lt(e, t = !1) {\n    ot[e] || (e = \"legend\");\n    let s = J.map(r => r.key),\n      a = t ? \"open\" : s.indexOf(e) < s.indexOf(M) ? \"prev\" : \"next\",\n      n = e !== M;\n    n && (_.scrollTop = 0, p.reply = null, p.confirm = \"\");\n    M = e;\n    V({ enter: n || t ? a : \"\" });\n  }\n\n  w.querySelector(\".bk-tabs\").addEventListener(\"click\", e => {\n    let t = e.target.closest(\"button[data-tab]\");\n    t && lt(t.dataset.tab);\n  });\n\n  _.addEventListener(\"input\", e => {\n    let t = e.target.dataset?.field;\n    if (t === \"balladKey\") { p.balladKey = e.target.value; return; }\n    if (t === \"balladTarget\") {\n      p.balladTarget = e.target.value;\n      let a = _.querySelector('[data-act=\"ballad\"]');\n      a && (a.disabled = !p.balladTarget.trim() || m.balladCost > m.fp);\n      return;\n    }\n    if (t !== \"vowTarget\") return;\n    p.vowTarget = e.target.value;\n    let s = _.querySelector('[data-act=\"swear\"]');\n    s && (\n      s.disabled = !p.vowTarget.trim(),\n      s.querySelector(\"small\").textContent = p.vowTarget.trim() ? `${p.vowWeight} · ${p.vowType}` : \"Hãy viết mục tiêu trước\"\n    );\n  });\n\n  function we(e) {\n    return p.confirm === e ? (p.confirm = \"\", !0) : (p.confirm = e, V(), !1);\n  }\n\n  _.addEventListener(\"click\", e => {\n    let t = e.target.closest(\"[data-act]\");\n    if (!t || t.disabled) return;\n    let { act: s, name: a } = t.dataset;\n    switch (s) {\n      case \"ask\":\n        return te(he(), ve)\n          ? (se(\"Phiếu yêu cầu đã được ghi vào ô nhập liệu, sau khi gửi Don Quixote sẽ tìm kiếm mạo hiểm xung quanh\", \"success\"), Z())\n          : ie(\"Không tìm thấy ô nhập liệu của SillyTavern\");\n      case \"urge\":\n        return T(\"urge\", n => He(n, P()), { after: () => te(he(), ve) });\n      case \"unurge\":\n        return T(\"unurge\", n => Be(n, P()));\n      case \"ballad\":\n        return T(\"ballad\", n => Ke(n, p.balladKey, p.balladTarget, P()), { reset: () => { p.balladTarget = \"\"; } });\n      case \"unballad\":\n        return T(\"unballad\", n => Ue(n, P()));\n      case \"vow-type\":\n        p.vowType = a; return V();\n      case \"vow-weight\":\n        p.vowWeight = a; return V();\n      case \"swear\":\n        return T(\"swear\", n => ze(n, { type: p.vowType, target: p.vowTarget, weight: p.vowWeight }, P()), { reset: () => { p.vowTarget = \"\"; } });\n      case \"fulfill\": {\n        let n = \"\";\n        return T(\"fulfill\", r => {\n          let o = Ge(r, P());\n          return o.rankUp && (n = S(o.stat).rank.name), o;\n        }, {\n          after: () => {\n            n && te(Re(n), Ne) && se(`Thăng tiến thành「${n}」！Khi gửi tin nhắn, Don Quixote sẽ phong tước cho bạn`, \"info\");\n          }\n        });\n      }\n      case \"abandon\":\n        return we(\"abandon\") ? T(\"abandon\", Qe) : void 0;\n      case \"buy\":\n        return we(`buy:${a}`) ? T(\"buy\", n => Je(n, a)) : void 0;\n      case \"follow\":\n        return T(\"follow\", n => Xe(n, a));\n      case \"brew\":\n        return T(\"brew\", Ze);\n      case \"horse\":\n        return T(\"horse\", et);\n      case \"slot\":\n        p.slot = t.dataset.slot; return V();\n      case \"promote\":\n        return T(\"promote\", n => We(n, p.slot, a, P()));\n      case \"cancel\":\n        return T(\"cancel\", n => Ve(n, P()));\n      case \"lady\":\n        return T(\"lady\", n => tt(n, a), { redraw: !1 });\n      case \"clear\":\n        return we(\"clear\") ? T(\"clear\", st, { redraw: !1 }) : void 0;\n    }\n  });\n\n  function Yt(e = M) {\n    clearTimeout(rt);\n    w.classList.remove(\"closing\");\n    Y = !0;\n    p.reply = null;\n    p.confirm = \"\";\n    w.classList.add(\"active\");\n    ke ?? (ke = Ee(() => V()));\n    lt(e, !0);\n    _.focus({ preventScroll: !0 });\n    return !0;\n  }\n\n  function Z() {\n    if (!Y) return;\n    Y = !1;\n    ke?.();\n    ke = null;\n    w.classList.add(\"closing\");\n    rt = setTimeout(() => {\n      w.classList.remove(\"active\", \"closing\");\n      it.onClose?.();\n    }, Ht() ? 0 : 200);\n  }\n\n  w.querySelector(\".bk-backdrop\").addEventListener(\"click\", Z);\n  w.querySelector(\".bk-close\").addEventListener(\"click\", Z);\n  window.addEventListener(\"keydown\", e => e.key === \"Escape\" && Z());\n  var it = { open: Yt, close: Z, onClose: null, isOpen: () => Y };\n  window.quixoteBook = it;\n})();";

var c = {"tierNames":["Nhất","Nhị","Tam","Tứ","Ngũ","Lục","Thất"],"contractFee":[200,500,2500,5000,50000,150000,150000],"qualities":["Thường","Ưu Tú","Hiếm","Sử Thi","Truyền Thuyết","Thần Thoại"],"deeds":{"Nghĩa Cử":1,"Tráng Cử":4,"Truyền Kỳ":12},"deedGap":8,"ranks":[{"name":"Cận Vệ","need":0,"truth":40,"beyond":1,"valor":3,"zeal":10,"fame":"Chưa có ai từng nghe nói về <user>, người ngoài chỉ xem <user> là một mạo hiểm giả bình thường","perk":null},{"name":"Kỵ Sĩ Du Hiệp","need":10,"truth":50,"beyond":1,"valor":4,"zeal":15,"fame":"Các thôn trấn nơi <user> từng hành hiệp và vùng lân cận có vài lời đồn rải rác, phần lớn không nói rõ được tên của <user>","perk":{"name":"Rocinante","effect":"Có thể dắt ngựa gầy Rocinante từ Hành Trang trong Sách Truyền Kỳ làm tọa kỵ"}},{"name":"Kỵ Sĩ U Sầu","need":30,"truth":60,"beyond":2,"valor":5,"zeal":20,"fame":"Danh hiệu 「Kỵ Sĩ U Sầu」 lan truyền tại những nơi <user> từng đi qua, còn được thi nhân lang thang phổ vào ca dao: có người mộ danh tìm tới cầu cứu, mang theo ủy thác và rắc rối; cũng có kẻ đem <user> ra làm trò cười","perk":{"name":"U Sầu","effect":"Mỗi trận chiến một lần, khi HP của <user> lần đầu giảm xuống dưới 30% giới hạn tối đa, nhận tăng ích 「U Sầu」: tất cả kiểm định +3 (giá trị cộng thêm độc lập), duy trì 3 hiệp"}},{"name":"Kỵ Sĩ Sư Tử","need":70,"truth":70,"beyond":2,"valor":6,"zeal":25,"fame":"Trong phạm vi cả một quốc gia đều có người từng nghe đến sự tích của <user>. Quý tộc sẽ mời <user> dự tiệc, có người thật lòng kính trọng, có kẻ chỉ muốn lấy vị kỵ sĩ điên này làm trò tiêu khiển; kẻ ác và các thế lực từng kết thù với <user> sẽ đề phòng, dò la tung tích của <user>","perk":{"name":"Khiến Cả Sư Tử Cũng Phải Nhường Bước","effect":"Kẻ địch có tầng bậc sinh mệnh thấp hơn <user> sẽ tăng ngưỡng chiến ý thêm 10 điểm phần trăm, dễ dao động hoặc sụp đổ sớm hơn"}},{"name":"Truyền Kỳ La Mancha","need":150,"truth":80,"beyond":3,"valor":7,"zeal":30,"fame":"Truyền kỳ của <user> được viết thành sách, truyền xướng khắp nơi, người phương xa cũng từng đọc qua các chương trong đó. Danh tiếng chiêu mời kẻ bắt chước: thỉnh thoảng sẽ có kỵ sĩ giả mạo đội danh <user> đi lừa gạt phô trương, làm hoen ố thanh danh của <user>, chờ <user> đi vạch trần","perk":{"name":"Vận Mệnh Làm Thật","effect":"Lần xung phong đầu tiên mỗi ngày thế giới chắc chắn thành sự thật; trong cuộc mạo hiểm cuồng tưởng hóa thật, mỗi trận chiến một lần, một đòn tấn công kiểm định của <user> nhắm vào Kẻ Địch Cuồng Tưởng không chịu bất lợi do thua kém tầng bậc sinh mệnh, đổi sang tung 1d20. Sau khi <user> giải cứu hoặc thủ hộ một khu dân cư, thế lực địa phương có thể báo đáp <user> bằng danh hiệu như lãnh chúa, tổng đốc hoặc kỵ sĩ danh dự; việc có phong tặng hay không, là thật hay giả do lập trường và lợi ích địa phương quyết định, Don Quixote luôn tin là thật"}}],"faith":10,"promoteCost":{"Ưu Tú":2,"Hiếm":4,"Sử Thi":8,"Truyền Thuyết":14,"Thần Thoại":24},"promoteFp":{"Ưu Tú":300,"Hiếm":1000,"Sử Thi":3000,"Truyền Thuyết":8000,"Thần Thoại":20000},"delusionGap":5,"questMin":3,"questSpan":12,"shame":{"name":"Thảm Hại","type":"Giảm Ích","effects":"Kiểm định liên quan đến Tiên Công và Né Tránh -2","remaining_time":"4 giờ","source":"Don Quixote·Cuồng Tưởng Hụt Bước; Tự tan biến sau khi hết thời gian"},"vowTypes":{"Thảo Phạt":"Đánh bại ma vật, ác đồ hoặc kẻ địch chỉ định","Hộ Tống":"Đưa người hoặc vật chỉ định đến nơi an toàn","Giải Cứu":"Cứu người bị giam cầm, bắt cóc hoặc đang lâm vào nguy khốn","Thủ Hộ":"Bảo vệ người, địa điểm hoặc vật phẩm chỉ định trong thời hạn","Thám Hiểm":"Làm rõ hoặc đặt chân đến di tích, bí cảnh hoặc chân tướng chỉ định"},"vows":{"Khinh Thệ":{"grade":"Nghĩa Cử","days":"1 ngày","rank":0,"demand":"Thử thách tương đương với tầng bậc sinh mệnh của <user>"},"Trọng Thệ":{"grade":"Tráng Cử","days":"3 ngày","rank":0,"demand":"Đối thủ cao hơn <user> một tầng bậc sinh mệnh, hoặc cùng tầng bậc nhưng chiếm ưu thế rõ rệt về số lượng, địa lợi (tính cả đồng hành của <user>); phải trải qua ít nhất hai giai đoạn thử thách"},"Huyết Thệ":{"grade":"Truyền Kỳ","days":"7 ngày","rank":1,"demand":"Đối thủ là tinh anh hoặc thủ lĩnh cao hơn <user> từ một tầng bậc sinh mệnh trở lên, hoặc liên quan đến sự tồn vong của cả một vùng; không được rút lui, rút lui tức là bội thệ"}},"broken":{"name":"Bội Thệ","type":"Giảm Ích","effects":"Tất cả kiểm định -2, không thể lập Thệ Ước Kỵ Sĩ mới","remaining_time":"3 ngày","source":"Don Quixote·Thệ Ước Kỵ Sĩ; Tự tan biến sau khi hết thời gian"},"books":[{"name":"Amadis Xứ Gaule","price":0,"rank":0,"bonus":"Trong chiến đấu một chọi một, kiểm định liên quan đến chính xác và né tránh +2","scene":"Trong các cuộc đối đầu công khai có người đứng xem như quyết đấu, tỷ võ, người xem sẽ nhớ danh hiệu và lối đánh của <user>, sự tích của <user> theo họ mà lan truyền xa hơn","vow":"Không được từ chối lời mời quyết đấu công khai; trong quyết đấu không dùng đạo cụ hỗ trợ, cũng không nhận sự trợ giúp từ người ngoài"},{"name":"Bạch Kỵ Sĩ Tirant","price":3000,"rank":0,"bonus":"Kiểm định Tiên Công +3, Kháng Trạng Thái +2","scene":"Nhận biết được huy hiệu, cờ xí và gia huy, biết đối phương thuộc gia tộc hoặc thế lực nào và lập trường tại địa phương; trong các dịp cung đình, yến tiệc và đàm phán, kiểm định Tinh Thần +2","vow":"Khi lần đầu gặp quý nhân phải xưng rõ danh hiệu kỵ sĩ và công tích của bản thân; không được giấu giếm thân phận, cải trang hay lén lút"},{"name":"Palmerin Xứ Anh","price":3000,"rank":0,"bonus":"Sát thương phải chịu khi thủ hộ người khác -20%, mỗi trận chiến có thể đỡ thay đồng hành một đòn tấn công","scene":"Khi người được <user> hộ tống hoặc thủ hộ ở bên cạnh, trước khi phục kích hay đánh lén ập đến, <user> sẽ có dự cảm bất an (chỉ biết có nguy hiểm, không rõ từ đâu tới)","vow":"Thấy kẻ yếu bị ức hiếp bắt buộc phải ra tay, bất kể đối phương là ai, có bao nhiêu người; trước khi người được thủ hộ thoát hiểm không được rời đi"},{"name":"Bài Ca Của Roland","price":8000,"rank":1,"bonus":"Khi số lượng bên địch đông hơn bên ta, sát thương gây ra +20%","scene":"Có thể nhìn từ dấu vết để lại trên chiến trường (thi hài, binh khí, trận hình, vết máu) để biết nơi đây từng diễn ra trận chiến thế nào, bên nào chiếm thượng phong, người sống sót đã đi về đâu","vow":"Trong chiến đấu không được rút lui hay bỏ chạy; khi địch đông ta ít cũng không được cầu viện bên ngoài"},{"name":"Truyền Kỳ Chén Thánh","price":15000,"rank":2,"bonus":"Sát thương gây ra lên vong linh, ác ma và quyến thuộc tà thần +25%","scene":"Khi đến gần vật phẩm hoặc địa điểm bị nguyền rủa hay được chúc phúc sẽ có dự cảm, phân biệt được là thánh hay tà, nhưng không nói rõ được hiệu quả cụ thể","vow":"Không được nói dối; không nhận hối lộ, tang vật và tài sản bất nghĩa"},{"name":"Kỵ Sĩ Esplandian","price":30000,"rank":3,"bonus":"Khi cưỡi ngựa, kiểm định Tiên Công và Chạy Trốn +5, đòn tấn công đầu tiên khi xung phong chắc chắn trúng đích","scene":"Khi cưỡi ngựa đi đường, thời gian di chuyển tính theo phương tiện giao thông và tốc độ tham chiếu -25%","vow":"Trước khi bắt đầu chiến đấu phải lớn tiếng tuyên chiến, không được đánh lén; không được tấn công kẻ địch đã bỏ chạy hoặc xin tha"}],"lapse":{"name":"Thất Đạo","type":"Giảm Ích","effects":"Tất cả kiểm định -5, mất hiệu lực cộng thêm và hiệu quả tình huống của Đạo Kỵ Sĩ","remaining_time":"24 giờ","source":"Don Quixote·Vi Phạm Giới Luật; Tự tan biến sau khi hết thời gian"},"balmCost":[100,200,500,1000,5000,15000,15000],"urgeCost":[200,400,1000,2000,10000,30000,30000],"balladCost":[100,300,800,2000,8000,20000,20000]};
var se = ["Sục Sôi", "Đắc Ý", "Hoan Hỉ", "Ôn Hòa", "Thâm Tình", "Trầm Tư", "Bối Rối", "Kinh Ngạc", "Phẫn Khái", "Chán Nản", "Cảm Thương"];
var K = Object.keys(c.deeds);
var B = "Hương Cao Fierabras", H = "Rocinante";

var y = e => {
  let t = String(e ?? "").replace(/[,，]/g, "").match(/-?\d+/);
  return t ? Number(t[0]) : 0;
};
var l = e => e && typeof e == "object" && !Array.isArray(e) ? e : {};
var Ge = e => e === !0 || /^(true|có|đã kết lập|đã lập)$/i.test(String(e ?? "").trim());
var A = "quixote_core";
var de = "Đạo Kỵ Sĩ";
var normGrade = g => K.find(k => k.toLowerCase() === String(g ?? "").trim().toLowerCase()) ?? K[0];

function ce(e) {
  let t = String(e ?? ""), r = t.match(/[1-7]/);
  if (r) return Number(r[0]) - 1;
  let n = t.match(/Nhất|Nhị|Tam|Tứ|Ngũ|Lục|Thất/i);
  if (n) {
    let idx = c.tierNames.findIndex(a => a.toLowerCase() === n[0].toLowerCase());
    if (idx >= 0) return idx;
  }
  return 0;
}

function Re(e) {
  let t = String(e ?? "").trim().toLowerCase();
  return t ? c.qualities.findIndex(r => t.startsWith(r.toLowerCase())) : -1;
}

function We(e) {
  let t = 0;
  c.ranks.forEach((r, n) => { e >= r.need && (t = n); });
  return t;
}

var ue = e => Math.min(e, c.qualities.length - 1);
var Ke = (e, t) => Math.min(c.qualities.length - 1, ue(e) + c.ranks[t].beyond);
var _ = e => (String(l(l(e).world).time ?? "").match(/^(.*?Ngày\s*\d+)/i)?.[1] ?? "").trim();
var $ = e => l(l(l(e).events)[A]);

function T(e) {
  return Object.entries(l($(e).legend)).map(([t, r]) => {
    let n = l(r), [a, i] = t.split("-").map(y);
    return {
      key: t,
      floor: a,
      index: i,
      grade: normGrade(n.grade),
      title: String(n.title ?? ""),
      story: String(n.story ?? ""),
      glory: y(n.glory),
      source: String(n.source ?? "Nghĩa Cử")
    };
  }).sort((t, r) => t.floor - r.floor || t.index - r.index);
}

var ge = e => (Array.isArray($(e).promotion) ? $(e).promotion : []).filter(t => t && typeof t == "object");

function V(e) {
  let t = T(e).reduce((n, a) => n + a.glory, 0),
    r = ge(e).reduce((n, a) => n + y(a.glory), 0);
  return { total: t, spent: r, left: Math.max(0, t - r) };
}

function Q(e, t) {
  let r = Number(l(e).floor);
  if (!Number.isFinite(r)) return "waiting";
  let n = t.find(a => a.role === "user" && a.id > r);
  return n ? (t.some(a => a.role === "assistant" && a.id > n.id) ? "done" : "now") : "waiting";
}

var Be = String.raw`<delusion>([^｜|<\n]+)[｜|]([^｜|<\n]+)(?:[｜|]([^<\n]*))?<\/delusion>`;
var He = String.raw`<charge>\s*(Thành Thật|Hụt Bước|Thất Bại)\s*[｜|]([^<\n]*)<\/charge>`;
var mt = String.raw`<deed>\s*(Nghĩa Cử|Tráng Cử|Truyền Kỳ)\s*[｜|]([^｜|<\n]+)(?:[｜|]([^<\n]*))?<\/deed>`;
var xt = new RegExp(Be, "g");
var be = new RegExp(He, "gi");
var ie = /<deed>\s*(Nghĩa Cử|Tráng Cử|Truyền Kỳ)\s*[｜|]/i;

function fe(e) {
  let t = e.filter(o => o.role === "assistant"),
    r = t.map(o => String(o.text ?? "")),
    n = -1;
  r.forEach((o, d) => { o.includes("<delusion>") && (n = d); });
  let a = n < 0 ? 1 / 0 : r.length - 1 - n, i = null;
  for (let o = r.length - 1; o >= 0; o--) {
    let d = [...r[o].matchAll(be)];
    if (!d.length) continue;
    let p = d[d.length - 1];
    if (p[1].toLowerCase() !== "thành thật") break;
    let f = r[o].slice(p.index + p[0].length),
      u = ie.test(f) || r.slice(o + 1).some(k => ie.test(k)),
      x = r.length - 1 - o;
    !u && x < c.questSpan && (i = { name: p[2].trim(), age: x, id: t[o].id ?? o });
    break;
  }
  let s = i ? 0 : Math.max(0, c.delusionGap - a);
  return { since: a, quest: i, wait: s, ready: !i && a >= c.delusionGap };
}

function Ve(e) {
  let t = [];
  for (let r of e) {
    if (r.role !== "assistant") continue;
    let n = [...String(r.text ?? "").matchAll(be)].filter(a => a[1].toLowerCase() !== "thất bại");
    n.length && t.push({
      id: r.id,
      hit: n[n.length - 1][1].toLowerCase() === "thành thật",
      day: _(r.stat)
    });
  }
  return t;
}

function Qe(e, t, r) {
  let n = Ve(t), a = 0;
  for (let o = n.length - 1; o >= 0 && !n[o].hit; o--) a++;
  let i = a * c.faith,
    s = e === c.ranks.length - 1 && !!r && !n.some(o => o.day === r);
  return { rate: s ? 100 : Math.min(100, c.ranks[e].truth + i), bonus: i, destined: s };
}

function me(e, t, r = 1 / 0) {
  let n = T(e).filter(i => i.source === "Nghĩa Cử" && i.floor < r);
  if (!n.length) return 1 / 0;
  let a = n[n.length - 1].floor;
  return t.filter(i => i.role === "assistant" && i.id > a && i.id < r).length + 1;
}

function O(e) {
  let t = l($(e).oaths);
  if (!t.weight) return null;
  let r = String(t.weight),
    n = c.vows[r] ?? c.vows["Khinh Thệ"],
    a = String(t.task ?? ""),
    i = l(l(l(e).task_list)[a]),
    s = String(i.status ?? ""),
    o = Object.keys(l(l(l(e).protagonist).status_effects)).some(p => p.startsWith(c.broken.name)),
    d = "open";
  t.result ? d = "closed" : (/thất bại|từ bỏ|hủy bỏ|hết hạn|quá hạn/i.test(s) || o) && (d = "failed");
  return {
    type: String(t.type ?? ""),
    target: String(t.target ?? t.objective ?? ""),
    weight: r,
    grade: n.grade,
    days: n.days,
    demand: n.demand,
    task: a,
    taskStatus: s,
    done: /hoàn thành|đạt được/i.test(s),
    floor: y(t.floor),
    state: d
  };
}

function N(e, t, r, n) {
  let a = n.filter(p => p.id < r),
    i = O(e),
    s = i && i.state === "open" && r > i.floor ? i : null,
    tg = normGrade(t.grade),
    o = tg === "Tráng Cử" || tg === "Truyền Kỳ";
  if (s && (o || s.grade === "Nghĩa Cử")) {
    return { grade: s.grade, source: "Thệ Ước", allowed: !0, vow: s };
  }
  if (o) {
    let p = fe(a).quest,
      f = p && T(e).some(u => u.source === `Cuồng Tưởng@${p.id}`);
    if (p && !f) return { grade: "Tráng Cử", source: `Cuồng Tưởng@${p.id}`, allowed: !0, quest: p };
  }
  let d = me(e, n, r);
  return {
    grade: "Nghĩa Cử",
    source: "Nghĩa Cử",
    allowed: d >= c.deedGap,
    wait: Math.max(0, c.deedGap - d),
    downgraded: o
  };
}

function le(e, t, r, n) {
  return Object.entries(l(e)).map(([a, i]) => {
    let s = l(i),
      o = String(s.quality ?? ""),
      d = Re(o),
      p = d + 1,
      f = Array.isArray(s.tags) ? s.tags.map(String) : [],
      u = "ok";
    d < 0 ? u = "na" : p >= c.qualities.length ? u = "max" : p > t && (u = "cap");
    let x = u === "ok" ? c.qualities[p] : "",
      k = x ? c.promoteCost[x] : 0,
      h = x ? c.promoteFp[x] : 0;
    return {
      name: a,
      rawQuality: o,
      q: d,
      next: x,
      cost: k,
      fpCost: h,
      short: u === "ok" && (k > r || h > n),
      type: String(s.type ?? ""),
      promoted: f.some(v => v.startsWith("Thăng Cấp Vinh Dự")),
      status: u
    };
  });
}

function xe(e, t) {
  let r = l($(e).study),
    n = new Set(Array.isArray(r.owned) ? r.owned.map(String) : []),
    a = l(l(l(e).protagonist).status_effects),
    i = Object.keys(a).find(p => p.startsWith(de) || p.startsWith("Kỵ Sĩ Chi Đạo")),
    s = i ? (i.match(/《([^》]+)》/)?.[1] ?? c.books.find(p => i.includes(p.name))?.name ?? "") : "",
    o = _(e),
    d = Object.keys(a).find(p => p.startsWith(c.lapse.name));
  return {
    lapse: d ? { name: d, time: String(l(a[d]).remaining_time ?? "") } : null,
    books: c.books.map(p => ({
      ...p,
      owned: p.price === 0 || n.has(p.name),
      locked: t < p.rank,
      current: p.name === s
    })),
    current: s,
    wayKey: i ?? "",
    canSwap: !o || String(r.book_change_day ?? "") !== o
  };
}

function Ue(e, t = []) {
  let r = l($(e).urge);
  return Object.keys(r).length ? { fp: y(r.fp ?? r.FP), phase: Q(r, t) } : null;
}

function Je(e, t = []) {
  let r = l($(e).chant), n = l($(e).legend);
  return Object.entries(r).map(([a, i]) => {
    let s = l(i);
    return {
      key: a,
      title: String(l(n[a]).title ?? ""),
      target: String(s.target ?? ""),
      fp: y(s.fp ?? s.FP),
      phase: Q(s, t)
    };
  });
}

function he(e, t) {
  let r = l(l(l(e).protagonist).inventory),
    n = l($(e).pack),
    a = _(e);
  return {
    balm: y(l(r[B]).quantity),
    balmCost: c.balmCost[t],
    brewed: !!a && String(n.brew_day ?? "") === a,
    horse: !!r[H]
  };
}

function I(e, t = []) {
  let r = l(e),
    n = l(r.protagonist),
    a = ce(n.life_tier),
    i = y(r.fate_points),
    s = V(r),
    o = We(s.total),
    d = Ke(a, o),
    p = $(r),
    f = ge(r).map(b => ({
      name: String(b.target ?? ""),
      category: String(b.category ?? b.slot ?? ""),
      from: String(b.from ?? ""),
      to: String(b.to ?? ""),
      glory: y(b.glory),
      fp: y(b.fp ?? b.FP),
      phase: Q(b, t)
    })),
    u = Object.entries(l(r.partners_list)).map(([b, g]) => {
      let m = l(g);
      return {
        name: b,
        affection: y(m.affection ?? m.affinity),
        contract: Ge(m.destined_contract),
        present: (m.is_present ?? m.present) === !0
      };
    }),
    x = String(p.beloved ?? "").trim(),
    k = x ? (u.find(b => b.name === x) ?? {
      name: x, affection: null, contract: !1, present: !1, missing: !0
    }) : null,
    h = l(n.status_effects),
    v = Object.keys(h).find(b => b.startsWith(c.broken.name));
  return {
    fp: i,
    tierIdx: a,
    tierName: c.tierNames[a],
    tierQuality: c.qualities[ue(a)],
    glory: s,
    deeds: T(r),
    rankIdx: o,
    rank: c.ranks[o],
    next: c.ranks[o + 1] ?? null,
    cap: d,
    skills: le(n.skills, d, s.left, i),
    gear: le(n.equipment, d, s.left, i),
    pending: f.find(b => b.phase === "waiting") ?? null,
    promoting: f.find(b => b.phase === "now") ?? null,
    people: u,
    lady: k,
    vow: O(r),
    broken: v ? { name: v, time: String(l(h[v]).remaining_time ?? "") } : null,
    library: xe(r, o),
    satchel: he(r, a),
    deedWait: Math.max(0, c.deedGap - me(r, t)),
    delusion: fe(t),
    truth: Qe(o, t, _(r)),
    urge: Ue(r, t),
    urgeCost: c.urgeCost[a],
    ballads: Je(r, t),
    balladCost: c.balladCost[a]
  };
}

var ke = /【(?:Xung Phong Vào Cối Xay Gió|Cuồng Tưởng Của Kỵ Sĩ)】[^\n]*/;
var ve = /【Phong Tước Kỵ Sĩ】[^\n]*/;
var ye = "【Xung Phong Vào Cối Xay Gió】";
var Ye = "【Cuồng Tưởng Của Kỵ Sĩ】";
var we = (e, t) => `${ye}${e}→${t}`;
var $e = e => `【Phong Tước Kỵ Sĩ】 ${e}`;
var Xe = /xung phong|xông lên|xông tới|lao lên|tiến lên/i;
var Ze = /(?:không|đừng|chớ|thôi|bỏ đi|không muốn|chưa)[^,.!?;\n]{0,16}(?:xung phong|xông lên|xông tới|lao lên|tiến lên)/i;

function Se(e) {
  let t = String(e ?? "");
  return t.includes(ye) ? !0 : t.includes(Ye) ? !1 : Xe.test(t) && !Ze.test(t);
}

function et(e) {
  if (!Number.isInteger(e) || e < 1 || e >= 4000) return String(e);
  let t = [[1000,"M"],[900,"CM"],[500,"D"],[400,"CD"],[100,"C"],[90,"XC"],[50,"L"],[40,"XL"],[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]];
  let r = "", n = e;
  for (let [a, i] of t) {
    while (n >= a) { r += i; n -= a; }
  }
  return r;
}

var Ee = e => `Chương ${et(e)}`;
var Ce = e => c.deeds[normGrade(e)];
var tt = e => JSON.parse(JSON.stringify(l(e)));
var ze = (e, t = 80) => String(e ?? "").replace(/[｜|\n]/g, " ").trim().slice(0, t);

function U(e) {
  let t = tt(e);
  t.events = l(t.events);
  t.events[A] = l(t.events[A]);
  t.protagonist = l(t.protagonist);
  t.protagonist.inventory = l(t.protagonist.inventory);
  t.protagonist.status_effects = l(t.protagonist.status_effects);
  t.task_list = l(t.task_list);
  return t;
}

var C = e => e.events[A], qe = e => C(e).legend = l(C(e).legend);

function L(e, t, r) {
  let n = l(l(l(l(l(e).events)[A]).legend))[t];
  return n && n.title === r ? n : null;
}

function Ae(e, t, r, n = {}) {
  let a = U(e), i = ze(t.title, 60);
  if (!i) return { error: "Thẻ công tích này chưa có tiêu đề" };
  if (L(a, r, i)) return { error: "Chương này đã được nạp vào truyền kỳ rồi" };
  let s = y(r.split("-")[0]), o = N(a, t, s, n.messages ?? []);
  if (!o.allowed) return { error: `Nghĩa Cử mỗi ${c.deedGap} lượt chỉ nạp tối đa một chương, cần đợi thêm ${o.wait} lượt` };
  let d = Ce(o.grade);
  qe(a)[r] = {
    grade: o.grade,
    title: i,
    story: ze(t.story, 120),
    glory: d,
    source: o.source
  };
  if (o.source === "Thệ Ước") {
    C(a).oaths = { ...l(C(a).oaths), result: "Đạt được" };
    delete a.task_list[o.vow.task];
  }
  let p = I(e).rankIdx,
    f = I(a).rankIdx,
    u = f > p ? `, thăng tiến thành「${c.ranks[f].name}」` : "",
    x = o.downgraded
      ? " (không phải thệ ước cũng không phải mạo hiểm cuồng tưởng thành thật, tính theo Nghĩa Cử)"
      : o.source === "Thệ Ước"
        ? `, ${o.vow.weight} đã hoàn thành`
        : "";
  return {
    stat: a,
    done: `「${i}」đã nạp vào truyền kỳ, Vinh Dự +${d}${x}${u}`,
    rankUp: f > p,
    judged: o
  };
}

function Te(e, t, r) {
  let n = U(e), a = L(n, t, r);
  if (!a) return { error: "Chương này vẫn chưa được nạp vào truyền kỳ" };
  if (V(n).left < y(a.glory)) return { error: "Vinh Dự của chương này đã dùng để thăng cấp rồi, không thể rút lại" };
  delete qe(n)[t];
  if (a.source === "Thệ Ước" && l(C(n).oaths).result === "Đạt được") {
    let i = { ...l(C(n).oaths) };
    delete i.result;
    C(n).oaths = i;
  }
  return { stat: n, done: `Đã rút「${r}」khỏi truyền kỳ` };
}

function Oe(e) {
  let t = U(e), r = O(t);
  if (!r || r.state !== "failed") return { error: "Thệ ước không ở trạng thái thất bại" };
  C(t).oaths = { ...l(C(t).oaths), result: "Thất bại" };
  return { stat: t, done: `Thệ ước「${r.target}」đã kết thúc bằng thất bại` };
}

var S = (() => {
  if (typeof window > "u") return globalThis;
  try {
    return window.parent && window.parent !== window ? window.parent : window;
  } catch {
    return window;
  }
})();

function J(e) {
  let t = globalThis[e];
  if (typeof t == "function") return t;
  let r = S.TavernHelper?.[e];
  return typeof r == "function" ? r : null;
}

function Me() {
  try {
    return S.SillyTavern?.getContext?.() ?? null;
  } catch {
    return null;
  }
}

function D(e = 1 / 0) {
  let r = Me()?.chat;
  if (Array.isArray(r)) {
    let i = [];
    for (let s = Math.max(0, r.length - e); s < r.length; s++) {
      let o = r[s];
      if (!o || o.is_system || typeof o.mes != "string") continue;
      i.push({
        id: s,
        role: o.is_user ? "user" : "assistant",
        text: o.mes,
        stat: o.variables?.[o.swipe_id ?? 0]?.stat_data
      });
    }
    return i;
  }
  let n = J("getChatMessages"), a = J("getLastMessageId");
  if (!n || !a) return [];
  try {
    let i = a();
    return n(`${Math.max(0, i - e + 1)}-${i}`)
      .filter(s => s.role !== "system")
      .map(s => ({
        id: s.message_id,
        role: s.role,
        text: s.message ?? "",
        stat: s.data?.stat_data
      }));
  } catch {
    return [];
  }
}

function Y() {
  let e = J("getVariables");
  if (e) try {
    let r = e({ type: "message", message_id: "latest" });
    if (r?.stat_data) return r.stat_data;
  } catch {}
  let t = Me()?.chat;
  if (Array.isArray(t)) {
    for (let r = t.length - 1; r >= 0; r--) {
      let n = t[r], a = n?.variables?.[n.swipe_id ?? 0];
      if (a?.stat_data) return a.stat_data;
    }
  }
  return {};
}

function nt() {
  try {
    return S.document.querySelector("#send_textarea");
  } catch {
    return null;
  }
}

function X(e, t) {
  let r = nt();
  if (!r) return !1;
  let n = r.value.trim(), a;
  t && t.test(n) ? a = n.replace(t, e) : a = n ? `${e}\n${n}` : e;
  r.value = a;
  r.dispatchEvent(new Event("input", { bubbles: !0 }));
  return !0;
}

function z(e, t = "info") {
  (globalThis.toastr ?? S.toastr)?.[t]?.(e);
}

function j() {
  try {
    let e = S.document.getElementById("mes_stop");
    return !!e && S.getComputedStyle(e).display !== "none";
  } catch {
    return !1;
  }
}

async function Z(e, { core: t = "Cốt Lõi Don Quixote", speaker: r = "Don Quixote", redraw: n = !0 } = {}) {
  let a = S.Mvu;
  if (!a?.getMvuData || !a?.replaceMvuData) return { error: "Không tìm thấy MVU, không thể ghi biến" };
  if (j()) return { error: "Hồi đáp đang được tạo, hãy đợi viết xong rồi thao tác" };
  let i = { type: "message", message_id: "latest" }, s;
  try {
    s = JSON.parse(JSON.stringify(a.getMvuData(i) ?? {}));
  } catch (d) {
    return console.error(`[${t}] Đọc biến thất bại:`, d), { error: "Đọc biến thất bại" };
  }
  if (!s.stat_data || typeof s.stat_data != "object" || !("protagonist" in s.stat_data)) {
    return { error: `Tầng tin nhắn mới nhất chưa có biến, hãy đợi ${r} hồi đáp xong rồi thao tác` };
  }
  let o = e(s.stat_data);
  if (o.error) return o;
  s.stat_data = o.stat;
  try {
    await a.replaceMvuData(s, i);
  } catch (d) {
    return console.error(`[${t}] Ghi biến thất bại:`, d), { error: "Ghi biến thất bại" };
  }
  try {
    await S.SillyTavern?.getContext?.()?.saveChat?.();
  } catch (d) {
    console.warn(`[${t}] Lưu trò chuyện tạm thất bại, sẽ được lưu ở lần gửi kế tiếp:`, d);
  }
  if (n) try {
    let d = S.TavernHelper, p = d?.getLastMessageId?.();
    typeof p == "number" && p >= 0 && await d.refreshOneMessage?.(p);
  } catch (d) {
    console.warn(`[${t}] Vẽ lại tin nhắn thất bại:`, d);
  }
  return { done: o.done };
}

var re = ".custom-qxe", ne = ".custom-qxd", at = ".custom-qx", ot = "Ôn Hòa";
var _e = { core: "Cốt Lõi Don Quixote", speaker: "Don Quixote", redraw: !1 };
var ee = "qx-streaming", Ie = "quixote-core-streaming";
var M = `body.${ee} #chat .mes.last_mes [class*="custom-qx"]`;
var st = `${[M, `${M} *`, `${M}::before`, `${M}::after`, `${M} *::before`, `${M} *::after`].join(",")}{animation:none!important;transition:none!important}`;
var De = e => {
  let t = e.closest(".mes")?.getAttribute("mesid");
  return t == null ? null : Number(t);
};
var P = (e, t) => e.querySelector(t)?.textContent.trim() ?? "";

function je(e) {
  let t = De(e);
  if (t == null) return null;
  let r = [...e.closest(".mes").querySelectorAll(re)].indexOf(e);
  if (!e.dataset.qxModel) {
    let rawGrade = e.dataset.grade || P(e, ".custom-qxe-grade");
    e.dataset.qxModel = normGrade(rawGrade);
  }
  let n = e.dataset.qxModel;
  return {
    key: `${t}-${r}`,
    floor: t,
    deed: { grade: n, title: P(e, ".custom-qxe-title"), story: P(e, ".custom-qxe-story") }
  };
}

function it(e, t) {
  let grade = normGrade(t);
  e.dataset.grade = grade;
  te(e.querySelector(".custom-qxe-grade"), grade);
}

function Fe(e, t) {
  let r = De(e);
  if (r == null) return "past";
  let n = [...e.closest(".mes").querySelectorAll(ne)];
  if (n[n.length - 1] !== e) return "past";
  let a = t[t.length - 1];
  if (a && a.id === r && a.role === "assistant") return "active";
  let i = t.find(s => s.id > r);
  return i?.role === "user" && Se(i.text) && !t.some(o => o.id > r && o.id < i.id) ? "charged" : "past";
}

var te = (e, t) => { e && e.textContent !== t && (e.textContent = t); };
var lt = (e, t) => { e && e.title !== t && (e.title = t); };

function Le(e) {
  let t = e.querySelectorAll(`#chat ${re}`),
    r = e.querySelectorAll(`#chat ${ne}`);
  if (!t.length && !r.length) return;
  if (t.length) {
    let n = Y(), a = D(), i = new Map(T(n).map((s, o) => [s.key, o + 1]));
    for (let s of t) {
      let o = je(s);
      if (!o) continue;
      let d = L(n, o.key, o.deed.title), p = d ? null : N(n, o.deed, o.floor, a);
      it(s, d ? String(d.grade) : p.grade);
      s.classList.toggle("custom-qxe-got", !!d);
      s.classList.toggle("custom-qxe-wait", !!p && !p.allowed);
      te(s.querySelector(".custom-qxe-no"), d ? Ee(i.get(o.key) ?? 1) : "Chương mới");
      let f = s.querySelector(".custom-qxe-take");
      te(f, d ? "Đã Nạp Truyền Kỳ" : p.allowed ? "Nạp Vào Truyền Kỳ" : `Hồi chiêu Nghĩa Cử · ${p.wait} lượt`);
      let u = "Ghi chương này vào Sách Truyền Kỳ để nhận Vinh Dự";
      d
        ? u = "Nhấn thêm lần nữa để rút lại chương này"
        : p.allowed
          ? p.downgraded
            ? u = "Không phải thệ ước cũng không phải mạo hiểm cuồng tưởng thành thật, sau khi nạp sẽ tính là Nghĩa Cử"
            : p.source === "Thệ Ước" && (u = `Sau khi nạp, ${p.vow.weight}「${p.vow.target}」sẽ được tính là đã hoàn thành`)
          : u = `Nghĩa Cử cứ mỗi ${c.deedGap} lượt chỉ được nạp tối đa một chương`;
      lt(f, u);
    }
  }
  if (r.length) {
    let n = D();
    for (let a of r) {
      let i = Fe(a, n);
      a.classList.toggle("custom-qxd-past", i === "past");
      a.classList.toggle("custom-qxd-charged", i === "charged");
    }
  }
}

function Ne(e) {
  let t = !1;
  let r = async (g, m, E) => {
    if (t) return;
    t = !0;
    g?.classList.add("custom-qxe-busy");
    try {
      let w = await Z(m, _e);
      z(w.error ?? w.done, w.error ? "warning" : "success");
      w.error || E?.();
    } finally {
      t = !1;
      g?.classList.remove("custom-qxe-busy");
      Le(e);
    }
  };
  let n = g => {
    let m = g.closest(re), E = m && je(m);
    if (!E) return;
    let { key: w, deed: G } = E, F = null;
    r(m, R => {
      if (L(R, w, G.title)) return Te(R, w, G.title);
      let W = Ae(R, G, w, { messages: D() });
      W.rankUp && (F = I(W.stat).rank.name);
      return W;
    }, () => {
      F && X($e(F), ve) && z(`Thăng tiến thành「${F}」！Khi gửi tin nhắn, Don Quixote sẽ phong tước cho bạn`, "info");
    });
  };
  let a = g => {
    let m = g.closest(ne);
    if (!m) return;
    if (Fe(m, D()) !== "active") {
      z("Cơn cuồng tưởng này đã qua đi, hãy đợi Don Quixote nhìn thấy gã khổng lồ tiếp theo", "warning");
      return;
    }
    let E = P(m, ".custom-qxd-real s"), w = P(m, ".custom-qxd-fancy b");
    if (!X(we(E, w), ke)) {
      z("Không tìm thấy ô nhập liệu của SillyTavern", "warning");
      return;
    }
    z("Phiếu xung phong đã được ghi vào ô nhập liệu, bạn có thể viết tiếp cách mình lao lên rồi gửi đi", "success");
  };
  let i = g => {
    let m = g.target?.closest?.(".custom-qxe-take"), E = g.target?.closest?.(".custom-qxd-go");
    if (!m && !E) return;
    g.preventDefault();
    g.stopPropagation();
    m ? n(m) : a(E);
  };
  e.addEventListener("click", i, !0);
  e.getElementById(Ie)?.remove();
  let s = e.createElement("style");
  s.id = Ie;
  s.textContent = st;
  e.head.append(s);
  let o = 0,
    d = () => { clearInterval(o); o = 0; e.body.classList.remove(ee); },
    p = () => {
      j() && (e.body.classList.add(ee), o || (o = setInterval(() => { j() || d(); }, 300)));
    };
  let f = "", u = "",
    x = () => {
      if (t || j()) return;
      let g = O(Y());
      if (g?.state === "open" && g.done && u !== g.task) {
        u = g.task;
        z(`${g.weight}「${g.target}」đã hoàn thành! Hãy nhấn vào thẻ công tích hoặc vào trang Thệ Ước trong Sách Truyền Kỳ để nạp vào truyền kỳ`, "success");
        return;
      }
      if (!g || g.state !== "failed" || f === g.task) return;
      f = g.task;
      Z(Oe, _e).then(m => { m.error || z(m.done, "warning"); });
    };
  let k = 0,
    h = () => {
      k || (k = setTimeout(() => {
        k = 0;
        try { Le(e); x(); } catch (g) { console.warn("[Cốt Lõi Don Quixote] Gắn thẻ giao diện thất bại:", g); }
      }, 120));
    };
  let v = e.getElementById("chat") ?? e.body,
    b = new MutationObserver(() => { p(); h(); });
  b.observe(v, { childList: !0, subtree: !0 });
  p();
  h();
  return {
    refresh: h,
    stop: () => {
      b.disconnect();
      clearTimeout(k);
      d();
      s.remove();
      e.removeEventListener("click", i, !0);
    }
  };
}

var Pe = "quixote-core-book",
  pt = "position:fixed;inset:0;width:100%;height:100vh;height:100dvh;border:0;margin:0;padding:0;z-index:9990;background:transparent;color-scheme:normal;display:none";

function dt() {
  try {
    return window.parent && window.parent !== window ? window.parent : window;
  } catch {
    return window;
  }
}

function ct(e) {
  return `<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IM+Fell+English:ital@0;1&family=Lora:ital,wght@0,500;0,600;0,700;1,500&display=swap">
<style>${ae}</style></head><body><script>window.QUIXOTE_ASSET_BASE=${JSON.stringify(e).replace(/</g, "\\u003c")};<\/script><script>${oe}<\/script></body></html>`;
}

var q = null;

function Mt({ base: e = "." } = {}) {
  if (q) return q.api;
  let t = dt(), r = t.document;
  try { t.QuixoteCore?.stop?.(); } catch {}
  r.getElementById(Pe)?.remove();
  let n = null, a = null, i = null,
    s = () => a || (
      n = r.createElement("iframe"),
      n.id = Pe,
      n.title = "Sách Truyền Kỳ",
      n.style.cssText = pt,
      a = new Promise((h, v) => {
        n.addEventListener("load", () => {
          let b = n.contentWindow?.quixoteBook;
          if (!b) return v(new Error("Sách Truyền Kỳ chưa khởi động"));
          b.onClose = o;
          h(b);
        }, { once: !0 });
      }),
      n.srcdoc = ct(e),
      r.body.append(n),
      a
    ),
    o = () => {
      if (!n) return;
      n.style.display = "none";
      u.refresh();
      try { i?.focus?.({ preventScroll: !0 }); } catch {}
    },
    d = async h => {
      try {
        let v = await s();
        if (q?.api !== k) return !1;
        i = r.activeElement;
        n.style.display = "block";
        v.open(h ?? void 0);
        n.focus();
        n.contentWindow.focus();
        return !0;
      } catch (v) {
        console.error("[Cốt Lõi Don Quixote] Mở Sách Truyền Kỳ thất bại:", v);
        t.toastr?.error?.("Không thể mở Sách Truyền Kỳ, hãy tải lại trang và thử lại");
        a = null;
        n?.remove();
        n = null;
        return !1;
      }
    },
    p = () => {
      try { n?.contentWindow?.quixoteBook?.close(); } catch {}
      o();
    },
    f = h => {
      h.target?.closest?.(".custom-qx-open") && (h.preventDefault(), d());
    };
  r.addEventListener("click", f);
  let u = Ne(r), x = [u.stop];
  try {
    let h = globalThis.tavern_events?.CHAT_CHANGED,
      v = h && typeof globalThis.eventOn == "function" ? globalThis.eventOn(h, p) : null;
    v?.stop && x.push(() => v.stop());
  } catch {}
  let k = { open: d, close: p, stop: ut };
  q = { api: k, frame: () => n, stops: x, onChatClick: f, doc: r, win: t };
  t.QuixoteCore = k;
  return k;
}

function ut() {
  if (!q) return;
  let { api: e, frame: t, stops: r, onChatClick: n, doc: a, win: i } = q;
  q = null;
  for (let s of r) s();
  a.removeEventListener("click", n);
  t()?.remove();
  try { i.QuixoteCore === e && delete i.QuixoteCore; } catch {}
}

export { Mt as start, ut as stop };
