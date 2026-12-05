# Binary Arcade

Browser games for KS3 Computing about how computers store images and sound in binary.

## Numbers
- **Binary Bulbs**: switch bulbs on to make a number, or read lit bulbs as denary. 4 or 8 bits, with a 60-second challenge.

## Pixels
- **Pixel Decoder**: paint a picture from rows of binary (1-bit and 2-bit colour).
- **Pixel Encoder**: write the binary for each row of a picture.
- **Colour Studio**: draw with 1, 2 or 3 bits per pixel and see the binary and file size.
- **RLE Squash**: compress a picture with run-length encoding, or unsquash one, and compare the sizes.
- **Image File Size**: practice questions on width × height × colour depth.

## Sound
- **Beep Decoder**: high beep = 1, low beep = 0. Decode numbers, ASCII letters and words.
- **Beep Maker**: type a message and hear it as binary beeps.
- **Sampling Lab**: change sample rate and bit depth, see and hear the result.
- **Sound File Size**: practice questions on sample rate × bit depth × seconds.

## Running it
It's a single file with no build step. Open `index.html` in a browser.

Every game has its own link, for example `index.html#px-encode` (Pixel Encoder) or `#sd-decode` (Beep Decoder). `#numbers`, `#pixels` and `#sound` open the first game of that tab.

## Tests
`node test.mjs` checks the run-length encoding code against every picture in the game.
