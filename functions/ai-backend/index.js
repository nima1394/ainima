
export default async ({ req, res, log }) => {
  log("Ainima backend started");

  if (req.method === "GET") {
    return res.json({
      ok: true,
      service: "ainima-ai-backend",
      message: "Backend is running"
    });
  }

  return res.json(
    { ok: false, error: "Method not allowed" },
    405
  );
};
