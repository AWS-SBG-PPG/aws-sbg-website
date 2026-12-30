import { readFile, readdir, rename, rm, writeFile } from "node:fs/promises";

const parts = new URL("../media/techno-kreaticon-4/", import.meta.url);
const publicVideo = new URL("../public/techno-kreaticon-4.mp4", import.meta.url);
const temporaryVideo = new URL(`../public/.techno-kreaticon-4.${process.pid}.tmp`, import.meta.url);
const filenames = (await readdir(parts)).filter((name) => /^part-\d{2}$/.test(name)).sort();
if (filenames.length === 0) throw new Error("Missing Techno Kreaticon video parts.");

const buffers = await Promise.all(filenames.map((name) => readFile(new URL(name, parts))));
try {
  await writeFile(temporaryVideo, Buffer.concat(buffers));
  await rename(temporaryVideo, publicVideo);
} finally {
  await rm(temporaryVideo, { force: true });
}
