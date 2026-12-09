// 손글씨 사진을 보관용으로 정리하는 스크립트
// 사용법: node scripts/handwriting/prepare-images.ts <폴더명>
//   handwriting/inbox/<폴더명>/ 의 사진을 파일 수정 시각순(같으면 이름순)으로
//   방향 보정 + 긴 변 2200px 리사이즈 + JPEG 변환해서
//   handwriting/processed/<폴더명>/01.jpg, 02.jpg ... 로 저장하고 inbox 폴더를 지운다.
//   페이지 순서와 최종 slug 폴더명은 판독 후 /handwriting 스킬이 정리한다.

/* eslint-disable no-console -- CLI 스크립트라 콘솔 출력이 결과다 */

import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const IMAGE_EXT = new Set([".jpg", ".jpeg", ".png", ".webp", ".heic", ".heif"]);
const MAX_EDGE = 2200;

async function main() {
  const name = process.argv[2];
  if (!name) throw new Error("사용법: pnpm handwriting:prepare <폴더명>");

  const src = path.join("handwriting/inbox", name);
  const dest = path.join("handwriting/processed", name);
  if (!fs.existsSync(src)) throw new Error(`폴더가 없습니다: ${src}`);
  if (fs.existsSync(dest)) throw new Error(`이미 처리된 폴더입니다: ${dest}`);

  const mtime = (f: string) => fs.statSync(path.join(src, f)).mtimeMs;
  const files = fs
    .readdirSync(src)
    .filter(f => IMAGE_EXT.has(path.extname(f).toLowerCase()))
    .sort(
      (a, b) =>
        mtime(a) - mtime(b) || a.localeCompare(b, undefined, { numeric: true })
    );
  if (files.length === 0) throw new Error(`이미지가 없습니다: ${src}`);

  // 전부 변환에 성공한 뒤에만 저장한다 (중간 실패 시 inbox 보존)
  const outputs = await Promise.all(
    files.map(file =>
      sharp(path.join(src, file))
        .rotate()
        .resize(MAX_EDGE, MAX_EDGE, { fit: "inside", withoutEnlargement: true })
        .jpeg({ quality: 85 })
        .toBuffer()
        .catch(err => {
          throw new Error(`${file} 변환 실패: ${err.message}`);
        })
    )
  );

  fs.mkdirSync(dest, { recursive: true });
  outputs.forEach((buf, i) => {
    const name = `${String(i + 1).padStart(2, "0")}.jpg`;
    fs.writeFileSync(path.join(dest, name), buf);
    console.log(`${files[i]} -> ${path.join(dest, name)} (${Math.round(buf.length / 1024)}KB)`);
  });
  fs.rmSync(src, { recursive: true });
}

main().catch(err => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
