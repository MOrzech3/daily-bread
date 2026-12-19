# Daily Bread

A Bible learning app: short readings from every book of the Bible, each followed by a quiz, matching game or put-in-order activity. Each book is a level that earns a badge once its lessons are done. Includes a progress tracker and an arcade of matching games.

Brought to you by the North County Cooperative Parish.

## Standard and Advanced

A switch at the top chooses the level. **Standard** (116 lessons) is for people new to the Bible. **Advanced** adds 82 lessons for readers who already know the main stories: lesser-known passages, background, and how the books connect. It also adds two arcade games. In Advanced mode a book's gold seal needs both its Standard and Advanced lessons. The choice is remembered on each device.

## Files

- `index.html`: the page and its styles
- `app.js`: how the app works (lessons, activities, badges, progress, read-aloud)
- `data-ot.js`, `data-nt.js`: the Old and New Testament lessons. Each lesson has a title, an NRSV reference, a short reading and one activity.
- `data-adv-ot.js`, `data-adv-nt.js`: the Advanced lessons, in the same format, listed by book.
- `parish.png`: the parish image shown at the bottom of every page

## Notes

- Progress is saved in each learner's browser on their own device.
- The Listen button uses the browser's built-in voice.
- To add a video or audio file to a lesson, upload it to this repository and add `video: "file.mp4"` or `audio: "file.mp3"` to that lesson in the data file.

Readings are short retellings written for this app. Short verse quotations are from the New Revised Standard Version Bible, copyright © 1989 National Council of the Churches of Christ in the United States of America. Used by permission. All rights reserved.
