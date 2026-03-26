import { PrismaClient } from "@prisma/client";

import { hashPassword } from "../src/lib/auth/password";
import { MOODS, WEATHER_TYPES, MoodKey, WeatherKey } from "../src/lib/colors";

const prisma = new PrismaClient();

const SAMPLE_EMAIL = "demo@auralog.dev";
const SAMPLE_PASSWORD = "password123";

const SAMPLE_CONTENTS = [
  "Hôm nay mình thấy nhẹ nhõm hơn sau khi hoàn thành việc quan trọng.",
  "Buổi sáng yên tĩnh, mình dành thời gian đọc sách và thư giãn.",
  "Có chút áp lực công việc nhưng vẫn ổn, mình sẽ cố gắng cân bằng.",
  "Gặp bạn bè và cười nhiều, năng lượng tích cực hơn hẳn.",
  "Trời mưa làm mình hơi trầm lại, nhưng vẫn giữ được bình tĩnh.",
  "Mình vừa học được điều mới và cảm thấy tự tin hơn.",
  "Ngày hôm nay khá đều, không có gì quá nổi bật.",
  "Một chút mệt mỏi, mình cần ngủ sớm hơn.",
  "Tâm trạng vui vì hoàn thành mục tiêu nhỏ.",
  "Buổi tối thư giãn với âm nhạc, thấy dễ chịu.",
  "Có vài việc chưa xong nhưng mình sẽ xử lý từ từ.",
  "Cảm thấy biết ơn vì có người lắng nghe mình.",
  "Không khí trong lành khiến mình thấy bình yên.",
  "Mình đã tập thể dục và thấy tràn đầy năng lượng.",
  "Hơi căng thẳng vì lịch dày nhưng mình vẫn kiểm soát được.",
  "Nhìn lại ngày hôm nay, mình thấy ổn và rõ ràng hơn.",
  "Mình dành thời gian cho gia đình và thấy ấm áp.",
  "Có chút bực bội nhưng mình đã bình tĩnh lại.",
  "Một ngày bình thường, không quá vui cũng không quá buồn.",
  "Mình cảm thấy vui vì được nghỉ ngơi và chăm sóc bản thân.",
  "Buổi chiều mưa nhẹ, tâm trạng hơi lắng xuống.",
  "Mình đã hoàn thành công việc đúng hạn và thấy tự hào.",
  "Hôm nay mình thấy hơi buồn nhưng vẫn cố gắng mỉm cười.",
  "Tâm trạng ổn định, mình tập trung vào những điều tích cực.",
  "Trời nắng đẹp, mình thấy năng lượng tích cực.",
  "Mình đã viết ra mục tiêu mới cho tuần tới.",
  "Có chút giận dữ vì hiểu lầm, nhưng đã giải quyết ổn thỏa.",
  "Một ngày nhẹ nhàng, mình cảm thấy bình yên.",
  "Mình học thêm kỹ năng mới và thấy hào hứng.",
  "Tâm trạng vui, mình muốn chia sẻ niềm vui này.",
];

function buildSeedEntries(userId: string): Array<{
  content: string;
  mood: string;
  moodColor: string;
  weather: string;
  weatherColor: string;
  summary: string;
  createdAt: Date;
  userId: string;
}> {
  const moodKeys = Object.keys(MOODS) as MoodKey[];
  const weatherKeys = Object.keys(WEATHER_TYPES) as WeatherKey[];
  const today = new Date();
  today.setHours(9, 0, 0, 0);

  return SAMPLE_CONTENTS.map((content, index) => {
    const mood = moodKeys[index % moodKeys.length];
    const weather = weatherKeys[index % weatherKeys.length];
    const createdAt = new Date(today);
    createdAt.setDate(today.getDate() - (SAMPLE_CONTENTS.length - 1 - index));

    return {
      content,
      mood,
      moodColor: MOODS[mood].hex,
      weather,
      weatherColor: WEATHER_TYPES[weather].hex,
      summary: `Ngày ${index + 1}: ${MOODS[mood].label.toLowerCase()}.`,
      createdAt,
      userId,
    };
  });
}

async function main(): Promise<void> {
  const passwordHash = await hashPassword(SAMPLE_PASSWORD);
  const user = await prisma.user.upsert({
    where: { email: SAMPLE_EMAIL },
    update: { passwordHash },
    create: { email: SAMPLE_EMAIL, passwordHash },
  });

  await prisma.entry.deleteMany({ where: { userId: user.id } });

  const entries = buildSeedEntries(user.id);
  await prisma.entry.createMany({ data: entries });

  console.log(`Seeded user ${SAMPLE_EMAIL} with ${entries.length} entries.`);
}

main()
  .catch((error) => {
    console.error("Seed failed", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
