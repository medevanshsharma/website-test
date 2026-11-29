# Devansh Sharma – 3D Artist Portfolio

A plain static website (HTML, CSS, JavaScript). No build step, no accounts, no claude.ai needed.
Free hosting on **GitHub Pages**. Only you can change it, because only your GitHub login can edit the files.

## Folder map
```
index.html            the page (rarely needs editing)
projects.js           YOUR PROJECTS – edit this to add/remove work
site.config.js        your email/social links + software list
images/<category>/    renders (JPG/PNG)
models/               .fbx files
textures/             texture maps (PNG/JPG) for the FBX materials
videos/               optional turntable videos (mp4/webm)
logos/                software logos
assets/               code + 3D libraries (leave alone)
```

## 1. Put it online (GitHub Pages, free)
1. Make a free account at github.com.
2. Click **+ → New repository**. Name it `yourusername.github.io` (for the address `https://yourusername.github.io`) – or any name, e.g. `portfolio` (address becomes `https://yourusername.github.io/portfolio`). Set it **Public**. Create it.
3. On the empty repository page click **uploading an existing file**. Unzip this folder on your computer, then drag **everything inside it** (including the hidden `.nojekyll` file if your system shows it, and all folders) into the browser. Click **Commit changes**.
   *Tip: if folders do not upload by drag-and-drop, use **GitHub Desktop** (free) – it uploads whole folders reliably.*
4. Go to the repository **Settings → Pages**. Under **Build and deployment** choose **Deploy from a branch**, branch **main**, folder **/(root)**, **Save**.
5. Wait 1–2 minutes. Your site is live at the address shown on that Pages screen.

## 2. Fill in your details
Open `site.config.js` on GitHub (click the file → pencil icon ✎), replace the `YOUR …` placeholders with your real email / ArtStation / LinkedIn / Instagram links, then **Commit changes**. The site updates in about a minute.

## 3. Add a new project
1. Upload your render(s) into the right folder: **Add file → Upload files** inside `images/hard-surface/` (etc.). You can make new folders by typing `images/my-new-folder/` in the file name box.
2. Open `projects.js`, click ✎, copy the template from the top of the file, paste a new entry in the list (don't forget the comma between entries), fill it in, **Commit changes**.
3. Hard refresh the site (Ctrl/Cmd + Shift + R).

Remove a project: delete its entry in `projects.js`. Re-order: move entries up/down.

## 4. Add a 3D model with texture sets
1. Upload `my-model.fbx` into `models/` and your texture images into `textures/`.
2. In the project entry add `model: "models/my-model.fbx"` and, **per material name inside the FBX**, a `materials` list (template at the top of `projects.js`). Material names come from your Maya/Blender material names – name them clearly before exporting.
3. Texture maps: albedo, normal, roughness, metalness, emissive, opacity (white = solid, black = transparent). Use PNG or JPG (browsers cannot show TGA/TIF). If bumps look inverted add `normalIsDirectX: true`.
4. Viewer buttons: Textured · Grey · Grey + wireframe (quads) · Normal map · Auto-spin.

Marmoset `.mview` files cannot run on a normal site; export a turntable video (`video:`) or paste a Marmoset Viewer / ArtStation link (`link:`).

## 5. Add or change a software logo
Put the logo image in `logos/` (transparent PNG or SVG, ideally single-colour), then in `site.config.js` set `logo: "logos/filename.png"` for that tool (remove the `short:` text). Marmoset Toolbag and TopoGun are waiting for their logo files.

## 6. Preview on your computer before uploading
Open a terminal in this folder and run `python3 -m http.server 8000`, then visit http://localhost:8000 .
(Opening `index.html` by double-click will show the gallery but the 3D viewer needs the little server above.)

## Limits (GitHub free)
Files up to 100 MB (web upload: 25 MB per file – use GitHub Desktop for bigger FBX), repository about 1 GB, site traffic about 100 GB/month. Compress renders to ~1600–2000 px wide JPG for fast loading.

## Custom domain (optional, paid by the domain registrar, not GitHub)
Buy a domain, then Settings → Pages → Custom domain. The free `github.io` address always works.
