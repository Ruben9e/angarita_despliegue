/**
 * Serverless Function de Vercel equivalente a HolaController (/api/hola).
 * No usa base de datos: responde directamente en memoria.
 */
export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(204).end();
  }

  if (req.method === "GET") {
    return res.status(200).json({
      mensaje: "API desplegada en Vercel correctamente",
      estado: "OK",
      fecha: new Date().toISOString(),
    });
  }

  if (req.method === "POST") {
    const body = await parseJsonBody(req);
    const nombre = typeof body?.nombre === "string" ? body.nombre.trim() : "";

    if (!nombre) {
      return res.status(400).json({
        mensaje: "Debes enviar un nombre válido",
        estado: "ERROR",
      });
    }

    return res.status(200).json({
      mensaje: `Hola, ${nombre}. El backend en Vercel respondió correctamente.`,
      estado: "OK",
      fecha: new Date().toISOString(),
    });
  }

  res.setHeader("Allow", ["GET", "POST", "OPTIONS"]);
  return res.status(405).json({
    mensaje: `Método ${req.method} no permitido`,
    estado: "ERROR",
  });
}

async function parseJsonBody(req) {
  if (req.body && typeof req.body === "object") {
    return req.body;
  }
  if (typeof req.body === "string") {
    try {
      return JSON.parse(req.body);
    } catch {
      return {};
    }
  }

  const chunks = [];
  for await (const chunk of req) {
    chunks.push(chunk);
  }
  const raw = Buffer.concat(chunks).toString("utf8");
  if (!raw) {
    return {};
  }
  try {
    return JSON.parse(raw);
  } catch {
    return {};
  }
}
