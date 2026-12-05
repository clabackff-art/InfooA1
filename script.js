const SUPABASE_URL = "https://rjiyfdllgmwbrcdpwydd.supabase.co";
const SUPABASE_KEY = "sb_publishable_fPO3MmJEPo-uww8NnP1BSA_gVxm1ojd";
const TUJUAN_URL = "https://infoa1bray.blogspot.com/?m=1";

function getDeviceId() {
  const storageKey = "token_device_id";
  let id = "";
  try {
    id = localStorage.getItem(storageKey) || "";
    if (!id) {
      id =
        "hp-" +
        (typeof crypto !== "undefined" && crypto.randomUUID
          ? crypto.randomUUID()
          : Math.random().toString(36).slice(2) + "-" + Date.now().toString(36));
      localStorage.setItem(storageKey, id);
    }
  } catch (_) {
    id = "hp-temp-" + Date.now().toString(36);
  }
  return id;
}

// Menghitung durasi (ms) dari teks seperti "1 jam", "12 jam", atau "1 hari" (default 24 jam)
function hitungDurasiMs(typeKunci) {
  const teks = String(typeKunci || "").toLowerCase().trim();
  const jamMatch = teks.match(/(\d+)\s*jam/);
  if (jamMatch) {
    return Number(jamMatch[1]) * 60 * 60 * 1000;
  }

  const hariMatch = teks.match(/(\d+)\s*hari/);
  if (hariMatch) {
    return Number(hariMatch[1]) * 24 * 60 * 60 * 1000;
  }

  return 24 * 60 * 60 * 1000;
}

function setStatus(pesan, tipe) {
  const statusEl = document.getElementById("status");
  if (!statusEl) return;
  statusEl.textContent = pesan;
  statusEl.className = tipe ? `status ${tipe}` : "status";
}

async function klaimDanValidasiToken(kodeInput) {
  const deviceId = getDeviceId();
  const defaultDurasiMs = hitungDurasiMs("24 jam");

  const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/cek_kunci_login`, {
    method: "POST",
    headers: {
      apikey: SUPABASE_KEY,
      Authorization: `Bearer ${SUPABASE_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      p_kode: kodeInput,
      p_device_id: deviceId,
      p_durasi_ms: defaultDurasiMs,
    }),
  });

  if (!res.ok) {
    throw new Error("Failed to connect to Supabase RPC.");
  }

  const data = await res.json();

  if (!data || data.valid !== true) {
    return {
      valid: false,
      alasan: (data && data.alasan) || "Token not found!",
    };
  }

  // Jika kunci universal -> tidak menyimpan lock sesi lokal reguler
  if (data.universal === true) {
    return { valid: true, universal: true };
  }

  try {
    localStorage.setItem("infoa1_active_key", kodeInput);
    localStorage.setItem("infoa1_last_device", deviceId);
  } catch (_) {}

  return { valid: true, universal: false };
}

document.addEventListener("DOMContentLoaded", () => {
  const formEl = document.getElementById("formToken");
  const inputEl = document.getElementById("inputToken");
  const btnEl = document.getElementById("btnMasuk");

  if (!formEl || !inputEl || !btnEl) return;

  formEl.addEventListener("submit", async (e) => {
    e.preventDefault();
    const kode = inputEl.value.trim();

    if (!kode) {
      setStatus("Please enter a token first!", "error");
      inputEl.focus();
      return;
    }

    btnEl.disabled = true;
    setStatus("Checking token, expiration, and device...", "info");

    try {
      const hasil = await klaimDanValidasiToken(kode);
      if (hasil.valid) {
        setStatus("Token valid! Redirecting to destination page...", "success");
        setTimeout(() => {
          window.location.href = TUJUAN_URL;
        }, 500);
      } else {
        setStatus(hasil.alasan || "Invalid token!", "error");
        btnEl.disabled = false;
      }
    } catch (err) {
      setStatus(`Error: ${err.message}`, "error");
      btnEl.disabled = false;
    }
  });
});
