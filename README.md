# Binary Arcade

Browser games for KS3 Computing about how computers store numbers, images and sound in binary, set in a rainy bitmap city at night.

Every light in the city is a bit. Winning games earns points, and points switch the city's 8 sectors back on (at 10, 40, 90, 160, 250, 360, 490 and 640 points).

## Numbers
- **Binary Bulbs**: switch bulbs on to make a number, or read lit bulbs as denary. 4 or 8 bits, with a 60-second challenge.
- **Night Signal**: read a tower's lit windows as binary, one ASCII letter per floor, and decode the word.

## Pixels
- **Pixel Decoder**: paint a picture from rows of binary (1-bit and 2-bit colour).
- **Pixel Encoder**: write the binary for each row of a picture.
- **Colour Studio**: draw with 1, 2 or 3 bits per pixel and see the binary and file size.
- **RLE Squash**: compress a picture with run-length encoding, or unsquash one, and compare the sizes.
- **Image File Size**: practice questions on width × height × colour depth.

## Sound
- **Beep Decoder**: high beep = 1, low beep = 0. Decode numbers, ASCII letters and words.
- **Beep Maker**: type a message and hear it as binary beeps.
- **Byte Synth**: a drum machine where every 8-step pattern is a byte. Hit the target number, and double or halve patterns with binary shifts.
- **Sampling Lab**: change sample rate and bit depth, see and hear the result.
- **Sound File Size**: practice questions on sample rate × bit depth × seconds.

## The city and the music
- The title sign is a bitmap of itself: lit cells are 1s and dark cells are 0s.
- The tall tower spells a word, one letter per floor. The music plays the same word: each step of the bass and arpeggio is one bit.
- The billboard shows the picture you just solved.
- More instruments join in as sectors come back on.
- Everything is drawn and played by code in the page. There are no image or sound files.

**Music**, **Motion** and **Easy read** (a plainer font) can be switched on and off in the bar under the city. Music is off until someone turns it on, and it pauses on the Sound tab. Motion starts off if the computer is set to reduce motion.

## Running it
It's a single file with no build step. Open `index.html` in a browser.

Every game has its own link, for example `index.html#px-encode` (Pixel Encoder) or `#sd-synth` (Byte Synth). `#numbers`, `#pixels` and `#sound` open the first game of that tab. Links to a game skip the title screen.

## Tests
`node test.mjs` checks the run-length encoding code against every picture in the game, plus the city's lettering, the sector scores and the binary shifts.
