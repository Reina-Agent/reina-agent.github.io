// Authentic procedural pixel-art icon engine from Reina's appIconArt.ts
// Default state: portrait × white cat × candy (樱花甜莓)

const PORTRAIT_32 = [
  "................................",
  "................................",
  "...............LC...............",
  "...........C...LC...C...........",
  "...........CC.LLCC.CC...........",
  "....###....CCLLCCCDCC....###....",
  "...#BHH#...CLLCRRCCDC...#HHB#...",
  "...#BBBH##.CCTCRRCTCC.##HBBB#...",
  "...#BE#BHH#CDCCCCCCDC#HHB#EB#...",
  "...#BEE#BBH##########HBB#EEB#...",
  "...#BEEE#BBHHHHHHHHHHBB#EEEB#...",
  "...#BEE#HHBBBBBBBBBBBBHH#EEB#...",
  "...#BE#HBBBBBBBBBBBBBBBBH#EB#...",
  "...#B#HBBBBBBBBBBBBBBBBBBH#B#...",
  "...#BHBBBBBBBBBBBBBBBBBBBBHB#...",
  "...#HBBBBBBBBBBBBBBBBBBBBBBH#...",
  "...#HBBBBBBBBBBBBBBBBBBBBBBH#...",
  "...#HBBB@@@BBBBBBBBBB@@@BBBH#...",
  "...#HBB@*@@IBBBBBBBB@*@@IBBH#...",
  "..#HBBB@@@@IBBBBBBBB@@@@IBBBH#..",
  "..#HBBB@II@IBBBBBBBB@II@IBBBH#..",
  "..#SBBBB@@@BBBB@@BBBB@@@BBBBS#..",
  "..#SBBKKKBBBB@B@@B@BBBBKKKBBS#..",
  "..#SSBKKKBBBBB@BB@BBBBBKKKBSS#..",
  "...#SSBBBBBBBBBBBBBBBBBBBBSS#...",
  "....#SSBBBBBBBBBBBBBBBBBBSS#....",
  ".....#SSSSBBBBBBBBBBBBSSSS#.....",
  "......##SSSSSSSSSSSSSSSS##......",
  ".......####SSSSSSSSSS####.......",
  "......#HBBB#SSSSSSSS#BBBH#......",
  ".....#HBBBBB#BBBBBB#BBBBBH#.....",
  ".....#SB#B#B#BBBBBB#B#B#BS#.....",
];

const FULL_44 = [
  "............................................",
  "............................................",
  "............................................",
  "............................................",
  "............................................",
  ".....................LC.....................",
  ".................C...LC...C.................",
  ".................CC.LLCC.CC.................",
  "...........###...CCLLCCCDCC...###...........",
  "..........#BHH#..CLLCRRCCDC..#HHB#..........",
  "..........#BBBH#.CCTCRRCTCC.#HBBB#..........",
  "..........#BE#BH#CDCCCCCCDC#HB#EB#..........",
  "..........#BEE#BB##########BB#EEB#..........",
  "..........#BEE#BHHHHHHHHHHHHB#EEB#..........",
  "..........#BE#HBBBBBBBBBBBBBBH#EB#..........",
  "..........#B#HBBBBBBBBBBBBBBBBH#B#..........",
  "..........#HBBBBBBBBBBBBBBBBBBBBH#..........",
  "..........#HBBBBBBBBBBBBBBBBBBBBH#..........",
  "..........#HBBB@@@BBBBBBBB@@@BBBH#..........",
  "..........#HBB@*@@IBBBBBB@*@@IBBH#..........",
  ".........#HBBB@@@@IBBBBBB@@@@IBBBH#.........",
  ".........#HBBB@II@IBB@@BB@II@IBBBH#.........",
  ".........#SBBKK@@@B@B@@B@B@@@KKBBS#.........",
  ".........#SSBKKBBBBB@BB@BBBBBKKBSS#.........",
  "..........#SSBBBBBBBBBBBBBBBBBBSS#..........",
  "...........#SSSBBBBBBBBBBBBBBSSS#...........",
  "............###SSSSSSSSSSSSSS###............",
  ".............#WWWWWWGGWWWWWW#........###....",
  "............#B##WWWWGGWWWW##B#......#BHH#...",
  "...........#HB#B###WWWW###B#BB#....#BBBB#...",
  "..........#HBB#BBBBBBBBBBBB#BBB#...#BBBS#...",
  "..........#BB#HBBBBBBBBBBBBBB#BB#.#BBBS#....",
  "...........##SBBBBBBBBBBBBBBBS##.#BBSS#.....",
  "............#SSBBBBBBBBBBBBBBSS##BBSS#......",
  "............#SSSBBBBBBBBBBBBSSSSBBSS#.......",
  ".............#SSSSBBBBBBBBSSSSSSSSS#........",
  ".............#SSSSSSSSSSSSSSSSS####.........",
  ".............#BBBS########SBBB#.............",
  ".............#BBBS#......#SBBB#.............",
  "..............####........####..............",
  "............................................",
  "............................................",
  "............................................",
  "............................................",
];

