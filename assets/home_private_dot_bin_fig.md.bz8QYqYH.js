import{U as e,W as t,nt as n,t as r}from"./chunks/framework.CDMmx2ED.js";var i=JSON.parse(`{"title":"fig","description":"","frontmatter":{},"headers":[{"level":2,"title":"Demo","slug":"demo","link":"#demo","children":[]},{"level":2,"title":"Command","slug":"command","link":"#command","children":[]},{"level":2,"title":"Files and Font Formats","slug":"files-and-font-formats","link":"#files-and-font-formats","children":[]},{"level":2,"title":"Software","slug":"software","link":"#software","children":[{"level":3,"title":"Scripts","slug":"scripts","link":"#scripts","children":[{"level":4,"title":"figlist","slug":"figlist","link":"#figlist","children":[]},{"level":4,"title":"showfigfonts","slug":"showfigfonts","link":"#showfigfonts","children":[]},{"level":4,"title":"chkfont","slug":"chkfont","link":"#chkfont","children":[]},{"level":4,"title":"figmagic","slug":"figmagic","link":"#figmagic","children":[]}]}]},{"level":2,"title":"Thanks to Figlet","slug":"thanks-to-figlet","link":"#thanks-to-figlet","children":[]},{"level":2,"title":"Other fun things","slug":"other-fun-things","link":"#other-fun-things","children":[{"level":3,"title":"Chess","slug":"chess","link":"#chess","children":[]},{"level":3,"title":"eftiwall","slug":"eftiwall","link":"#eftiwall","children":[]}]}],"relativePath":"home/private_dot_bin/fig.md","filePath":"home/private_dot_bin/fig.md"}`),a={name:`home/private_dot_bin/fig.md`};function o(r,i,a,o,s,c){return n(),e(`div`,null,[...i[0]||=[t(`<h1 id="fig" tabindex="-1">fig <a class="header-anchor" href="#fig" aria-label="Permalink to “fig”">​</a></h1><p>fig is a FIGlet wrapper, with some functionality added.</p><p>FIGlet stands for &quot;Frank, Ian and Glenn&#39;s LETters&quot;.</p><p>FIGlet prints its input using large characters a.k.a FIGcharacters. Made up of ordinary screen characters a.k.a sub-characters.</p><p>Source:</p><ul><li><a href="https://www.figlet.org/" target="_blank" rel="noreferrer">figlet org</a></li><li><a href="https://github.com/cmatsuoka/figlet" target="_blank" rel="noreferrer">cmatsuoka/figlet</a></li><li><a href="http://caca.zoy.org/wiki/toilet" target="_blank" rel="noreferrer">The TOIlet project</a></li></ul><p>Everything you ever whanted to know about FIGlets: <a href="https://github.com/cmatsuoka/figlet/blob/master/figfont.txt" target="_blank" rel="noreferrer">figfont.txt</a></p><h2 id="demo" tabindex="-1">Demo <a class="header-anchor" href="#demo" aria-label="Permalink to “Demo”">​</a></h2><p>Are you interested to see what it lokslike then <a href="./fig-all-fonts">here are all fonts spelling the word dot</a></p><h2 id="command" tabindex="-1">Command <a class="header-anchor" href="#command" aria-label="Permalink to “Command”">​</a></h2><div class="language-sh" dir="ltr"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang">sh</span><pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e;" tabindex="0" dir="ltr"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">Version:</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> 2.2.5,</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> date:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;"> 31</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> May</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;"> 2012</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">Usage:</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> figlet</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> [ </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;">-cklnoprstvxDELNRSWX</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> ]</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> [ </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;">-d</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> fontdirectory</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> ]</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">              [ </span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">-f</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> fontfile ] [ -m smushmode ] [ </span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">-w</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> outputwidth ]</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">              [ -C controlfile ] [ -I infocode ] [ message ]</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;"># Big letter is usually inverse to small letter</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">[ -cklnoprstvxDELNRSWX ]</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">  -A</span><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">                # Read input from stdin</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">  -k</span><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">                # Kerning (default for most fonts).</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">  -o</span><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">                # No smushing (overlap only).</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">  -s,S</span><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">              # Smushing, Force smushing</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">  -v</span><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">                # Prints version</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">  -h</span><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">                # Print help</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">  # Controls outputwidth</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">  -t</span><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">                # Sets the outputwidth to the terminal width.</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">  -w</span><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">                # Output width (default 80)</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">  -W</span><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">                # No width handling (no smushing, no kerning).</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">  # Controls how FIGlet handles newlines.</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">  -p</span><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">                # Puts FIGlet into paragraph mode</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">  -n</span><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">                # (default) every newline is a line break.</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">  # Handle the justification of FIGlet output.</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">  -c</span><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">                # Centre justification.</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">  -l</span><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">                # Left justification</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">  -r</span><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">                # Right justification.</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">  -x</span><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">                # Default justification.</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">  # Controls whether FIGlet prints left-to-right or right-to-left.</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">  -L</span><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">                # Selects left-to-right printing.</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">  -R</span><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">                # Selects right-to-left printing.</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">  -X</span><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">                # Default text direction</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">[ </span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">-d</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> fontdir ]      </span><span style="--shiki-light:#62687b;--shiki-dark:#818e99;"># Font directory path.</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">[ </span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">-f</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> fontfile ]     </span><span style="--shiki-light:#62687b;--shiki-dark:#818e99;"># Font name (without .flf/.tlf suffix).</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">[ -m layoutmode ]   </span><span style="--shiki-light:#62687b;--shiki-dark:#818e99;"># Specifies an explicit layoutmode between 1 and 63.</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">[ </span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">-w</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> outputwidth ]  </span><span style="--shiki-light:#62687b;--shiki-dark:#818e99;"># (default: 80) The screen width FIGlet assumes.</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">[ -C Controlfile ]  </span><span style="--shiki-light:#62687b;--shiki-dark:#818e99;"># Control file (.flc) for character mapping.</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">[ -I Infocode ]     </span><span style="--shiki-light:#62687b;--shiki-dark:#818e99;"># Display info (0=usage, 1=version, 2=fontdir, 3=font, 4=width, 5=formats)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">[ -D Deutsch On ]   </span><span style="--shiki-light:#62687b;--shiki-dark:#818e99;"># Switches to the German (ISO 646-DE) character set.</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">[ -E Deutsch Off ]  </span><span style="--shiki-light:#62687b;--shiki-dark:#818e99;"># Turns off -D processing.</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">[ message ]         </span><span style="--shiki-light:#62687b;--shiki-dark:#818e99;"># Message to display in FIGlets</span></span></code></pre></div><h2 id="files-and-font-formats" tabindex="-1">Files and Font Formats <a class="header-anchor" href="#files-and-font-formats" aria-label="Permalink to “Files and Font Formats”">​</a></h2><table tabindex="0"><thead><tr><th>Name</th><th>Ext</th><th>Format</th></tr></thead><tbody><tr><td>FIGlet font file</td><td><code>*.flf</code></td><td><code>flf2</code> FIGfont V2</td></tr><tr><td>FIGlet control file</td><td><code>*.flc</code></td><td></td></tr><tr><td>TOIlet</td><td><code>*.tlf</code></td><td><code>tlf2</code></td></tr></tbody></table><h2 id="software" tabindex="-1">Software <a class="header-anchor" href="#software" aria-label="Permalink to “Software”">​</a></h2><p>The current version of FIGlet is 2.2.5 (May 2012) When using figlet raw, you can write and end/exit with <code>EOF</code> or <code>CTRL + D</code></p><h3 id="scripts" tabindex="-1">Scripts <a class="header-anchor" href="#scripts" aria-label="Permalink to “Scripts”">​</a></h3><h4 id="figlist" tabindex="-1">figlist <a class="header-anchor" href="#figlist" aria-label="Permalink to “figlist”">​</a></h4><p>Script that lists available fonts and control files. Usage: <code>figlist [ -d directory ]</code></p><h4 id="showfigfonts" tabindex="-1">showfigfonts <a class="header-anchor" href="#showfigfonts" aria-label="Permalink to “showfigfonts”">​</a></h4><p>Script that gives a sample of each available font. Usage: <code>showfigfonts [ -d directory ] [ word ]</code></p><h4 id="chkfont" tabindex="-1">chkfont <a class="header-anchor" href="#chkfont" aria-label="Permalink to “chkfont”">​</a></h4><p>Checks figlet 2.0/2.1 font files for format errors. Usage: chkfont fontfile</p><p>It gives a lot of errors, but the FIGlet works.</p><h4 id="figmagic" tabindex="-1">figmagic <a class="header-anchor" href="#figmagic" aria-label="Permalink to “figmagic”">​</a></h4><p>Enable the file command to report on FIGlet fonts and controlfiles.</p><h2 id="thanks-to-figlet" tabindex="-1">Thanks to Figlet <a class="header-anchor" href="#thanks-to-figlet" aria-label="Permalink to “Thanks to Figlet”">​</a></h2><div class="language-txt" dir="ltr"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang">txt</span><pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e;" tabindex="0" dir="ltr"><code><span class="line"><span> _____ _____ _____ __      __       _____ _____ _____</span></span>
<span class="line"><span>|   __|     |   __|  |____|  |_    |   __|  _  |     | This FIGlet FAQ is</span></span>
<span class="line"><span>|   __|-   -|  |  |  | - _|   _|   |   __|     |  |  | posted once a month</span></span>
<span class="line"><span>|__|  |_____|_____|__|____|__|     |__|  |__|__|__  _| on figlet@figlet.org</span></span>
<span class="line"><span>  info@figlet.org        http://www.figlet.org/   |__|   [FIGlet FAQ v0.91]</span></span>
<span class="line"><span></span></span>
<span class="line"><span>===========================================================================</span></span>
<span class="line"><span>The latest version of FIGlet is 2.2.5 and can be downloaded from</span></span>
<span class="line"><span>ftp://ftp.figlet.org/pub/figlet/program</span></span>
<span class="line"><span>===========================================================================</span></span></code></pre></div><h2 id="other-fun-things" tabindex="-1">Other fun things <a class="header-anchor" href="#other-fun-things" aria-label="Permalink to “Other fun things”">​</a></h2><h3 id="chess" tabindex="-1">Chess <a class="header-anchor" href="#chess" aria-label="Permalink to “Chess”">​</a></h3><div class="language-text" dir="ltr"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e;" tabindex="0" dir="ltr"><code><span class="line"><span>     _ _                          __                 __           __</span></span>
<span class="line"><span>    | U |_      || _     _  _   _/ _||()_|| _ _  _  / _|   _ ||  |o )</span></span>
<span class="line"><span>    |   /o\\\\VV7 | ]o\\ |U(c&#39;/o\\ /o\\ ]| ]//| Xo(c&#39;(c&#39; | ]o\\|/ \\| ]  //</span></span>
<span class="line"><span>    |_n_\\_/ VV  L|\\_/ \\_X_)\\(  \\(L| L|L\\\\Ln\\(\\_)\\_) L|\\_/L_n|L|</span></span>
<span class="line"><span>==================================================================()============</span></span>
<span class="line"><span></span></span>
<span class="line"><span>             On White square             On Black square</span></span>
<span class="line"><span>             White       Black           White       Black</span></span>
<span class="line"><span></span></span>
<span class="line"><span>Pawn          P           O               p           o</span></span>
<span class="line"><span>Rook          R           T               r           t</span></span>
<span class="line"><span>Knight        C           V               c           v</span></span>
<span class="line"><span>Bishop        B           N               b           n</span></span>
<span class="line"><span>King          K           L               k           l</span></span>
<span class="line"><span>Queen         Q           W               q           w</span></span>
<span class="line"><span>Empty sq.     (           )</span></span>
<span class="line"><span></span></span>
<span class="line"><span>Whole line    Y           y     .............................(empty squares)</span></span>
<span class="line"><span>Pieces line   A           a</span></span>
<span class="line"><span>Pawns line    Z           z</span></span>
<span class="line"><span></span></span>
<span class="line"><span>Numbering :  1 2 3 4 5 6 7 8  for the corresponding numbers</span></span>
<span class="line"><span>                    0         for the letters line</span></span>
<span class="line"><span></span></span>
<span class="line"><span>For a complete board, type in :</span></span>
<span class="line"><span>  08a7z6y5Y4y3Y2Z1A (with numbering)</span></span>
<span class="line"><span>  azyYyYZA (without !)</span></span>
<span class="line"><span></span></span>
<span class="line"><span>If you really don&#39;t like the &#39;#&#39; character for black squares, just pipe the</span></span>
<span class="line"><span> Figlet output to &#39;tr&#39;. The &#39;:&#39; character gives good results...</span></span>
<span class="line"><span></span></span>
<span class="line"><span>   \`echo 08a7z6y5Y4y3Y2Z1A | figlet -f eftichess | tr # :\`</span></span>
<span class="line"><span>   This worked for me: \`echo 08a7z6y5Y4y3Y2Z1A | figlet -f eftichess\`</span></span>
<span class="line"><span></span></span>
<span class="line"><span></span></span>
<span class="line"><span></span></span>
<span class="line"><span>The original chess board looks like that !</span></span>
<span class="line"><span></span></span>
<span class="line"><span>                  _        _        _        __       __       _</span></span>
<span class="line"><span>        /\\       |_)      /        | \\      |_       |_       /        |_|</span></span>
<span class="line"><span>       /--\\      |_)      \\_       |_/      |__      |        \\_?      | |</span></span>
<span class="line"><span></span></span>
<span class="line"><span>  _           #########         #########         #########         #########</span></span>
<span class="line"><span> (_)   [\`&#39;\`&#39;] ##\\\`.&#39;/##  &#39;:v:\`  ##/\\:/\\##  |:+:|  ##&#39;:v:\`##  \\\`.&#39;/  ##[\`&#39;\`&#39;]#</span></span>
<span class="line"><span> (_)    |::|  ##(o:o)##  (o:0)  #/(o:o)\\#  (o:o)  ##(o:0)##  (o:o)  ###|::|##</span></span>
<span class="line"><span>        |::|  ###\\:/:\\#   (:)   ###(:)###   (:)   ###(:)###   \\:/:\\ ###|::|##</span></span>
<span class="line"><span>              ####&quot;####         #########         #########    &quot;    #########</span></span>
<span class="line"><span>  __ #########    _    #########    _    #########    _    #########    _</span></span>
<span class="line"><span>   / ###(:)###   (:)   ###(:)###   (:)   ###(:)###   (:)   ###(:)###   (:)</span></span>
<span class="line"><span>  /  ###|:|###   |:|   ###|:|###   |:|   ###|:|###   |:|   ###|:|###   |:|</span></span>
<span class="line"><span>     ###|:|###   |:|   ###|:|###   |:|   ###|:|###   |:|   ###|:|###   |:|</span></span>
<span class="line"><span>     #########         #########         #########         #########</span></span>
<span class="line"><span>              #########         #########         #########         #########</span></span>
<span class="line"><span>  /           #########         #########         #########         #########</span></span>
<span class="line"><span> (_)          #########         #########         #########         #########</span></span>
<span class="line"><span>              #########         #########         #########         #########</span></span>
<span class="line"><span>              #########         #########         #########         #########</span></span>
<span class="line"><span>  _  #########         #########         #########         #########</span></span>
<span class="line"><span> |_  #########         #########         #########         #########</span></span>
<span class="line"><span>  _) #########         #########         #########         #########</span></span>
<span class="line"><span>     #########         #########         #########         #########</span></span>
<span class="line"><span>     #########         #########         #########         #########</span></span>
<span class="line"><span>   .          #########         #########         #########         #########</span></span>
<span class="line"><span>  /|          #########         #########         #########         #########</span></span>
<span class="line"><span> &#39;-|          #########         #########         #########         #########</span></span>
<span class="line"><span>              #########         #########         #########         #########</span></span>
<span class="line"><span>              #########         #########         #########         #########</span></span>
<span class="line"><span>  _  #########         #########         #########         #########</span></span>
<span class="line"><span>  _) #########         #########         #########         #########</span></span>
<span class="line"><span>  _) #########         #########         #########         #########</span></span>
<span class="line"><span>     #########         #########         #########         #########</span></span>
<span class="line"><span>     #########         #########         #########         #########</span></span>
<span class="line"><span>  _      _    #########    _    #########    _    #########    _    #########</span></span>
<span class="line"><span>   )    (_)   ###(_)###   (_)   ###(_)###   (_)   ###(_)###   (_)   ###(_)###</span></span>
<span class="line"><span>  /_    | |   ###| |###   | |   ###| |###   | |   ###| |###   | |   ###| |###</span></span>
<span class="line"><span>        |_|   ###|_|###   |_|   ###|_|###   |_|   ###|_|###   |_|   ###|_|###</span></span>
<span class="line"><span>              #########         #########         #########         #########</span></span>
<span class="line"><span>     #########         #########   ___   #########         #########</span></span>
<span class="line"><span>  /| ##[\`&#39;\`&#39;]#  \\\`~&#39;/  ##&#39;\\v/\`##  /\\*/\\  ##|\`+&#39;|##  &#39;\\v/\`  ##\\\`~&#39;/##  [\`&#39;\`&#39;]</span></span>
<span class="line"><span>   | ###|  |##  (o o)  ##(o 0)## /(o o)\\ ##(o o)##  (o 0)  ##(o o)##   |  |</span></span>
<span class="line"><span>     ###|__|##   \\ / \\ ###(_)###   (_)   ###(_)###   (_)   ###\\ / \\#   |__|</span></span>
<span class="line"><span>     #########    &quot;    #########         #########         ####&quot;####</span></span></code></pre></div><h3 id="eftiwall" tabindex="-1">eftiwall <a class="header-anchor" href="#eftiwall" aria-label="Permalink to “eftiwall”">​</a></h3><div class="language-text" dir="ltr"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e;" tabindex="0" dir="ltr"><code><span class="line"><span>From owner-figlet-l@VMD.CSO.UIUC.EDU Thu Feb 23 08:53:10 1995</span></span>
<span class="line"><span>Date:         Thu, 23 Feb 1995 15:55:22 +0100</span></span>
<span class="line"><span>Reply-To: &quot;Discussions about the multi-font large-letter program,              FIGLET.&quot; &lt;FIGLET-L@VMD.CSO.UIUC.EDU&gt;</span></span>
<span class="line"><span>Sender: &quot;Discussions about the multi-font large-letter program,              FIGLET.&quot; &lt;FIGLET-L@VMD.CSO.UIUC.EDU&gt;</span></span>
<span class="line"><span>From: Michel Eftimakis &lt;Michel.Eftimakis@ustc.vlsi.com&gt;</span></span>
<span class="line"><span>Organisation: VLSI Technology - US Technology Centres</span></span>
<span class="line"><span>Subject:      Eftiwall characters table - Really useful !!!</span></span>
<span class="line"><span>To: Multiple recipients of list FIGLET-L &lt;FIGLET-L@VMD.CSO.UIUC.EDU&gt;</span></span>
<span class="line"><span></span></span>
<span class="line"><span> _ _         ||</span></span>
<span class="line"><span>| U |_||||_  L|</span></span>
<span class="line"><span>|   /o\\||/o\\</span></span>
<span class="line"><span>|_n_\\(L|L\\_/ ()</span></span>
<span class="line"><span></span></span>
<span class="line"><span>As Ian has proposed, This is a table with the characters typed with eftiwall.</span></span>
<span class="line"><span>Keep it printed near you when you want to draw a text !!!</span></span>
<span class="line"><span></span></span>
<span class="line"><span>Bye ! And... Enjoy !!!!</span></span>
<span class="line"><span></span></span>
<span class="line"><span>_______     /&gt;    __    __ () __     ____________________________</span></span>
<span class="line"><span>      _,O  /&#39;    /  \\_.&#39; /__ / /_ __</span></span>
<span class="line"><span>    ,&#39;*\\Y\\/     /  /\\&#39;/ //_// _&#39;//o_)  ()             __    ()</span></span>
<span class="line"><span>    \`&#39;\\ \`\\     /__/  /_/ __/_/ _\\\\/ / __ __  __ ___  / /_  __ ___</span></span>
<span class="line"><span>      .\\_/. _         / _/  / 7  / _7/ //  \`&#39; //o / /  &#39;/ / /( _/</span></span>
<span class="line"><span>   (   |n|   )       /____//_/  /_/ /_//_/)/)/|_,_//_/\\_\\/_//__)</span></span>
<span class="line"><span>  (_,  |H|._)              Michel.Eftimakis@ustc.vlsi.com</span></span>
<span class="line"><span></span></span>
<span class="line"><span>######### EFTIWALL.FLF characters table #####################################</span></span>
<span class="line"><span></span></span>
<span class="line"><span>1             2             3             4             5</span></span>
<span class="line"><span></span></span>
<span class="line"><span>     ...           ...           ...           ...           ...</span></span>
<span class="line"><span>    (o o)         (- o)         (o -)         (- -)         (* *)</span></span>
<span class="line"><span>ooO--(_)--Ooo-ooO--(_)--Ooo-ooO--(_)--Ooo-ooO--(_)--Ooo-ooO--(_)--Ooo-</span></span>
<span class="line"><span></span></span>
<span class="line"><span>6             7             8             9             0</span></span>
<span class="line"><span></span></span>
<span class="line"><span>     ...           ...           ...           ...           ...</span></span>
<span class="line"><span>    (x x)         (o O)         (O o)         ( oo)         (. .)</span></span>
<span class="line"><span>ooO--(_)--Ooo-ooO--(_)--Ooo-ooO--(_)--Ooo-ooO--(_)--Ooo-ooO--(_)--Ooo-</span></span>
<span class="line"><span></span></span>
<span class="line"><span>A             B             C             D             E</span></span>
<span class="line"><span></span></span>
<span class="line"><span>     ___           ,,,           ooo           ===           +++</span></span>
<span class="line"><span>    (o o)         (o o)         (o o)         (o o)         (o o)</span></span>
<span class="line"><span>ooO--(_)--Ooo-ooO--(_)--Ooo-ooO--(_)--Ooo-ooO--(_)--Ooo-ooO--(_)--Ooo-</span></span>
<span class="line"><span></span></span>
<span class="line"><span>F             G             H             I             J</span></span>
<span class="line"><span></span></span>
<span class="line"><span>     ###          -*~*-          ***           |||          -\`^&#39;-</span></span>
<span class="line"><span>    (o o)         (o o)         (o o)         (o o)         (o o)</span></span>
<span class="line"><span>ooO--(_)--Ooo-ooO--(_)--Ooo-ooO--(_)--Ooo-ooO--(_)--Ooo-ooO--(_)--Ooo-</span></span>
<span class="line"><span></span></span>
<span class="line"><span>K             L             M             N             O</span></span>
<span class="line"><span></span></span>
<span class="line"><span>     /777          _/7           )))           (((           xxx</span></span>
<span class="line"><span>    (o o)         (o o)         (o o)         (o o)         (o o)</span></span>
<span class="line"><span>ooO--(_)--Ooo-ooO--(_)--Ooo-ooO--(_)--Ooo-ooO--(_)--Ooo-ooO--(_)--Ooo-</span></span>
<span class="line"><span></span></span>
<span class="line"><span>P             Q             R             S             T</span></span>
<span class="line"><span>                                  _</span></span>
<span class="line"><span>  \`  ___  &#39;        @__           ((_           &gt;X&lt;           &#39;*\`</span></span>
<span class="line"><span> -  (O o)  -      (o o)         (o o)         (o o)         (o o)</span></span>
<span class="line"><span>ooO--(_)--Ooo-ooO--(_)--Ooo-ooO--(_)--Ooo-ooO--(_)--Ooo-ooO--(_)--Ooo-</span></span>
<span class="line"><span></span></span>
<span class="line"><span>U             V             W             X             Y</span></span>
<span class="line"><span></span></span>
<span class="line"><span>    \\-^-/          ^^^           )|(           \\|/           &amp;&amp;&amp;</span></span>
<span class="line"><span>    (o o)         (o o)         (o o)         (o o)         (o o)</span></span>
<span class="line"><span>ooO--(_)--Ooo-ooO--(_)--Ooo-ooO--(_)--Ooo-ooO--(_)--Ooo-ooO--(_)--Ooo-</span></span>
<span class="line"><span></span></span>
<span class="line"><span>Z             &lt;                                &gt;</span></span>
<span class="line"><span>     (        ,---------------------------.    ,---------------------------.</span></span>
<span class="line"><span>     _)_      | Write your message here ! |    | Write your message here ! |</span></span>
<span class="line"><span>    (o o)     \`--------------------------(_    _)--------------------------&#39;</span></span>
<span class="line"><span>ooO--(_)--Ooo---------------------------------------------------------------</span></span>
<span class="line"><span></span></span>
<span class="line"><span>a             b             c             d                e</span></span>
<span class="line"><span>   |              ( ( (                           ...           |&quot;|</span></span>
<span class="line"><span>   |.===.       &#39;. ___ .&#39;       ,,,,,        o,*,(o o)         _|_|_</span></span>
<span class="line"><span>   {}o o{}     &#39;  (&gt; &lt;) &#39;      /(o o)\\      8(o o)(_)Ooo       (o o)</span></span>
<span class="line"><span>ooO--(_)--Ooo-ooO--(_)--Ooo-ooO--(_)--Ooo-ooO-(_)---Ooo----ooO--(_)--Ooo-</span></span>
<span class="line"><span></span></span>
<span class="line"><span>f             g             h             i             j</span></span>
<span class="line"><span>      _                          ___         .      .</span></span>
<span class="line"><span>    _|_|_        __MMM__        .|||.      .  .:::.          vvv</span></span>
<span class="line"><span>    (o o)         (o o)         (o o)        :(o o):  .     (0~0)</span></span>
<span class="line"><span>ooO--(_)--Ooo-ooO--(_)--Ooo-ooO--(_)--Ooo-ooO--(_)--Ooo-ooO--(_)--Ooo-</span></span>
<span class="line"><span></span></span>
<span class="line"><span>k             l             m             n              o</span></span>
<span class="line"><span>     ___         _     _          ___         _   _      #   ___</span></span>
<span class="line"><span>    /\\#/\\      o&#39; \\,=./ \`o       /_\\ \`*      &#39;\\\\-//\`     #  &lt;_*_&gt;</span></span>
<span class="line"><span>   /(o o)\\        (o o)         (o o)         (o o)      #  (o o)</span></span>
<span class="line"><span>ooO--(_)--Ooo-ooO--(_)--Ooo-ooO--(_)--Ooo-ooO--(_)--Ooo--8---(_)--Ooo-</span></span>
<span class="line"><span></span></span>
<span class="line"><span>p                  q             r             s             t</span></span>
<span class="line"><span>#                 #     ___           !!!</span></span>
<span class="line"><span>#=ooO=========Ooo=#    &#39;/_\\        \`  _ _  &#39;     \`  _ ,  &#39;       ()_()</span></span>
<span class="line"><span>#  \\\\  (o o)</span><span>  //  #    (o o)      -  (OXO)  -   -  (o)o)  -      (o o)</span></span>
<span class="line"><span>--------(_)--------ooO--(_)--Ooo-ooO--(_)--Ooo--ooO&#39;(_)--Ooo-ooO--\`o&#39;--Ooo-</span></span>
<span class="line"><span></span></span>
<span class="line"><span>u             v             w             x             y</span></span>
<span class="line"><span>      o            ___       #  #  #  #       _   _             .</span></span>
<span class="line"><span>   \` /_\\ &#39;       .&#39;_#_\`.     #  #..#  #      (_)-(_)        ,-_-|</span></span>
<span class="line"><span>  - (o o) -      |[o o]|     #  #O #) #       (o o)        ([o o])</span></span>
<span class="line"><span>ooO--(_)--Ooo-ooO--(_)--Ooo-o#O-#(_#--#oo-ooO--(_)--Ooo-ooO--(_)--Ooo-</span></span>
<span class="line"><span></span></span>
<span class="line"><span>z              [             \\            ]            (           )</span></span>
<span class="line"><span>                __________    __________    __________ ,------.    ,------.</span></span>
<span class="line"><span>    ((__))     |Look There\`. |Look  Here| ,&#39;Look There|| Hi ! |    | Hi ! |</span></span>
<span class="line"><span>     (00)      |__________,&#39; |__________| \`.__________|\`-----(_    _)-----&#39;</span></span>
<span class="line"><span>nn--(o__o)--nn------||------------||------------||-------------------------</span></span>
<span class="line"><span></span></span>
<span class="line"><span>!       ?     @     %            ^             &amp;         &#39;         *</span></span>
<span class="line"><span>                         /\\      \\|/ ____ \\|/      ___    \`  _  &#39;    _</span></span>
<span class="line"><span>                        /  \\/\\    @~/ ,. \\~@    __(   )  -  (_)  -  oo\\</span></span>
<span class="line"><span>               __    /\`/   /  \\  /_( \\__/ )_\\  (_______)   &#39;   \`   (__)\\</span></span>
<span class="line"><span>---------._,--&#39;  \`------------------\\__U_/--------------------------------</span></span>
<span class="line"><span></span></span>
<span class="line"><span>+                =             &quot;        _      /             -</span></span>
<span class="line"><span>  ___                  n            \\/   &#39;\\/\`      * _   *               ___</span></span>
<span class="line"><span> / _()- - - - - &gt; ____/_\\____   v        (oo)   *   (_)   *  &lt; - - - - -()_ \\</span></span>
<span class="line"><span> | |   !!            (z z)         v    (_\`&#39;_)   * ( o )*   *        !!   | |</span></span>
<span class="line"><span>-----------------ooO--(_)--Ooo-----------_!!_--ooO-------Ooo------------------</span></span>
<span class="line"><span></span></span>
<span class="line"><span>.                            ;          :        ,</span></span>
<span class="line"><span>,---------------------------.                    ,----------------------------.</span></span>
<span class="line"><span>| (c) Michel Eftimakis 1995 |    &quot;          &quot;    | Ask for other &#39;efti&#39; fonts |</span></span>
<span class="line"><span>\`--------------------------(_\`       &#39;  \`  ___  &#39;_)---------------------------&#39;</span></span>
<span class="line"><span>--------------------------- -ooO---Ooo--ooO---Ooo- ----------------------------</span></span></code></pre></div>`,32)]])}var s=r(a,[[`render`,o]]);export{i as __pageData,s as default};