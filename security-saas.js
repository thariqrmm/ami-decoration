/* =====================================================================
   AmiPlatform — Modul Keamanan Data Pelanggan, Vault API Key (AES-GCM),
   Asisten AI Dekorasi, & Konfigurasi Multi-Tenant SaaS
   ===================================================================== */
(function () {
  const VAULT_STORAGE_KEY = "ami_decoration_api_vault_v1";
  const SESSION_API_KEY = "ami_decoration_session_apikey_v1";
  const SAAS_CONFIG_KEY = "ami_decoration_saas_config_v1";
  const PII_MASK_PREF_KEY = "ami_decoration_pii_mask_v1";

  const PRESET_TENANTS = {
    "ami-decoration": {
      tenantId: "ami-decoration",
      brandName: "Ami Event & Decoration",
      shortCode: "AD",
      tagline: "Event Production, Rental & Decoration",
      whatsapp: "628211627319",
      promoCode: "AMIBARU10",
      promoDiscountPct: 10,
      dpPercent: 30,
      maxDailyEvents: 3,
      plan: "Pro Business SaaS",
      city: "Indonesia"
    },
    "kirana-wedding": {
      tenantId: "kirana-wedding",
      brandName: "Kirana Wedding Decor",
      shortCode: "KW",
      tagline: "Luxury Wedding & Floral Styling",
      whatsapp: "6281299887766",
      promoCode: "KIRANA15",
      promoDiscountPct: 15,
      dpPercent: 30,
      maxDailyEvents: 2,
      plan: "Enterprise SaaS",
      city: "Bandung & Jakarta"
    },
    "nusa-event": {
      tenantId: "nusa-event",
      brandName: "Nusa Event & Backdrop",
      shortCode: "NE",
      tagline: "Corporate, Birthday & Intimate Event",
      whatsapp: "6281377665544",
      promoCode: "NUSA10",
      promoDiscountPct: 10,
      dpPercent: 25,
      maxDailyEvents: 4,
      plan: "Starter SaaS",
      city: "Surabaya"
    }
  };

  function sanitizeText(str) {
    return String(str ?? "")
      .replace(/[\u0000-\u001F\u007F]/g, "")
      .replace(/<\s*\/?\s*script\b[^>]*>/gi, "")
      .trim();
  }

  function maskPhone(phone) {
    const raw = String(phone ?? "").trim();
    if (!raw) return "-";
    const digits = raw.replace(/\D/g, "");
    if (digits.length <= 6) return digits.slice(0, 2) + "••••";
    return digits.slice(0, 4) + "••••" + digits.slice(-3);
  }

  function maskAddress(address) {
    const raw = String(address ?? "").trim();
    if (!raw) return "-";
    if (raw.length <= 10) return raw.slice(0, 4) + "••••";
    const words = raw.split(/\s+/);
    if (words.length <= 2) return raw.slice(0, 6) + "••••";
    return words.slice(0, 2).join(" ") + " •••• (" + words[words.length - 1] + ")";
  }

  function isPiiMaskedDefault() {
    const raw = localStorage.getItem(PII_MASK_PREF_KEY);
    return raw === null ? true : raw === "true";
  }

  function setPiiMaskedDefault(val) {
    localStorage.setItem(PII_MASK_PREF_KEY, val ? "true" : "false");
  }

  /* Web Crypto PBKDF2 + AES-GCM 256-bit untuk proteksi API Key */
  function bytesToBase64(bytes) {
    let bin = "";
    bytes.forEach((b) => (bin += String.fromCharCode(b)));
    return btoa(bin);
  }

  function base64ToBytes(b64) {
    const bin = atob(b64);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  async function deriveAesKey(passphrase, saltBytes) {
    const enc = new TextEncoder();
    const baseKey = await crypto.subtle.importKey(
      "raw",
      enc.encode(passphrase),
      "PBKDF2",
      false,
      ["deriveKey"]
    );
    return crypto.subtle.deriveKey(
      {
        name: "PBKDF2",
        salt: saltBytes,
        iterations: 100000,
        hash: "SHA-256"
      },
      baseKey,
      { name: "AES-GCM", length: 256 },
      false,
      ["encrypt", "decrypt"]
    );
  }

  async function encryptSecret(plainText, passphrase) {
    if (!plainText || !passphrase) throw new Error("API key dan passphrase wajib diisi.");
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const key = await deriveAesKey(passphrase, salt);
    const cipherBuf = await crypto.subtle.encrypt(
      { name: "AES-GCM", iv },
      key,
      new TextEncoder().encode(plainText)
    );
    return {
      alg: "AES-256-GCM/PBKDF2-SHA256",
      salt: bytesToBase64(salt),
      iv: bytesToBase64(iv),
      cipher: bytesToBase64(new Uint8Array(cipherBuf)),
      updatedAt: new Date().toISOString()
    };
  }

  async function decryptSecret(vaultObj, passphrase) {
    if (!vaultObj || !vaultObj.cipher || !vaultObj.salt || !vaultObj.iv) {
      throw new Error("Vault API key tidak ditemukan.");
    }
    const salt = base64ToBytes(vaultObj.salt);
    const iv = base64ToBytes(vaultObj.iv);
    const cipher = base64ToBytes(vaultObj.cipher);
    const key = await deriveAesKey(passphrase, salt);
    const plainBuf = await crypto.subtle.decrypt({ name: "AES-GCM", iv }, key, cipher);
    return new TextDecoder().decode(plainBuf);
  }

  async function saveEncryptedApiKey(apiKey, passphrase) {
    const cleaned = sanitizeText(apiKey);
    const vault = await encryptSecret(cleaned, passphrase);
    localStorage.setItem(VAULT_STORAGE_KEY, JSON.stringify(vault));
    sessionStorage.setItem(SESSION_API_KEY, cleaned);
    return vault;
  }

  async function unlockApiKey(passphrase) {
    const raw = localStorage.getItem(VAULT_STORAGE_KEY);
    if (!raw) throw new Error("Belum ada API key terenkripsi di Vault.");
    const vault = JSON.parse(raw);
    const plain = await decryptSecret(vault, passphrase);
    sessionStorage.setItem(SESSION_API_KEY, plain);
    return plain;
  }

  function getUnlockedApiKey() {
    return sessionStorage.getItem(SESSION_API_KEY) || "";
  }

  function hasEncryptedApiVault() {
    return Boolean(localStorage.getItem(VAULT_STORAGE_KEY));
  }

  function getVaultMetadata() {
    try {
      const raw = localStorage.getItem(VAULT_STORAGE_KEY);
      if (!raw) return null;
      const v = JSON.parse(raw);
      return { alg: v.alg, updatedAt: v.updatedAt, cipherPreview: (v.cipher || "").slice(0, 18) + "..." };
    } catch {
      return null;
    }
  }

  function clearApiVault() {
    localStorage.removeItem(VAULT_STORAGE_KEY);
    sessionStorage.removeItem(SESSION_API_KEY);
  }

  /* Multi-Tenant SaaS Configuration */
  function getTenantConfig() {
    try {
      const params = new URLSearchParams(window.location.search);
      const urlTenant = params.get("tenant");
      if (urlTenant && PRESET_TENANTS[urlTenant]) {
        return { ...PRESET_TENANTS[urlTenant], fromUrlParam: true };
      }
    } catch {
      /* ignore */
    }

    try {
      const raw = localStorage.getItem(SAAS_CONFIG_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return { ...PRESET_TENANTS["ami-decoration"], ...parsed };
      }
    } catch {
      /* ignore */
    }
    return { ...PRESET_TENANTS["ami-decoration"] };
  }

  function saveTenantConfig(cfg) {
    const merged = {
      ...PRESET_TENANTS["ami-decoration"],
      ...cfg,
      brandName: sanitizeText(cfg.brandName || "Ami Decoration"),
      tagline: sanitizeText(cfg.tagline || "Event & Backdrop Specialist"),
      whatsapp: String(cfg.whatsapp || "628211627319").replace(/\D/g, "") || "628211627319",
      promoCode: sanitizeText(cfg.promoCode || "AMIBARU10").toUpperCase(),
      promoDiscountPct: Math.min(50, Math.max(1, Number(cfg.promoDiscountPct) || 10)),
      dpPercent: Math.min(100, Math.max(10, Number(cfg.dpPercent) || 30)),
      maxDailyEvents: Math.min(20, Math.max(1, Number(cfg.maxDailyEvents) || 3))
    };
    localStorage.setItem(SAAS_CONFIG_KEY, JSON.stringify(merged));
    return merged;
  }

  /* Cek Kapasitas & Bentrok Jadwal (Perbaikan Trial & Error Mitra) */
  function checkDateCapacity(orders, dateStr, maxSlots) {
    const limit = Number(maxSlots) || getTenantConfig().maxDailyEvents || 3;
    if (!dateStr) return { available: true, booked: 0, remaining: limit, limit };
    const activeOnDate = (Array.isArray(orders) ? orders : []).filter(
      (o) => o.eventDate === dateStr && o.status !== "Dibatalkan"
    );
    const booked = activeOnDate.length;
    const remaining = Math.max(0, limit - booked);
    return {
      available: remaining > 0,
      booked,
      remaining,
      limit
    };
  }

  /* Smart AI Advisor (Local Rule Engine + Optional Gemini API via Encrypted Vault) */
  async function getAiRecommendation(input, packages) {
    const budget = Number(input.budget) || 2000000;
    const eventType = (input.eventType || "Lamaran").toLowerCase();
    const stylePref = (input.stylePref || "Royal Blue & Gold").trim();
    const question = sanitizeText(input.question || "");

    const list = Array.isArray(packages) ? packages : [];
    const sorted = [...list]
      .filter((p) => p.category !== "Add-on")
      .sort((a, b) => Math.abs(a.price - budget) - Math.abs(b.price - budget));

    const matchByCat = list.find(
      (p) =>
        p.category.toLowerCase().includes(eventType) && p.price <= budget * 1.25
    );
    const bestPkg = matchByCat || sorted[0] || list[0];

    const unlockedKey = getUnlockedApiKey();
    if (unlockedKey && question) {
      try {
        const promptText = [
          `Kamu adalah konsultan dekorasi ramah untuk ${getTenantConfig().brandName}.`,
          `Klien menanyakan: "${question}" untuk acara ${input.eventType}, budget Rp ${budget.toLocaleString("id-ID")}, gaya ${stylePref}.`,
          `Paket yang paling cocok di katalog kami adalah "${bestPkg?.name}" (Rp ${(bestPkg?.price || 0).toLocaleString("id-ID")}).`,
          `Berikan saran dekorasi singkat dalam 3 kalimat Bahasa Indonesia yang hangat dan praktis.`
        ].join(" ");

        const resp = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(unlockedKey)}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              contents: [{ parts: [{ text: promptText }] }]
            })
          }
        );
        if (resp.ok) {
          const data = await resp.json();
          const aiText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (aiText) {
            return {
              source: "Gemini AI API (Vault Terenkripsi)",
              pkg: bestPkg,
              theme: stylePref,
              advice: aiText.trim()
            };
          }
        }
      } catch {
        /* fallback cleanly to built-in advisor */
      }
    }

    const addOnNote =
      budget >= (bestPkg?.price || 0) + 750000
        ? "Sisa budget cukup untuk menambah Add-on Photobooth Corner (Rp 750.000) agar area foto tamu makin meriah."
        : "Paket ini sudah mencakup backdrop utama, bunga, lighting, serta gratis bongkar-pasang oleh kru.";

    return {
      source: "Smart AI Decoration Engine",
      pkg: bestPkg,
      theme: stylePref,
      advice: `Untuk acara ${input.eventType} dengan estimasi budget Rp ${budget.toLocaleString("id-ID")}, kami merekomendasikan ${bestPkg?.name} (Rp ${(bestPkg?.price || 0).toLocaleString("id-ID")}) dengan palet warna ${stylePref}. ${addOnNote}`
    };
  }

  /* Normalisasi Nomor Telepon & Verifikasi Privasi Lacak Pesanan (Opsi B) */
  function normalizePhoneDigits(phone) {
    let digits = String(phone ?? "").replace(/\D/g, "");
    if (digits.startsWith("62")) {
      digits = digits.slice(2);
    } else if (digits.startsWith("0")) {
      digits = digits.slice(1);
    }
    return digits;
  }

  function verifyOrderLookup(orders, invoiceInput, phoneInput) {
    const inv = sanitizeText(invoiceInput).toUpperCase();
    const normPhone = normalizePhoneDigits(phoneInput);
    if (!inv || !inv.startsWith("AD-")) {
      return { ok: false, error: "Masukkan Nomor Invoice yang valid (contoh: AD-261214-1234)." };
    }
    if (!normPhone || normPhone.length < 7) {
      return { ok: false, error: "Masukkan Nomor WhatsApp lengkap yang dipakai saat pemesanan." };
    }
    const list = Array.isArray(orders) ? orders : [];
    const matched = list.find(
      (o) =>
        String(o.invoice || "").trim().toUpperCase() === inv &&
        normalizePhoneDigits(o.customerPhone) === normPhone
    );
    if (!matched) {
      return {
        ok: false,
        error: "Pesanan tidak ditemukan atau kombinasi Nomor Invoice & Nomor WhatsApp tidak cocok."
      };
    }
    return { ok: true, order: matched };
  }

  window.AmiPlatform = {
    PRESET_TENANTS,
    sanitizeText,
    maskPhone,
    maskAddress,
    normalizePhoneDigits,
    verifyOrderLookup,
    isPiiMaskedDefault,
    setPiiMaskedDefault,
    encryptSecret,
    decryptSecret,
    saveEncryptedApiKey,
    unlockApiKey,
    getUnlockedApiKey,
    hasEncryptedApiVault,
    getVaultMetadata,
    clearApiVault,
    getTenantConfig,
    saveTenantConfig,
    checkDateCapacity,
    getAiRecommendation
  };
})();