export const CATS = [
  { id: "white", zh: "白猫", en: "White", dot: "#FBFCFF" },
  { id: "black", zh: "黑猫", en: "Black", dot: "#2D3244" },
  { id: "prism", zh: "虹彩", en: "Prism", dot: "linear-gradient(135deg,#9DFC3E,#35E8F7,#B96BFF)" },
  { id: "lime", zh: "青柠", en: "Lime", dot: "#95F739" },
  { id: "cyan", zh: "冰晶", en: "Cyan", dot: "#3CEBFF" },
  { id: "sakura", zh: "樱粉", en: "Sakura", dot: "#FF80B8" },
  { id: "violet", zh: "赛博紫", en: "Violet", dot: "#A86BFF" },
  { id: "ginger", zh: "奶橘", en: "Ginger", dot: "#FFA142" },
];

export const BGS = [
  { id: "candy", zh: "樱花甜莓", en: "Candy", dark: false, dot: "linear-gradient(180deg,#8B7BFF,#6BD8FF,#96F2E8,#FFE2A0)" },
  { id: "obsidian", zh: "黑曜石", en: "Obsidian", dark: true, dot: "#13151E" },
  { id: "sunset", zh: "落日极光", en: "Sunset", dark: false, dot: "linear-gradient(180deg,#4C39C7,#FF5B8D,#FFB042)" },
  { id: "rainbow", zh: "彩虹晴空", en: "Rainbow", dark: false, dot: "linear-gradient(180deg,#2EA8FF,#76F08A,#FFF1A8)" },
  { id: "starlight", zh: "深紫星夜", en: "Starlight", dark: true, dot: "linear-gradient(180deg,#181642,#462F94)" },
  { id: "arcade", zh: "复古街机", en: "Arcade", dark: true, dot: "linear-gradient(180deg,#161F52,#1B4685,#8A2B78)" },
  { id: "mint", zh: "薄荷晴空", en: "Mint", dark: false, dot: "linear-gradient(180deg,#2CC8FF,#7CF7B2,#B8FA66)" },
  { id: "porcelain", zh: "素白瓷", en: "Porcelain", dark: false, dot: "linear-gradient(180deg,#FFFFFF,#E8EBF3)" },
];

const PALETTES = {
  black: {
    outline: "#0E1018", darkBgRim: "#5B6587", body: "#2D3244", highlight: "#525C7A", shade: "#1E2230",
    ear: "#FF7597", cheek: "#FF6B8B", eye: "#08090F", iris: "#FFD24C", glint: "#FFFFFF",
    crown: "#FFBA24", crownL: "#FFE47A", crownD: "#D47B0A", gemR: "#FF4785", gemT: "#3CEBFF",
    bow: "#FF5678", bowG: "#FFD447",
  },
  white: {
    outline: "#4B4869", body: "#FBFCFF", highlight: "#FFFFFF", shade: "#DCE1F0",
    ear: "#FFA6C1", cheek: "#FF87AB", eye: "#1D1B30", iris: "#1D1B30", glint: "#FFFFFF",
    crown: "#FFBA24", crownL: "#FFE47A", crownD: "#D47B0A", gemR: "#FF4785", gemT: "#3CEBFF",
    bow: "#FF6188", bowG: "#52E8FF",
  },
  prism: {
    prism: true, outline: "#23254A",
    ear: "#FF7896", cheek: "#FF6F8E", eye: "#16182C", iris: "#16182C", glint: "#FFFFFF",
    crown: "#FFC832", crownL: "#FFF2A6", crownD: "#DF8F14", gemR: "#FF4785", gemT: "#3CEBFF",
    bow: "#FF5F7A", bowG: "#FFD447",
  },
  lime: {
    outline: "#0D6E55", body: "#95F739", highlight: "#56F6E8", shade: "#35CC6D",
    ear: "#FF7A94", cheek: "#FF6F8A", eye: "#16182B", iris: "#16182B", glint: "#FFFFFF",
    crown: "#FFC832", crownL: "#FFF2A6", crownD: "#DF8F14", gemR: "#FF4785", gemT: "#3CEBFF",
    bow: "#FF5272", bowG: "#42EAFF",
  },
  cyan: {
    outline: "#135FA8", body: "#3CEBFF", highlight: "#C7FAFF", shade: "#1EB4E8",
    ear: "#FF7A98", cheek: "#FF6E8E", eye: "#141830", iris: "#141830", glint: "#FFFFFF",
    crown: "#FFC832", crownL: "#FFF2A6", crownD: "#DF8F14", gemR: "#FF4785", gemT: "#8DF536",
    bow: "#FF5678", bowG: "#FFE066",
  },
  sakura: {
    outline: "#962B66", body: "#FF80B8", highlight: "#FFD0E8", shade: "#E85598",
    ear: "#FFF0F5", cheek: "#FF5A7E", eye: "#24142E", iris: "#24142E", glint: "#FFFFFF",
    crown: "#FFC832", crownL: "#FFF2A6", crownD: "#DF8F14", gemR: "#FF4785", gemT: "#4FF5D2",
    bow: "#64D2FF", bowG: "#FFE066",
  },
  violet: {
    outline: "#441E8A", body: "#A86BFF", highlight: "#DFC2FF", shade: "#7C42E8",
    ear: "#FF85B3", cheek: "#FF6B9E", eye: "#17112E", iris: "#17112E", glint: "#FFFFFF",
    crown: "#FFC832", crownL: "#FFF2A6", crownD: "#DF8F14", gemR: "#FF4785", gemT: "#3CEBFF",
    bow: "#FF5F90", bowG: "#52E8FF",
  },
  ginger: {
    outline: "#853816", body: "#FFA142", highlight: "#FFE08C", shade: "#E67322",
    ear: "#FFB0C0", cheek: "#FF6978", eye: "#241510", iris: "#241510", glint: "#FFFFFF",
    crown: "#FFD038", crownL: "#FFF4AD", crownD: "#E09114", gemR: "#FF4785", gemT: "#3CEBFF",
    bow: "#38C8FF", bowG: "#FFE066",
  },
};

