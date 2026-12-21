import{U as e,W as t,nt as n,t as r}from"./chunks/framework.CN08nN1R.js";var i=JSON.parse(`{"title":"freeze","description":"","frontmatter":{},"headers":[{"level":2,"title":"Help","slug":"help","link":"#help","children":[]}],"relativePath":"docs/Commands/freeze.md","filePath":"docs/Commands/freeze.md"}`),a={name:`docs/Commands/freeze.md`};function o(r,i,a,o,s,c){return n(),e(`div`,null,[...i[0]||=[t(`<h1 id="freeze" tabindex="-1">freeze <a class="header-anchor" href="#freeze" aria-label="Permalink to “freeze”">​</a></h1><h2 id="help" tabindex="-1">Help <a class="header-anchor" href="#help" aria-label="Permalink to “Help”">​</a></h2><div class="language-sh" dir="ltr"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang">sh</span><pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e;" tabindex="0" dir="ltr"><code><span class="line"></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">  Generate</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> images</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> of</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> code</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> and</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> terminal</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> output.</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> 📸</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">  USAGE</span></span>
<span class="line"></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">     freeze</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> main.go</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> [-o </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">code.svg]</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> [--flags]</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">     freeze</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;"> --execute</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> &quot;ls -la&quot;</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> [--flags]</span></span>
<span class="line"></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">     -i</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;"> --interactive</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">       Use</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> an</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> interactive</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> form</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> for</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> configuration</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> options.</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">  SETTINGS</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">     -v</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;"> --version</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">           Display</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> Freeze&#39;s version.</span></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">     -c --config            Base configuration file or template.</span></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">     -l --language          Language of code file.</span></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">     -t --theme             Theme to use for syntax highlighting.</span></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">     -w --wrap              Wrap lines at a specific width.</span></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">     -o --output            Output location for .svg\x1B[38;5;243m, .png\x1B[38;5;243m, or .webp\x1B[38;5;243m.</span></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">     -x --execute           Capture output of command execution.</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">  CUSTOMIZATION</span></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">     -b --background        Apply a background fill.</span></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">     -m --margin            Apply margin to the window.</span></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">     -p --padding           Apply padding to the code.</span></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">        --window            Display window controls.</span></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">     -W --width             Width of terminal window.</span></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">     -H --height            Height of terminal window.</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">     -r --border.radius     Corner radius of window.</span></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">        --border.width      Border width thickness.</span></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">        --border.color      Border color.</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">        --shadow.blur       Shadow Gaussian Blur.</span></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">        --shadow.x          Shadow offset x\x1B[38;5;243m coordinate.</span></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">        --shadow.y          Shadow offset y\x1B[38;5;243m coordinate.</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">        --font.family       Font family to use for code.</span></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">        --font.file         Font file to embed.</span></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">        --font.size         Font size to use for code.</span></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">        --font.ligatures    Use ligatures in the font.</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">        --line-height       Line height relative to font size.</span></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">        --lines             Lines to capture (start,end).</span></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">        --show-line-numbers</span></span></code></pre></div>`,3)]])}var s=r(a,[[`render`,o]]);export{i as __pageData,s as default};