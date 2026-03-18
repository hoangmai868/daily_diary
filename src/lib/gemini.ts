import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function getEmpathyMessage(mood: string, content: string): Promise<string | null> {
  const negativeKeywords = ["ốm", "mệt", "buồn", "tệ", "chán", "đau", "stress", "lo lắng", "tiêu cực", "tức", "cáu", "khóc"];
  const moodKeywords = ["sad", "sick", "angry", "stressed", "tired", "bad"];

  const isNegative = negativeKeywords.some((kw) =>
    content.toLowerCase().includes(kw) || mood.toLowerCase().includes(kw)
  ) || moodKeywords.some((kw) => mood.toLowerCase().includes(kw));

  if (!isNegative) return null;

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const safeMood = mood.replace(/[^\p{L}\p{N}\s]/gu, "").slice(0, 50);
    const safeContent = content.replace(/[^\p{L}\p{N}\s.,!?]/gu, "").slice(0, 200);
    const prompt = `Người dùng đang viết nhật ký với tâm trạng ${safeMood} và nội dung: ${safeContent}. 
    Hãy viết một câu phản hồi quan tâm (Empathy Message) ngắn gọn (1-2 câu), ấm áp, tiếng Việt, như một người bạn thân đang an ủi. 
    Không dùng dấu ngoặc kép. Chỉ trả về câu phản hồi, không giải thích thêm.`;

    const result = await model.generateContent(prompt);
    return result.response.text().trim();
  } catch {
    return "Hôm nay có vẻ không dễ dàng, hãy chăm sóc bản thân nhé! 💙";
  }
}
