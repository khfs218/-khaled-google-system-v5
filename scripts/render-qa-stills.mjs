import { execSync } from "node:child_process";
import fs from "node:fs";

fs.mkdirSync("out/qa", { recursive: true });

const frames = [
  { frame: 20, name: "01_scene1_topdown_invoice" },
  { frame: 68, name: "02_scene1_3d_parallax_slam" },
  { frame: 175, name: "03_scene2_spotify_counter_roll" },
  { frame: 272, name: "04_scene3_bento_6_logos" },
  { frame: 390, name: "05_scene4_instagram_caption" },
  { frame: 560, name: "06_scene5_sunlit_imessage" },
  { frame: 748, name: "07_scene6_night_clock_rack_focus" },
  { frame: 855, name: "08_scene7_apple_notes" },
  { frame: 1055, name: "09_scene8_stepper_pendulum" },
  { frame: 1580, name: "10_scene11_cold_phone_occlusion" },
  { frame: 2345, name: "11_scene13_fire_climax_matte" },
  { frame: 2422, name: "12_scene13_crt_flash" },
  { frame: 2610, name: "13_scene14_outro_khaled_phone" },
];

for (const { frame, name } of frames) {
  console.log(`Rendering QA still: ${name} (frame ${frame})...`);
  execSync(
    `npx remotion still src/index.ts KhaledGoogleSystem60fps out/qa/${name}.png --frame=${frame} --overwrite`,
    { stdio: "inherit" }
  );
}
console.log("All 13 QA stills rendered into out/qa/");
