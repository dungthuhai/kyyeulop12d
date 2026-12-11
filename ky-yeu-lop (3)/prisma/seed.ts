/**
 * Seed dữ liệu mẫu cho Kỷ Yếu Lớp.
 * Chạy: npm run db:seed
 *
 * - Setting: tên lớp, trường, năm học (đổi thoải mái trong file này)
 * - 37 thành viên lớp 12D THPT Quang Hà với avatar từ /public/seed/avatars
 * - 4 mốc timeline mẫu + 4 lời chúc mẫu
 *
 * Seed XÓA dữ liệu cũ của các bảng (trừ Setting là upsert) — chỉ chạy khi muốn làm lại từ đầu.
 */
import { PrismaClient } from "@prisma/client";
import { readFileSync } from "fs";
import path from "path";

const prisma = new PrismaClient();

type SeedImage = {
  key: string;
  name: string;
  file: string;
  blur: string;
  width: number;
  height: number;
};

async function main() {
  const imagesPath = path.join(__dirname, "seed-images.json");
  let images: SeedImage[] = [];
  try {
    images = JSON.parse(readFileSync(imagesPath, "utf-8"));
  } catch {
    console.log("(!) Không tìm thấy seed-images.json — seed thành viên không có avatar.");
  }

  // ---- Setting: thông tin lớp ----
  const settings: Record<string, string> = {
    className: "Lớp 12D",
    schoolName: "THPT Quang Hà",
    schoolYear: "2026 – 2027",
    classPhotoUrl: "",
    classPhotoBlur: "",
    logoUrl: "",
    logoBlur: "",
  };
  for (const [key, value] of Object.entries(settings)) {
    await prisma.setting.upsert({ where: { key }, update: { value }, create: { key, value } });
  }
  console.log(`Setting: ${Object.keys(settings).length} khóa`);

  // ---- Xoá dữ liệu cũ ----
  await prisma.memberPhoto.deleteMany();
  await prisma.member.deleteMany();
  await prisma.classPhoto.deleteMany();
  await prisma.timelineEvent.deleteMany();
  await prisma.wish.deleteMany();

  // ---- Thành viên (ảnh id card thật của lớp, đặt trong public/seed/avatars) ----
  for (let i = 0; i < images.length; i++) {
    const img = images[i];
    await prisma.member.create({
      data: {
        name: img.name,
        avatar: img.file,
        avatarBlur: img.blur,
        order: i,
        bio: img.key === "nu-co-nguyet" ? "Cô giáo của lớp" : null,
      },
    });
  }
  console.log(`Member: ${images.length} thành viên`);

  // ---- Timeline mẫu ----
  const events = [
    {
      date: new Date("2026-08-10T00:00:00Z"),
      title: "Ổn định lớp 12D",
      desc: "Gặp lại nhau sau mùa hè, lại ngồi cạnh nhau trong năm học cuối cấp.",
      order: 1,
    },
    {
      date: new Date("2026-10-20T00:00:00Z"),
      title: "Hội trại truyền thống",
      desc: "Cả lớp rực rỡ sắc màu ngày hội trại, reo hò đến khản cả giọng.",
      order: 2,
    },
    {
      date: new Date("2026-11-02T00:00:00Z"),
      title: "Chụp id card kỷ yếu",
      desc: "Ngày cả lớp diện áo trắng chỉnh tề, chụp tấm id card đánh dấu năm cuối.",
      order: 3,
    },
    {
      date: new Date("2027-05-28T00:00:00Z"),
      title: "Lễ tri ân — tốt nghiệp",
      desc: "Ngày chia tay đã được hẹn trước. Hẹn gặp lại nhau muôn nơi, 12D nhé!",
      order: 4,
    },
  ];
  for (const e of events) await prisma.timelineEvent.create({ data: e });
  console.log(`Timeline: ${events.length} mốc`);

  // ---- Lời chúc mẫu ----
  const wishes = [
    { text: "Chúc lớp mình thi tốt thật nhiều điểm, mai sau ai cũng rực rỡ nhé!", author: "Nguyên" },
    { text: "Mong 12D mãi giữ được tiếng cười như bây giờ thôi.", author: "Vy" },
    { text: "Hai mươi năm nữa tụi mình họp lớp ở đúng chỗ cũ nha!", author: "Quỳnh" },
    { text: "Cảm ơn cả lớp vì một năm học cuối cấp thật đẹp.", author: "My" },
  ];
  for (const w of wishes) await prisma.wish.create({ data: w });
  console.log(`Wish: ${wishes.length} lời chúc`);

  console.log("=== SEED XONG ===");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
