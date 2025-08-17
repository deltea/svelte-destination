import { createCanvas } from "canvas";

// Define the characters to include
const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()-_=+[]{}|;:'\",.<>?/`~";

// Function to generate 12x12 font representation
function generateFontRepresentation() {
  const canvas = createCanvas(12, 12);
  const ctx = canvas.getContext("2d");
  ctx.font = "12px monospace";
  ctx.textBaseline = "top";

  const representations: Record<string, string[]> = {};

  for (const char of characters) {
    ctx.clearRect(0, 0, 12, 12); // Clear the canvas for each character
    ctx.fillText(char, 0, 0); // Draw the character

    // Extract pixel data
    const imageData = ctx.getImageData(0, 0, 12, 12).data;
    const pixelRepresentation: string[] = [];

    for (let y = 0; y < 12; y++) {
      let row = "";
      for (let x = 0; x < 12; x++) {
        const index = (y * 12 + x) * 4; // RGBA values
        const alpha = imageData[index + 3]; // Use alpha channel to determine visibility
        row += alpha > 128 ? "#" : "."; // "#" for visible pixels, "." for empty
      }
      pixelRepresentation.push(row);
    }

    representations[char] = pixelRepresentation;
  }

  return representations;
}

// Generate and log the font representations
const fontRepresentations = generateFontRepresentation();
console.log(fontRepresentations);
