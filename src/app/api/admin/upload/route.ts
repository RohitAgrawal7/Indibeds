import { NextRequest } from "next/server";
import { isAdminAuthed } from "@/backend/auth";
import { createAdminClient } from "@/lib/supabase/admin";

const MAX_BYTES = 50 * 1024;
const BUCKET = "catalog";
const ALLOWED = new Set(["image/jpeg", "image/png", "image/webp", "image/gif"]);

function safeFolder(value: string | null) {
  if (value === "categories") return "categories";
  if (value === "banners") return "banners";
  return "products";
}

function extensionFor(type: string) {
  if (type === "image/png") return "png";
  if (type === "image/webp") return "webp";
  if (type === "image/gif") return "gif";
  return "jpg";
}

export async function POST(request: NextRequest) {
  if (!(await isAdminAuthed())) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const form = await request.formData().catch(() => null);
  if (!form) {
    return Response.json({ error: "Expected multipart form data." }, { status: 400 });
  }

  const file = form.get("file");
  if (!(file instanceof File)) {
    return Response.json({ error: "Choose an image file." }, { status: 400 });
  }

  if (!ALLOWED.has(file.type)) {
    return Response.json(
      { error: "Only JPG, PNG, WebP, or GIF images are allowed." },
      { status: 400 },
    );
  }

  if (file.size > MAX_BYTES) {
    return Response.json(
      {
        error: `Image is ${(file.size / 1024).toFixed(1)} KB. Max allowed is 50 KB on the free plan.`,
        code: "image_too_large",
        maxBytes: MAX_BYTES,
      },
      { status: 413 },
    );
  }

  if (file.size === 0) {
    return Response.json({ error: "Empty file." }, { status: 400 });
  }

  const folder = safeFolder(String(form.get("folder") ?? "products"));
  const ext = extensionFor(file.type);
  const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;

  let admin;
  try {
    admin = createAdminClient();
  } catch {
    return Response.json(
      {
        error:
          "Server is missing SUPABASE_SERVICE_ROLE_KEY. Add it in .env.local to upload images.",
      },
      { status: 500 },
    );
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const { error } = await admin.storage.from(BUCKET).upload(path, buffer, {
    contentType: file.type,
    upsert: false,
    cacheControl: "31536000",
  });

  if (error) {
    const message = error.message.toLowerCase();
    if (message.includes("bucket") && message.includes("not found")) {
      return Response.json(
        {
          error:
            "Storage bucket missing. Run supabase/migrations/20261214000008_storage_catalog.sql in the SQL Editor.",
        },
        { status: 500 },
      );
    }
    return Response.json({ error: error.message }, { status: 500 });
  }

  const { data } = admin.storage.from(BUCKET).getPublicUrl(path);
  return Response.json({
    ok: true,
    url: data.publicUrl,
    path,
    bytes: file.size,
    maxBytes: MAX_BYTES,
  });
}