function prismFurColor(x, y, n, role) {
  const t = (x * 0.62 + y * 0.72) / (n * 1.15);
  if (role === "H") return t < 0.42 ? "#D2FF85" : t < 0.72 ? "#96FAFF" : "#E3B8FF";
  if (role === "S") return t < 0.36 ? "#48D96C" : t < 0.66 ? "#26BCE8" : "#944CF2";
  if (t < 0.32) return "#9DFC3E";
  if (t < 0.44) return "#68F59A";
  if (t < 0.68) return "#35E8F7";
  if (t < 0.8) return "#6BB5FF";
  return "#B96BFF";
}

function drawPlusSparkle(ctx, sx, sy, color, n) {
  ctx.fillStyle = color;
  for (const [dx, dy] of [[0, 0], [-1, 0], [1, 0], [0, -1], [0, 1]]) {
    const x = sx + dx;
    const y = sy + dy;
    if (x >= 0 && x < n && y >= 0 && y < n) ctx.fillRect(x, y, 1, 1);
  }
}

function paintBg(ctx, bg, n) {
  if (bg === "obsidian") {
    ctx.fillStyle = "#13151E";
    ctx.fillRect(0, 0, n, n);
    if (n > 36) {
      drawPlusSparkle(ctx, 6, 6, "#3CEBFF", n);
      drawPlusSparkle(ctx, n - 7, 6, "#FF6E9C", n);
      drawPlusSparkle(ctx, 5, n - 9, "#FFD447", n);
      drawPlusSparkle(ctx, n - 6, n - 11, "#B96BFF", n);
    } else {
      drawPlusSparkle(ctx, 5, 3, "#3CEBFF", n);
      drawPlusSparkle(ctx, n - 6, 3, "#FF6E9C", n);
      ctx.fillStyle = "#FFD447";
      ctx.fillRect(8, 2, 1, 1);
      ctx.fillStyle = "#B96BFF";
      ctx.fillRect(n - 9, 2, 1, 1);
    }
    return;
  }
  if (bg === "sunset") {
    const bands = ["#4C39C7", "#7A42CF", "#C947B0", "#FF5B8D", "#FF8663", "#FFB042"];
    for (let y = 0; y < n; y++) {
      for (let x = 0; x < n; x++) {
        const dist = Math.abs(x - (n - 1) / 2) / (n / 2);
        const idx = Math.max(0, Math.min(bands.length - 1, Math.floor((y / n) * 5.6 + (1 - dist) * 0.45)));
        ctx.fillStyle = bands[idx];
        ctx.fillRect(x, y, 1, 1);
      }
    }
    return;
  }
  if (bg === "rainbow") {
    const bands = ["#2EA8FF", "#4DC6FF", "#76E8E8", "#A5F5CC", "#FFF1A8"];
    const rb = ["#FF5F87", "#FF9C47", "#FFE055", "#76F08A"];
    const cx = (n - 1) / 2;
    const cy = n * 0.68;
    for (let y = 0; y < n; y++) {
      ctx.fillStyle = bands[Math.min(bands.length - 1, Math.floor((y / n) * bands.length))];
      ctx.fillRect(0, y, n, 1);
      if (y < cy) {
        for (let x = 0; x < n; x++) {
          const r = Math.hypot(x - cx, y - cy) / n;
          let col = null;
          if (r >= 0.45 && r < 0.5) col = rb[0];
          else if (r >= 0.4 && r < 0.45) col = rb[1];
          else if (r >= 0.35 && r < 0.4) col = rb[2];
          else if (r >= 0.3 && r < 0.35) col = rb[3];
          if (col) {
            ctx.fillStyle = col;
            ctx.fillRect(x, y, 1, 1);
          }
        }
      }
    }
    drawPlusSparkle(ctx, n > 36 ? 6 : 4, 3, "#FFFDE0", n);
    drawPlusSparkle(ctx, n - (n > 36 ? 7 : 5), 4, "#FFFDE0", n);
    return;
  }
  if (bg === "starlight") {
    const bands = ["#181642", "#241D5E", "#33257A", "#462F94"];
    for (let y = 0; y < n; y++) {
      ctx.fillStyle = bands[Math.min(bands.length - 1, Math.floor((y / n) * bands.length))];
      ctx.fillRect(0, y, n, 1);
    }
    drawPlusSparkle(ctx, n > 36 ? 7 : 5, n > 36 ? 6 : 3, "#FFE066", n);
    drawPlusSparkle(ctx, n - (n > 36 ? 7 : 6), n > 36 ? 5 : 3, "#52E8FF", n);
    return;
  }
  if (bg === "arcade") {
    const bands = ["#161F52", "#1B4685", "#5C2670", "#8A2B78"];
    for (let y = 0; y < n; y++) {
      const yf = (y / n) * (bands.length - 1);
      const i0 = Math.min(bands.length - 2, Math.floor(yf));
      const frac = yf - i0;
      for (let x = 0; x < n; x++) {
        const useNext = frac > 0.72 && (x + y) % 2 === 0;
        ctx.fillStyle = bands[i0 + (useNext ? 1 : 0)];
        ctx.fillRect(x, y, 1, 1);
      }
    }
    drawPlusSparkle(ctx, n > 36 ? 6 : 5, n > 36 ? 6 : 3, "#FFE066", n);
    drawPlusSparkle(ctx, n - (n > 36 ? 7 : 6), n > 36 ? 7 : 3, "#6CF2FF", n);
    return;
  }
  const flat = {
    candy: ["#8B7BFF", "#6BD8FF", "#96F2E8", "#FFE2A0"],
    mint: ["#2CC8FF", "#4BE6EA", "#7CF7B2", "#B8FA66"],
    porcelain: ["#FFFFFF", "#F7F8FC", "#EFF1F7", "#E8EBF3"],
  };
  const bands = flat[bg] || flat.candy;
  for (let y = 0; y < n; y++) {
    ctx.fillStyle = bands[Math.min(bands.length - 1, Math.floor((y / n) * bands.length))];
    ctx.fillRect(0, y, n, 1);
  }
}

