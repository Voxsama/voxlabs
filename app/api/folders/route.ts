import { body, handle, json } from "@/lib/http";
import { createFolder, deleteFolder, listFolders } from "@/lib/store";

export const GET = handle(async () => {
  return json({ folders: listFolders() });
});

export const POST = handle(async (req: Request) => {
  const b = await body<{ name?: string }>(req);
  const folder = createFolder(b?.name ?? "");
  return json({ folder }, 201);
});

export const DELETE = handle(async (req: Request) => {
  const { searchParams } = new URL(req.url);
  const name = searchParams.get("name") ?? "";
  deleteFolder(name);
  return json({ ok: true });
});
