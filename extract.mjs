import ffmpeg from 'ffmpeg-static';
import { execSync } from 'child_process';
import { existsSync, mkdirSync } from 'fs';

const videoPath = 'video.mp4';
const outputDir = 'public/frames';

if (!existsSync(outputDir)) {
  mkdirSync(outputDir, { recursive: true });
}

console.log(`Extracting frames from ${videoPath} to ${outputDir} using ${ffmpeg}...`);

try {
  // Extracting at 15 FPS to keep file sizes manageable
  // %03d.jpg outputs frame_001.jpg, frame_002.jpg, etc.
  execSync(`"${ffmpeg}" -i ${videoPath} -vf fps=15 -q:v 2 ${outputDir}/frame_%03d.jpg -y`);
  console.log("Extraction complete!");
} catch (e) {
  console.error("FFmpeg extraction failed:", e.message);
}