export function drawReinaIcon(canvas, { style = "portrait", cat = "white", bg = "candy" } = {}) {
  const grid = style === "portrait" ? PORTRAIT_32 : FULL_44;
  const n = grid.length;
  const darkBg = bg === "obsidian" || bg === "starlight" || bg === "arcade";
  const pal = PALETTES[cat] || PALETTES.white;

  const off = document.createElement("canvas");
  off.width = n;
  off.height = n;
  const pctx = off.getContext("2d");
  paintBg(pctx, bg, n);

  for (let y = 0; y < n; y++) {
    const row = grid[y];
    for (let x = 0; x < n; x++) {
      const ch = row[x];
      if (ch === ".") continue;
      let color;
      switch (ch) {
        case "#": color = darkBg && pal.darkBgRim ? pal.darkBgRim : pal.outline; break;
        case "B":
        case "H":
        case "S":
          color = pal.prism ? prismFurColor(x, y, n, ch) : ch === "B" ? pal.body : ch === "H" ? pal.highlight : pal.shade;
          break;
        case "E": color = pal.ear; break;
        case "K": color = pal.cheek; break;
        case "@": color = pal.eye; break;
        case "I": color = pal.iris; break;
        case "*": color = pal.glint; break;
        case "C": color = pal.crown; break;
        case "L": color = pal.crownL; break;
        case "D": color = pal.crownD; break;
        case "R": color = pal.gemR; break;
        case "T": color = pal.gemT; break;
        case "W": color = pal.bow; break;
        case "G": color = pal.bowG; break;
      }
      if (color) {
        pctx.fillStyle = color;
        pctx.fillRect(x, y, 1, 1);
      }
    }
  }

  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(off, 0, 0, canvas.width, canvas.height);
}
