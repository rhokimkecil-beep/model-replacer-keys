// ================================================================
//  KEY VALIDATOR API — Vercel Serverless
//  Endpoint: POST /api/validate
//  Body: { "key": "XXXX-XXXX" }
// ================================================================

// Daftar key yang valid — tambah/hapus di sini
const VALID_KEYS = {
  "NEXARA-2025-ALPHA": { user: "Admin",    expires: null },
  "PRIME-STUDIO-001":  { user: "Member1",  expires: "2025-12-31" },
  "MR-VIP-ACCESS":     { user: "VIP User", expires: null },
  // Tambah key baru:
  // "KEY-BARU-XXXX": { user: "Nama", expires: null },
};

export default function handler(req, res) {
  // CORS — izinkan dari mana saja (termasuk Roblox Studio)
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({ valid: false, message: "Method not allowed" });
  }

  const { key } = req.body;

  if (!key || typeof key !== "string") {
    return res.status(400).json({ valid: false, message: "No key provided" });
  }

  const trimmed = key.trim().toUpperCase();
  const entry   = VALID_KEYS[trimmed];

  if (!entry) {
    return res.status(200).json({ valid: false, message: "Invalid key" });
  }

  // Cek expiry date kalau ada
  if (entry.expires) {
    const now     = new Date();
    const expDate = new Date(entry.expires);
    if (now > expDate) {
      return res.status(200).json({ valid: false, message: "Key expired" });
    }
  }

  return res.status(200).json({
    valid:   true,
    message: "Access granted",
    user:    entry.user,
  });
}
