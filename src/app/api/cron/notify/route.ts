import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import webpush from "web-push";

function setupVapid(): boolean {
  const publicKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;
  const privateKey = process.env.VAPID_PRIVATE_KEY;
  const subject = process.env.VAPID_SUBJECT;
  if (!publicKey || !privateKey || !subject) {
    return false;
  }
  webpush.setVapidDetails(subject, publicKey, privateKey);
  return true;
}

export async function GET(req: NextRequest) {
  const authHeader = req.headers.get("authorization");
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const todayEntry = await prisma.diaryEntry.findUnique({
    where: { date: today },
  });

  if (todayEntry) {
    return NextResponse.json({ message: "Entry already exists for today" });
  }

  const subscriptions = await prisma.pushSubscription.findMany();

  if (!setupVapid()) {
    return NextResponse.json(
      { error: "VAPID configuration missing" },
      { status: 500 }
    );
  }

  const payload = JSON.stringify({
    title: "📔 Nhật ký của bạn đang chờ!",
    body: "Hôm nay bạn cảm thấy thế nào? Hãy ghi lại khoảnh khắc này nhé! 💙",
    icon: "/icon-192.png",
  });

  const results = await Promise.allSettled(
    subscriptions.flatMap((sub) => {
      try {
        return [webpush.sendNotification(JSON.parse(sub.subscription), payload)];
      } catch (err) {
        console.error(`Failed to parse subscription ${sub.endpoint}:`, err);
        return [];
      }
    })
  );

  return NextResponse.json({
    sent: results.filter((r) => r.status === "fulfilled").length,
    failed: results.filter((r) => r.status === "rejected").length,
  });
}
