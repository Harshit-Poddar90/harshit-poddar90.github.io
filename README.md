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
| `js/main.js` | Starts everything. Read this file first |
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

- **Stage** (`js/core/stage.js`): one loop draws all animations, and only those on the screen.
- **3D** (`js/core/three-d.js`): the 3D library is loaded when a 3D scene comes near. Devices without 3D graphics keep a flat drawing.
- **Fall protection** (`js/animations/net-rescue.js`): tells the story and its timing. `3d/rescue-model.js` shows it. `js/sections/viewer.js` adds turning, zoom and the slider. `camera-view.js` shows the same moment through the camera in the box, with the frames of the model. It is a simulation: the frames are calculated from the scene.
- **Antennas** (`js/animations/antennas.js`): the beams are calculated, not painted. ISRO uses the real beamforming algorithms MVDR and LCMV.
- **Assistant** (`js/guide/`): it cuts the page into passages, ranks them with BM25 and names its source. No language model runs, so there is no key, no cost and no invented answer.
- **Translator** (`js/core/translator.js`): swaps each English text for the one in the language file. A text that is missing there stays English.

## Change something

| You want to | Do this |
| --- | --- |
| Change a text | Edit it in `index.html`, and the same English text on the left side in every file in `js/languages/` |
| Add or change a job | Edit `js/data/career.js`. `isNow` decides between the green and the red light |
| Add a skill | Edit `js/data/skills.js`. The lines draw themselves |
| Add a logo | Put the file into `images/logos/` and add one line in `js/data/logos.js`. Ask the organisation first |
| Change the photo or the CV | Replace `images/portrait.webp` or `CV.pdf` and keep the name |
| Change the colours | Edit the list near the top of `css/base.css` |
| Change what the assistant says | `js/guide/answers.js`, `js/guide/tour.js`, or `data-guide` in `index.html` |

