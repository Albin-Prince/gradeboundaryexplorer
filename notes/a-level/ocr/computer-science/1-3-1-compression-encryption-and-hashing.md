**Specification:** OCR A-Level Computer Science H446 — 1.3.1 Compression, encryption and hashing (Component 01, Computer systems).

## 1. Lossy and lossless compression

Compression reduces file size, saving storage and transmission time.

- **Lossless compression** reduces size without losing any data; the original file can be restored exactly. It is essential for text, programs, spreadsheets and medical images.
- **Lossy compression** permanently discards data the human eye or ear is less likely to notice. It achieves much greater reductions and is used for photographs, audio and video streaming, where perfect reproduction is less important than file size.

## 2. Lossless techniques

**Run-length encoding (RLE)** replaces consecutive repeated values with a count and the value. For example, `AAAABBBCCD` becomes `4A3B2C1D`. It is simple and works well when there are long runs of identical values, but expanded data can become larger than the original if runs are short.

**Dictionary coding** replaces repeated words or strings with shorter index codes and stores a dictionary mapping codes back to original strings. For example, a dictionary might store `1 = "computer"`, `2 = "science"`, and the encoded text uses `1 2`. It works well for text and structured data with repeated patterns. Both techniques are reversible and are used in formats such as PNG, ZIP and GIF (lossless) alongside other methods.

## 3. Encryption

**Symmetric encryption** uses the same secret key for encryption and decryption, for example AES. It is fast and suitable for large amounts of data, but both parties must share and protect the key securely; key distribution is the main weakness.

**Asymmetric encryption** uses a key pair: a public key to encrypt and a private key to decrypt. It solves key distribution because the public key can be shared openly, but it is computationally slower and is typically used to exchange a symmetric session key or to create digital signatures. For example, a website sends its public key; the browser encrypts a session key with it, and the server decrypts it with its private key; subsequent traffic uses symmetric encryption.

## 4. Hashing

A **hash function** maps data of any length to a fixed-length value. Hashing is one-way: it is designed to be quick to compute but practically impossible to reverse. Uses include:

- storing password hashes with salts so the original password is not stored;
- verifying file integrity by comparing hashes before and after transfer;
- creating hash tables for fast lookups;
- digital signatures and blockchain structures.

Hashing is not encryption because it does not preserve the original data for decryption. Collisions occur when two inputs produce the same hash; cryptographic hash functions are designed to make collisions extremely unlikely.

## 5. Exam tips and common mistakes

- Do not say lossy compression is used for text or executable files.
- In RLE, store counts and values clearly; in dictionary coding, include the dictionary overhead when estimating size.
- Symmetric = one shared key, fast; asymmetric = public/private key pair, slower.
- Hashing is one-way and does not decrypt; encryption is reversible with the correct key. Use a salt with password hashes to defeat rainbow tables.

## 6. Specification link

OCR A-Level Computer Science H446, 1.3.1 Compression, encryption and hashing.
