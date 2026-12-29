# Harshit Poddar, portfolio website

The code behind https://harshit-poddar90.github.io/

Plain HTML, CSS and JavaScript. Nothing to install and nothing to build: the files in this folder are the website.

## See it on your computer

```bash
python -m http.server 8000
```

Run this in the folder, then open http://localhost:8000. A double click on `index.html` is not enough, because browsers block JavaScript modules in local files.

## Where things are

| Folder or file | What is in it |
| --- | --- |
| `index.html` | All sections and their English text, from top to bottom |
| `css/` | One file for each part of the page. Colours and fonts are in `base.css` |
| `js/main.js` | Starts the first screen. Read this file first |
| `js/below.js` | Starts everything below the first screen, one part after the other |
| `js/sections/` | One file for each section: what happens when you click |
| `js/animations/` | One file for each drawing |
| `js/animations/3d/` | The 3D scenes. `studio.js` takes the pictures, the `-model.js` files build the scenes |
| `js/guide/` | The assistant behind "Ask me": how it moves, what it knows, and its search |
| `js/core/` | Shared tools: the animation loop, the translator, even lines of text, a little maths |
| `js/data/` | Jobs, skills, logos, CT scans and the map of the Earth |
| `js/languages/` | One file for each of the other 23 official EU languages |
| `js/vendor/` | [three.js](https://threejs.org), the 3D library. MIT licence |
| `images/PICTURES.md` | Where every picture comes from, and its licence |

## How it works

- **Fast start** (`js/main.js`): the first screen loads alone. Everything below it follows in small steps, and photos and 3D load when they come near. On a slow connection the opening animation is left out.
- **Stage** (`js/core/stage.js`): one loop draws all animations, and only those on the screen.
- **3D** (`js/core/three-d.js`): the 3D library is loaded when a 3D scene comes near. Until then its place stays dark. Devices without 3D graphics get a flat drawing.
- **Fall protection** (`js/animations/net-rescue.js`): tells the story and its timing. `3d/rescue-model.js` shows it. `js/sections/viewer.js` adds turning, zoom and the slider. `camera-view.js` shows the same moment through the camera in the box, with the frames of the model. It is a simulation: the frames are calculated from the scene.
- **Antennas** (`js/animations/antennas.js`): the beams are calculated, not painted. ISRO uses the real beamforming algorithms MVDR and LCMV.
- **Citations** (`js/animations/citation-dots.js`): every dot is one citation, and every circle is one paper. `js/sections/papers.js` reads the papers from `index.html`, so the cards and the picture always agree. `js/animations/paper-pictures.js` has one small drawing for every paper.
- **Assistant** (`js/guide/`): it cuts the page into passages, ranks them with BM25 and names its source. No language model runs, so there is no key, no cost and no invented answer.
- **Translator** (`js/core/translator.js`): swaps each English text for the one in the language file. A text that is missing there stays English.

## Change something

| You want to | Do this |
| --- | --- |
| Change a text | Edit it in `index.html`, and the same English text on the left side in every file in `js/languages/` |
| Add or change a job | Edit `js/data/career.js`. `isNow` decides between the green and the red light |
| Add a paper | Copy one `<div class="paper">` in the Research section of `index.html` and change its text, link and `data-` values. `data-picture` is the name of a drawing in `js/animations/paper-pictures.js`. The dots draw themselves |
| Add a skill | Edit `js/data/skills.js`. The lines draw themselves |
| Add a logo | Put the file into `images/logos/` and add one line in `js/data/logos.js`. Ask the organisation first |
| Change the photo or the CV | Replace `images/portrait.webp` or `CV.pdf` and keep the name |
| Change the colours | Edit the list near the top of `css/base.css` |
| Change what the assistant says | `js/guide/answers.js`, `js/guide/tour.js`, or `data-guide` in `index.html` |

