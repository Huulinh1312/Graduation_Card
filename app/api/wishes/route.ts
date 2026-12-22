import { randomUUID } from "node:crypto";

const WISHES_KEY = "uth:graduation:rsvp:wishes";

interface GuestWish {
  id: string;
  name: string;
  status: "attending" | "late";
  message: string;
  createdAt: string;
}

interface RedisResponse<T> {
  result?: T;
  error?: string;
}

function getRedisConfig() {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  return url && token ? { url, token } : null;
}

async function redisCommand<T>(command: (string | number)[]): Promise<T> {
  const config = getRedisConfig();
  if (!config) {
    throw new Error("Guestbook storage is not configured.");
  }

  const response = await fetch(config.url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(command),
    cache: "no-store",
  });
  const payload = (await response.json()) as RedisResponse<T>;

  if (!response.ok || payload.error || payload.result === undefined) {
    throw new Error(
      payload.error || `Redis request failed (${response.status}).`
    );
  }

  return payload.result;
}

function jsonResponse(body: unknown, status = 200) {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

export async function GET() {
  if (!getRedisConfig()) {
    return jsonResponse(
      { error: "Chưa cấu hình kho lưu lời chúc trên máy chủ." },
      503
    );
  }

  try {
    const storedWishes = await redisCommand<string[]>([
      "LRANGE",
      WISHES_KEY,
      0,
      -1,
    ]);
    const wishes = storedWishes.map((wish) => JSON.parse(wish) as GuestWish);
    return jsonResponse({ wishes });
  } catch (error) {
    console.error("Failed to load RSVP wishes:", error);
    return jsonResponse(
      { error: "Không thể tải lời chúc lúc này. Vui lòng thử lại." },
      500
    );
  }
}

export async function POST(request: Request) {
  if (!getRedisConfig()) {
    return jsonResponse(
      { error: "Chưa cấu hình kho lưu lời chúc trên máy chủ." },
      503
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ error: "Dữ liệu gửi lên không hợp lệ." }, 400);
  }

  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return jsonResponse({ error: "Dữ liệu gửi lên không hợp lệ." }, 400);
  }

  const { name, status, message } = body as Record<string, unknown>;
  const trimmedName = typeof name === "string" ? name.trim() : "";
  const trimmedMessage = typeof message === "string" ? message.trim() : "";

  if (
    trimmedName.length < 1 ||
    trimmedName.length > 80 ||
    (status !== "attending" && status !== "late") ||
    trimmedMessage.length < 1 ||
    trimmedMessage.length > 1000
  ) {
    return jsonResponse(
      { error: "Vui lòng kiểm tra tên, trạng thái tham dự và lời chúc." },
      400
    );
  }

  const wish: GuestWish = {
    id: randomUUID(),
    name: trimmedName,
    status,
    message: trimmedMessage,
    createdAt: new Intl.DateTimeFormat("vi-VN", {
      hour: "2-digit",
      minute: "2-digit",
      day: "2-digit",
      month: "2-digit",
    }).format(new Date()),
  };

  try {
    await redisCommand<number>(["LPUSH", WISHES_KEY, JSON.stringify(wish)]);
    return jsonResponse({ wish }, 201);
  } catch (error) {
    console.error("Failed to save RSVP wish:", error);
    return jsonResponse(
      { error: "Không thể lưu lời chúc lúc này. Vui lòng thử lại." },
      500
    );
  }
}
