# Irodori Note

A personal offline study app for Irodori Elementary 2 (lessons 1–18).

## Run

Open `index.html` in a modern browser. The textbook PDF and lesson audio are stored in `assets/`; no internet connection is needed while studying.

The app includes the 2026 complete textbook PDF in its in-app reader and locally stored Kaiwa audio. Lesson 16 has official speaking-practice audio rather than a separate Kaiwa track.

Kaiwa cards open a lesson-specific PDF excerpt containing only that lesson's dialogue pages, alongside its local audio. Review can be started for all lessons, one lesson, or the vocabulary currently shown in the vocabulary book. Paced listening speaks the Japanese word, waits for the selected interval, and can then read its Vietnamese meaning aloud; turn that option off to recall the meaning without hearing it.

To regenerate the lesson-specific Kaiwa PDFs after changing the page map, run `npm ci` and then `npm run extract:kaiwa` from this folder. The app itself remains static and offline.

## Personal-use materials

The textbook and audio are copyright of The Japan Foundation and other respective rights holders. These files are included for the owner's personal study use under the official Irodori site's usage guidelines. Do not redistribute or publish the bundled materials.

The general flashcard suggestions are an independently written study aid, not the complete official vocabulary list. Lesson 4 also includes activity vocabulary groups based on the lesson pages shared by the user; each lesson has in-app page shortcuts to its vocabulary sections. Study progress is saved in this browser on this device.
