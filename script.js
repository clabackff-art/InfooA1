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
  const endpoint = `${SUPABASE_URL}/rest/v1/kunci_akses?Kode_kunci=eq.${encodeURIComponent(kodeInput)}&select=*`;

  const res = await fetch(endpoint, {
    headers: {
      apikey: SUPABASE_KEY,
      Authorization: `Bearer ${SUPABASE_KEY}`,
    },
  });

  if (!res.ok) {
    throw new Error("Gagal terhubung ke database Supabase.");
  }

  const rows = await res.json();
  if (!Array.isArray(rows) || rows.length === 0) {
    return { valid: false, alasan: "Token tidak ditemukan!" };
  }

  const row = rows[0];
  if (row.aktif !== true) {
    return { valid: false, alasan: "Token sudah tidak aktif!" };
  }

  const tipe = String(row.type_kunci || "").toLowerCase().trim();
  const isUniversal = tipe === "universal" || tipe === "permanen";

  // Kunci universal melewati pengecekan batas waktu dan penguncian 1 perangkat
  if (isUniversal) {
    return { valid: true };
  }

  const sekarang = Date.now();

  // Cek apakah sudah melewati batas waktu
  if (row.expired_at) {
    const expTime = new Date(row.expired_at).getTime();
    if (!Number.isNaN(expTime) && sekarang > expTime) {
      return { valid: false, alasan: "Token sudah melewati batas waktu!" };
    }
  }

  const deviceId = getDeviceId();

  // Jika belum terikat ke perangkat mana pun -> kunci ke perangkat ini dan set expired_at
  if (!row.device_id) {
    const durasiMs = hitungDurasiMs(row.type_kunci);
    const dipakaiBaru = new Date(sekarang).toISOString();
    const expiredBaru = new Date(sekarang + durasiMs).toISOString();

    const updateRes = await fetch(endpoint, {
      method: "PATCH",
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
        "Content-Type": "application/json",
        Prefer: "return=representation",
      },
      body: JSON.stringify({
        device_id: deviceId,
        dipakai_at: dipakaiBaru,
        expired_at: expiredBaru,
      }),
    });

    if (!updateRes.ok) {
      throw new Error("Gagal mengunci token ke perangkat ini (periksa policy UPDATE di RLS Supabase).");
    }

    return { valid: true };
  }

  // Jika sudah pernah dikunci -> wajib sama dengan perangkat saat ini
  if (row.device_id !== deviceId) {
    return { valid: false, alasan: "Token sudah digunakan di perangkat lain!" };
  }

  return { valid: true };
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
      setStatus("Masukkan token terlebih dahulu!", "error");
      inputEl.focus();
      return;
    }

    btnEl.disabled = true;
    setStatus("Memeriksa token, batas waktu, dan perangkat...", "info");

    try {
      const hasil = await klaimDanValidasiToken(kode);
      if (hasil.valid) {
        setStatus("Token valid! Mengalihkan ke halaman tujuan...", "success");
        setTimeout(() => {
          window.location.href = TUJUAN_URL;
        }, 500);
      } else {
        setStatus(hasil.alasan || "Token tidak valid!", "error");
        btnEl.disabled = false;
      }
    } catch (err) {
      setStatus(`Error: ${err.message}`, "error");
      btnEl.disabled = false;
    }
  });
});
