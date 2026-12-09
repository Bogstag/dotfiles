# VSCode

## Markdown

### Footnotes

ISSUE: [Markdown footnote validation # 100](https://github.com/microsoft/vscode-markdown-languageservice/issues/100)

[GitHub Markdown guide](https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax#footnotes)

Markdowns footnotes is not currently working in vscode.
It is the internal markdown plugin that is the problem.

#### Example

Here is a simple footnote[^1].
A footnote can also have multiple lines[^2].
[^1]: My reference.
[^2]: To add line breaks within a footnote, add 2 spaces to the end of a line.
This is a second line.

Same example as above but in coode fences:

```md title="Markdown"
Here is a simple footnote[^1].
A footnote can also have multiple lines[^2].
[^1]: My reference.
[^2]: To add line breaks within a footnote, add 2 spaces to the end of a line.
This is a second line.
```

#### Workaround

[footnote](#footnote-workaround)

##### Footnote workaround

No error, but not really a footnote

## Color

Note that none of this examples is working in VS Code Markdown preview.
Im only noteing what works in the code editor.

### GitHub

[GitHub Markdown Supported color models](https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax#supported-color-models)

This works in GFM:

| Color | Syntax       | Example              |
| ----- | ------------ | -------------------- |
| HEX   | `#RRGGBB`    | `#0969DA`            |
| RGB   | `rgb(R,G,B)` | `rgb(9, 105, 218)`   |
| HSL   | `hsl(H,S,L)` | `hsl(212, 92%, 45%)` |

### Plugins

I used to have a lot of plugins for managing colours in vscode, but now days it have some built ins functions.
It have its own color picker, but the preview is to small for me so i still use the Color highlight (`naumovs.color-highlight`) plugin.

Color detection at the same time with Color Highlight (CH) and VSCode (VC).

#### What works and almost worked

- Legend
  - VSCode has one function:
    - Add color picker when color detected
  - Color Highlight has two functions:
    - Color background to color
    - Make text visible (black/white) against current background color
- 🟩 = All functions works
- 🟨 = Some functions works
- 🟥 = None functions works

| Format                            | Color Highlight | VSCode | Notes     |
| --------------------------------- | --------------- | ------ | --------- |
| #876                              | 🟩              | 🟩     |           |
| #8765                             | 🟩              | 🟩     |           |
| #876543                           | 🟩              | 🟩     |           |
| #87654321                         | 🟩              | 🟩     |           |
| rgb(0, 0, 0)                      | 🟩              | 🟩     |           |
| rgb(255 0 221)                    | 🟩              | 🟩     |           |
| rgb(255, 0, 221)                  | 🟩              | 🟩     |           |
| rgba(255 0 221 / 0.7)             | 🟩              | 🟩     |           |
| rgba(0, 180, 216, 0.9)            | 🟩              | 🟩     |           |
| rgba(0, 180, 216, 90%)            | 🟩              | 🟥     |           |
| `#ff00dd`                         | 🟩              | 🟥     | \`color\` |
| hwb(308, 0%, 0%)                  | 🟩              | 🟥     |           |
| lch(58.6% 100.4 334.0)            | 🟩              | 🟥     |           |
| lch(58.633% 100.425 334.065)      | 🟩              | 🟥     |           |
| oklch(59.690% 0.302 336.105)      | 🟩              | 🟥     |           |
| `hsl(308, 100%, 30%)`             | 🟨 Black text   | 🟩     | \`color\` |
| hsl(308 100% 30%)                 | 🟨 Black text   | 🟩     |           |
| hsl(308 100 30)                   | 🟨 Black text   | 🟥     |           |
| hsl(308 100% 50% / 30%)           | 🟨 Black text   | 🟥     |           |
| hsla(308 100% 50% / 30%)          | 🟨 Black text   | 🟥     |           |
| lch(100% 100 334 / 20%)           | 🟨 Black text   | 🟥     |           |
| lch(58.63% 100.42 334.06 / .3)    | 🟨 Black text   | 🟥     |           |
| oklch(59.690% 0.302 336.105 / .3) | 🟨 Black text   | 🟥     |           |
