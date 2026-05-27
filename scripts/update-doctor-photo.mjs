/**
 * Upload new doctor photo to Supabase Storage and update the doctor record.
 * Usage: node scripts/update-doctor-photo.mjs <doctor-name-fragment> <image-path>
 * Example: node scripts/update-doctor-photo.mjs "jose emanuel" "/path/to/photo.jpg"
 */
import { createClient } from "@supabase/supabase-js";
import * as dotenv from "dotenv";
import { join, dirname, extname } from "path";
import { fileURLToPath } from "url";
import { readFileSync } from "fs";

const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: join(__dirname, "../.env.local") });

const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);

const nameFragment = process.argv[2];
const imagePath = process.argv[3];

if (!nameFragment || !imagePath) {
  console.error("Usage: node update-doctor-photo.mjs <name-fragment> <image-path>");
  process.exit(1);
}

// Find the doctor
const { data: doctors } = await sb.from("doctors").select("id, slug, name, photo").ilike("name", `%${nameFragment}%`);

if (!doctors?.length) {
  console.error("No doctor found matching:", nameFragment);
  process.exit(1);
}

const doctor = doctors[0];
console.log(`Found: ${doctor.name} (${doctor.slug})`);
console.log(`Current photo: ${doctor.photo}`);

// Upload new image
const imageBuffer = readFileSync(imagePath);
const ext = extname(imagePath).toLowerCase().replace(".", "");
const mimeType = ext === "jpg" || ext === "jpeg" ? "image/jpeg" : ext === "png" ? "image/png" : "image/webp";
const storagePath = `doctors/${doctor.slug}.jpg`;

console.log(`\nUploading to Supabase Storage: ${storagePath}`);

const { error: uploadError } = await sb.storage
  .from("madeira-media")
  .upload(storagePath, imageBuffer, { contentType: mimeType, upsert: true });

if (uploadError) {
  console.error("Upload failed:", uploadError.message);
  process.exit(1);
}

const { data: urlData } = sb.storage.from("madeira-media").getPublicUrl(storagePath);
const publicUrl = urlData.publicUrl;
console.log(`Public URL: ${publicUrl}`);

// Update doctor record
const { error: updateError } = await sb.from("doctors").update({ photo: publicUrl }).eq("id", doctor.id);

if (updateError) {
  console.error("DB update failed:", updateError.message);
  process.exit(1);
}

console.log(`\n✅ Done — ${doctor.name} photo updated successfully!`);
