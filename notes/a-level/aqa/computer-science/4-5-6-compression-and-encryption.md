**Specification:** AQA A-Level Computer Science 7517 — 4.5.6 Representing images, sound and other data (4.5.6.9–4.5.6.10).

## 1. Why compress data

Compression reduces file size, saving storage space and network bandwidth and speeding up transfers. Text, images, sound and video can all be compressed. **Lossless** compression allows the original data to be restored exactly. **Lossy** compression permanently discards some detail, giving much smaller files where a small loss of quality is acceptable, such as streaming audio, photographs and video. Lossy methods are unsuitable for executable code, text documents or medical images where every bit matters.

## 2. Lossless techniques

**Run-length encoding (RLE)** replaces repeated consecutive symbols with a count and the symbol. For example, AAAABBBCCD becomes 4A3B2C1D. It works well on images with large blocks of one colour but can increase size when data has few runs.

**Dictionary-based compression** builds a dictionary of repeated sequences and replaces each occurrence with a short index. LZW and LZ77 are common dictionary methods used in formats such as GIF, PNG and ZIP. The dictionary may be sent with the data or rebuilt by the decoder.

Lossy methods include JPEG (which removes colour detail the eye is less sensitive to, using frequency transforms and quantisation), MP3 (psychoacoustic models discard masked frequencies) and video codecs that store differences between frames.

## 3. Encryption

**Encryption** converts readable **plaintext** into unreadable **ciphertext** using a key and a cipher, so that only someone with the key can decrypt it.

- **Caesar cipher:** shift every letter by a fixed amount in the alphabet, for example +3 sends A to D. It is easily cracked by trying all 25 shifts or by frequency analysis of common letters.
- **Vernam cipher / one-time pad:** combine each plaintext symbol with a key of the same length chosen uniformly at random, using XOR. If the key is truly random, used only once and kept secret, the ciphertext has perfect secrecy. Used twice, the two messages can be attacked.

Most practical ciphers rely on **computational security**: breaking them would need unrealistic time or computing power, rather than being mathematically impossible.

## 4. Exam tips and common mistakes

- Give a compression example with counts and symbol in the correct order.
- Lossy does not mean "no decompression"; it means the decoded data is not identical.
- For Vernam, state the three conditions for perfect security: random key, same length as the message, used once.
- Do not use a Caesar cipher for serious security.

## 5. Specification link

AQA 7517, 4.5.6 (4.5.6.9–4.5.6.10): lossless and lossy compression, run-length encoding, dictionary-based methods, Caesar and Vernam ciphers, perfect and computational security.
