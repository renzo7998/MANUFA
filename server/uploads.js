const fs = require("fs");
const path = require("path");

const UPLOAD_DIR = path.join(__dirname, "uploads");
fs.mkdirSync(UPLOAD_DIR, { recursive: true });

const MAX_IMAGE_BYTES = 2 * 1024 * 1024;
const IMAGE_TYPES = { png: "png", jpeg: "jpg", webp: "webp", gif: "gif" };
let counter = 0;

// Saves a browser data URL as a real file. Returns "/uploads/<name>".
function saveImage(prefix, dataUrl) {
  const match = /^data:image\/(png|jpeg|webp|gif);base64,([A-Za-z0-9+/=]+)$/.exec(
    String(dataUrl || "")
  );
  if (!match) throw new Error("Please upload PNG, JPG, WEBP or GIF images only.");

  const buffer = Buffer.from(match[2], "base64");
  if (buffer.length > MAX_IMAGE_BYTES) {
    throw new Error("Each image must be smaller than 2MB.");
  }

  counter += 1;
  const filename = `${prefix}-${Date.now()}-${counter}.${IMAGE_TYPES[match[1]]}`;
  fs.writeFileSync(path.join(UPLOAD_DIR, filename), buffer);
  return "/uploads/" + filename;
}

function deleteUpload(urlPath) {
  if (!urlPath || !String(urlPath).startsWith("/uploads/")) return;
  fs.unlink(path.join(UPLOAD_DIR, path.basename(urlPath)), function () {});
}

module.exports = { UPLOAD_DIR, saveImage, deleteUpload };
