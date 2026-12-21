import{U as e,W as t,nt as n,t as r}from"./chunks/framework.CDMmx2ED.js";var i=JSON.parse(`{"title":"pageres","description":"","frontmatter":{},"headers":[{"level":2,"title":"Help","slug":"help","link":"#help","children":[]}],"relativePath":"docs/Commands/pageres.md","filePath":"docs/Commands/pageres.md"}`),a={name:`docs/Commands/pageres.md`};function o(r,i,a,o,s,c){return n(),e(`div`,null,[...i[0]||=[t(`<h1 id="pageres" tabindex="-1">pageres <a class="header-anchor" href="#pageres" aria-label="Permalink to “pageres”">​</a></h1><h2 id="help" tabindex="-1">Help <a class="header-anchor" href="#help" aria-label="Permalink to “Help”">​</a></h2><div class="language-sh" dir="ltr"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang">sh</span><pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e;" tabindex="0" dir="ltr"><code><span class="line"></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">  Capture</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> website</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> screenshots</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">  Specify</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> urls</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> and</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> screen</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> resolutions</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> as</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> arguments.</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> Order</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> doesn&#39;t matter.</span></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">  Group arguments with [ ]. Options defined inside a group will override the outer ones.</span></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">  Screenshots are saved in the current directory.</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">  Usage</span></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">    $ pageres &lt;url&gt; &lt;resolution&gt;</span></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">    $ pageres [ &lt;url&gt; &lt;resolution&gt; ] [ &lt;url&gt; &lt;resolution&gt; ]</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">  Examples</span></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">    $ pageres https://sindresorhus.com https://example.com 1366x768 1600x900</span></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">    $ pageres https://sindresorhus.com https://example.com 1366x768 1600x900 --overwrite</span></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">    $ pageres [ https://example.com 1366x768 1600x900 --no-crop ] [ https://sindresorhus.com 1024x768 480x320 ] --crop</span></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">    $ pageres https://sindresorhus.com 1024x768 --filename=&#39;</span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">&lt;</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">%=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> date</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> %</span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">&gt;</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> -</span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;"> &lt;</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">%=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> url</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> %</span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">&gt;</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">&#39;</span></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">    $ pageres https://example.com 1366x768 --selector=&#39;.page-header&#39;</span></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">    $ pageres unicorn.html 1366x768</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">  Options</span></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">    --verbose, -v            Verbose output</span></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">    --crop, -c               Crop to the set height</span></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">    --delay=&lt;seconds&gt;, -d    Delay screenshot capture</span></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">    --filename=&lt;template&gt;    Custom filename</span></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">    --overwrite              Overwrite file if it exists</span></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">    --selector=&lt;element&gt;     Capture DOM element</span></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">    --hide=&lt;element&gt;         Hide DOM element (Can be set multiple times)</span></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">    --cookie=&lt;cookie&gt;        Browser cookie (Can be set multiple times)</span></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">    --header=&lt;string&gt;        Custom HTTP request header (Can be set multiple times)</span></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">    --username=&lt;username&gt;    Username for HTTP auth</span></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">    --password=&lt;password&gt;    Password for HTTP auth</span></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">    --scale=&lt;number&gt;         Scale webpage</span></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">    --format=&lt;string&gt;        Image format</span></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">    --css=&lt;string&gt;           Apply custom CSS</span></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">    --darkMode               Emulate preference of dark color scheme</span></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">    --transparent            Set transparent background</span></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">    --clickElement=&lt;element&gt; Click DOM element before screenshot</span></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">    --timeout=&lt;seconds&gt;      Request timeout in seconds</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">  &lt;url&gt; can also be a local file path</span></span></code></pre></div>`,3)]])}var s=r(a,[[`render`,o]]);export{i as __pageData,s as default};