import{U as e,W as t,nt as n,t as r}from"./chunks/framework.CN08nN1R.js";var i=JSON.parse(`{"title":"Starship","description":"","frontmatter":{},"headers":[{"level":2,"title":"Current Prompt","slug":"current-prompt","link":"#current-prompt","children":[]},{"level":2,"title":"Colours","slug":"colours","link":"#colours","children":[{"level":3,"title":"Random colours","slug":"random-colours","link":"#random-colours","children":[]}]},{"level":2,"title":"Nerd Fonts","slug":"nerd-fonts","link":"#nerd-fonts","children":[]}],"relativePath":"home/dot_config/starship.md","filePath":"home/dot_config/starship.md"}`),a={name:`home/dot_config/starship.md`};function o(r,i,a,o,s,c){return n(),e(`div`,null,[...i[0]||=[t(`<h1 id="starship" tabindex="-1">Starship <a class="header-anchor" href="#starship" aria-label="Permalink to “Starship”">​</a></h1><p>Cross-Shell prompt</p><p><a href="https://starship.rs/config/" target="_blank" rel="noreferrer">Starship Configuration</a></p><p>Cleaning up starship.toml and moving it here.</p><h2 id="current-prompt" tabindex="-1">Current Prompt <a class="header-anchor" href="#current-prompt" aria-label="Permalink to “Current Prompt”">​</a></h2><p>This is how my current prompt is structured.</p><div class="language-sh" dir="ltr"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang">sh</span><pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e;" tabindex="0" dir="ltr"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"></span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> starship</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> explain</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">Here</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">&#39;s a breakdown of your prompt:</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">&quot; &quot; (&lt;1ms)        -  A character (usually an arrow) beside where the text is entered in your terminal</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">&quot; ~ &quot; (3ms)         -  The current working directory</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">&quot; 󰣇 &quot; (9ms)         -  The current operating system</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">&quot; 󱆃 &quot; (&lt;1ms)        -  The currently used shell indicator</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">&quot;  13:57 &quot; (&lt;1ms)  -  The current local time</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"># Complete structure</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">╭─ $shell  $os  $directory  $git_branch  $nodejs  $mise  $jobs  $cmd_duration  $time </span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">╰─</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"># Continuation Prompt</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">&quot; &quot;</span></span></code></pre></div><h2 id="colours" tabindex="-1">Colours <a class="header-anchor" href="#colours" aria-label="Permalink to “Colours”">​</a></h2><div class="language-sh" dir="ltr"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang">sh</span><pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e;" tabindex="0" dir="ltr"><code><span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;"># Shell:        [╭─](fg:#9a348e bg:#2b2d36)\\   # First on first line (to the left)</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;"># Os:           [](fg:#9a348e bg:#da627d)\\</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;"># Directory     [](fg:#da627d bg:#bd93f9)\\</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;"># Git:          [](fg:#bd93f9 bg:#86bbd8)\\</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;"># Lang:         [](fg:#86bbd8 bg:#ff79c6)\\</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;"># mise:         [](fg:#ff79c6 bg:#06969a)\\</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;"># Jobs:         [](fg:#06969a bg:#33658a)\\</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;"># Cmd Duration: [](fg:#33658a bg:#fca17d)\\</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;"># Time:         [](fg:#fca17d bg:#50fa7b)\\     # Last on first line (to the right)</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;"># Line Break:   [](fg:#50fa7b bg:#2b2d36)\\</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;"># Character:    [╰─](fg:#9a348e bg:#2b2d36)\\    # First on second line</span></span></code></pre></div><h3 id="random-colours" tabindex="-1">Random colours <a class="header-anchor" href="#random-colours" aria-label="Permalink to “Random colours”">​</a></h3><p>I dont know why, but i found them in starship.toml.</p><div class="language-sh" dir="ltr"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang">sh</span><pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e;" tabindex="0" dir="ltr"><code><span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;"># #da627d</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;"># #fca17d</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;"># #86bbd8</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;"># #ff79c6</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;"># #06969a</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;"># #33658a</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;"># #bd93f9</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;"># #50fa7b</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;"># #644ac9</span></span></code></pre></div><h2 id="nerd-fonts" tabindex="-1">Nerd Fonts <a class="header-anchor" href="#nerd-fonts" aria-label="Permalink to “Nerd Fonts”">​</a></h2><p><a href="https://www.nerdfonts.com/cheat-sheet" target="_blank" rel="noreferrer">Useful Nerd Fonts</a> and normal characters.</p><div class="language-sh" dir="ltr"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang">sh</span><pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e;" tabindex="0" dir="ltr"><code><span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;"># Normal characters</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;"># ━━━━━━━━━━━━━━━━━</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">#   «‹«‹»›»› ╌╍┅╺╸╺╾╼╾╼┉┈┄­  ─╶╶╴—‐―‑– ▁▂▃▄▅▆▇█ ▉▊▋▌▍▍▎▏▐ ░▒▓ ␩␨␧</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">#   ┌─┐  ┎┒    ╭╮           ╒═╕</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">#   │ │┍┑┖┚┏┓╔╗╰╯ ├─┴─┼─┬─┤ ╘═╛   ╲ ╱ ▛▜ ╓╼╾╖</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">#   └─┘┕┙  ┗┛╚╝                    ╳  ▌▐ ╙╼╾╜</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">#                                 ╱ ╲ ▙▟</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">#           | ═ ║</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;"># nf-extra</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">#        </span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">#</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;"># Fun from nf-fa, nf-md</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">#   󱎃   󰯉  ⬬ 󰳳</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">#</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;"># nf-md-format-align     | nf-fa-align</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">#   󰉣 󰉡 󰉢 󰉠 󰉣󰉢 󰉣󰉡󰉢 󰉢󰉠󰉣 󰉠󰉠󰉠 |         </span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">#</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;"># nf-ple shapes</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">#                   </span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">#</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;"># nf-ple flame | pixel | ice</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">#              |                |          |</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">#</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;"># nf-ple honey | lego</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">#                |            </span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">#</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;"># nf-ple</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">#   </span></span></code></pre></div>`,15)]])}var s=r(a,[[`render`,o]]);export{i as __pageData,s as default};