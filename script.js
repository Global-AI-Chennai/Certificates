// Configuration
const TEMPLATE_SRC = "certificate-template.png"; // your certificate PNG in this folder

// Font: Lombardic, size 44px, color #1e224e
const NAME_FONT = "bold 68px 'Lombardic', serif";
const NAME_COLOR = "#1e224e";

// Vertical position of the name as a fraction of image height
// Tweak this value to move the text up or down relative to the center line.
const NAME_Y_FACTOR = 0.45; // 0.50 = exact middle; smaller is higher, larger is lower

// Load the certificate template image
const templateImage = new Image();
templateImage.src = TEMPLATE_SRC;

templateImage.onload = () => {
  console.log("Template loaded:", TEMPLATE_SRC);
};

const form = document.getElementById("cert-form");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const nameInput = document.getElementById("name");
  const name = nameInput.value.trim();

  if (!name) {
    alert("Please enter your name.");
    return;
  }

  if (!templateImage.complete) {
    alert("Template is still loading. Please try again in a moment.");
    return;
  }

  generateCertificate(name);
});

function generateCertificate(name) {
  const canvas = document.getElementById("cert-canvas");
  const ctx = canvas.getContext("2d");

  // Set canvas size to template size
  const width = templateImage.naturalWidth;
  const height = templateImage.naturalHeight;
  canvas.width = width;
  canvas.height = height;

  // Draw the certificate background
  ctx.drawImage(templateImage, 0, 0, width, height);

  // Setup text style
  ctx.font = NAME_FONT;
  ctx.fillStyle = NAME_COLOR;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  // Compute text position
  const x = width / 2; // centered horizontally
  const y = height * NAME_Y_FACTOR; // above the middle line based on factor

  // Draw the name
  ctx.fillText(name, x, y);

  // Create a download link
  const link = document.createElement("a");
  link.download = `certificate-${sanitizeFilename(name)}.png`;
  link.href = canvas.toDataURL("image/png");
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function sanitizeFilename(text) {
  return text.replace(/[^a-z0-9_\-]+/gi, "_").toLowerCase();
}
