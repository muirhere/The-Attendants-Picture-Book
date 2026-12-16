# The Attendants' Picture Book

This is an dystopian interactive digital picture book. In the story, "Attendants" made a small guide to teach people the last 300 words left in the world. Since the Attendants do not really get human feelings anymore, each page only shows one word and a kinda literal picture, like a "birthday" being an empty room with a lit cake…

There is a message bar at the bottom where you can type back, but you can only use feelings the Attendants think fit that page.

The whole thing sits inside an old pink Microsoft Word window, like it is a forgotten file sitting on an old computer.

1. Pages: Each page is an item in a JavaScript object called `DRAW` inside `script.js`, holding the word, its photo, and a caption. The pages are birthday, door, water, sleep, and remember, and you click the back and next arrows to move through them.

2. Message bar: The `submit()` function in `script.js` splits what you type into single words and checks each one against that page's list in the `EMO` object. For example, the door page only takes words like `waiting`, `hope`, `afraid`, or `lonely`. If even one word is not on the list, nothing sends and the Attendants say they do not know that feeling there. Any feelings that go through get counted on the "Feelings written" line on the left page.

3. Window frame: The pink Word window comes from one image (`assets/frame.jpg`) used as a CSS `border-image` (9-slice), so the middle stretches to fit whatever screen you are on. A function called `fit()` in `script.js` sets a scale variable (`--s`) based on screen width so the frame resizes all together. The status bar text at the bottom is rebuilt in HTML and hidden.

4. Motion: The photos slowly pan and zoom with tiny shaky movements using CSS keyframes, and each page moves a bit differently. Sparkles and dust drift across the photo, the candle on the cake page flickers, the letters of the word get randomly sized and tilted each time, one letter blinks out every now and then, and a quick glitch plays when you turn a page. Faint feeling words float up and fade out on the page too. If you have "reduce motion" turned on, the animations turn off.

5. Decoration: There are animated GIFs for the arrows, the lace message box, the "Online Now!" sticker, and the dripping blood along the top of the window.

```
index.html     page structure
style.css      all styling, animation and the frame/GIF backgrounds
script.js      pages, feeling check, page turning, sparkles, whispers
assets/        photos, window frame image and GIFs

```

just open `index.html` in a browser, though you need internet for the Google Fonts. To put it online, push the files to a GitHub repo and turn on GitHub Pages under Settings > Pages by choosing the `main` branch and root folder.

1. No JavaScript libraries or frameworks: It is just plain HTML, CSS, and JavaScript.

2. Fonts (Google Fonts): It uses Jacquard 24 for the main word on each page, Reenie Beanie and Covered By Your Grace for handwritten style body text, and DotGothic16 as a pixel font fallback.

3. Images and GIFs: The five photos, the pink Word window screenshot, and the GIF decorations like the arrow, lace box, "Online Now!", and blood drip were picked and provided by the author. Watermarks were taken off the photos and frame. *Add original sources or credits here if needed.*