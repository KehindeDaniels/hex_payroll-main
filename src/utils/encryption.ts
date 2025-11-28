import forge from "node-forge";
import { SECRET_KEY } from "./constants";
// Generate a 32-byte (256-bit) secret key
const key = forge.random.getBytesSync(32);
// console.log(key)

// const aesKeyHex = process.env.AES_SECRET_KEY
// if (!aesKeyHex) throw new Error('invalid key')
// convert the key to a hexadecimal string for storage
const hexKey = forge.util.bytesToHex(key);
// console.log('Secret Key (Hex):', hexKey);

// Function to encrypt data
export function getEncryptedData(plainText: string) {
  // Generate a initialization vector
  const iv = forge.random.getBytesSync(16);
  const key = forge.util.hexToBytes(hexKey);
  const cipher = forge.cipher.createCipher("AES-CBC", key);
  cipher.start({ iv: iv });
  cipher.update(forge.util.createBuffer(plainText, "utf8"));
  cipher.finish();

  // Get the ciphertext
  const encrypted = cipher.output;

  // Combine IV and ciphertext for transmission (prepend IV to ciphertext)
  const combined = forge.util.createBuffer();
  combined.putBytes(iv);
  combined.putBuffer(encrypted);

  return combined.toHex(); // Convert to hex for easier display/storage
}

// Function to decrypt data
export function getDecryptedData(encryptedHex: string) {
  // Convert hex back to bytes
  const combined = forge.util.hexToBytes(encryptedHex);

  // Extract IV and ciphertext
  const iv = combined.slice(0, 16); // First 16 bytes are the IV
  const encrypted = combined.slice(16); // The rest is the ciphertext

  // Create a decipher object
  const decipher = forge.cipher.createDecipher("AES-CBC", key);
  decipher.start({ iv: iv });
  decipher.update(forge.util.createBuffer(encrypted));
  const result = decipher.finish(); // Verify if decryption was successful

  return result ? decipher.output.toString() : null; // Return decrypted text
}
