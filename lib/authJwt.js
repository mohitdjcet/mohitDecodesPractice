"use client";

export const JWT_STORAGE_KEY = "md_auth_jwt_v1";
export const REGISTERED_USERS_KEY = "md_registered_users_v1";

export const EXPERIENCE_OPTIONS = [
  "Fresher",
  "Experienced (1–3 Years)",
  "Experienced (3–7 Years)",
  "Experienced (7+ Years)",
];

export const TARGET_TRACK_OPTIONS = [
  "Full-Stack MERN + Next.js + GenAI Cohort",
  "Frontend & React Machine Coding",
  "JavaScript & DSA Problem Solving",
  "Backend & System Design",
  "ATS Resume & Career Switch",
];

// Deterministic local signing secret scoped to client demo JWT session
const CLIENT_JWT_SECRET = "md-practice-lab-jwt-v1-signing-key";

export function normalizeEmail(email) {
  return String(email || "").trim().toLowerCase();
}

export function normalizePhoneKey(whatsapp) {
  const digits = String(whatsapp || "").replace(/\D/g, "");
  return digits.length >= 10 ? digits.slice(-10) : digits;
}

function toBase64Url(input) {
  const bytes =
    typeof input === "string"
      ? new TextEncoder().encode(input)
      : input instanceof Uint8Array
        ? input
        : new Uint8Array(input);
  let bin = "";
  for (let i = 0; i < bytes.length; i++) {
    bin += String.fromCharCode(bytes[i]);
  }
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function fromBase64UrlToString(b64u) {
  const pad = b64u.length % 4 === 0 ? "" : "=".repeat(4 - (b64u.length % 4));
  const b64 = b64u.replace(/-/g, "+").replace(/_/g, "/") + pad;
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) {
    bytes[i] = bin.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

function toHex(buffer) {
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export function generateSalt() {
  if (typeof crypto !== "undefined" && crypto.getRandomValues) {
    const arr = new Uint8Array(16);
    crypto.getRandomValues(arr);
    return toHex(arr);
  }
  return `${Date.now().toString(16)}-${Math.random().toString(16).slice(2)}`;
}

export async function hashPassword(password, salt) {
  const raw = `${salt}:${String(password || "")}`;
  if (typeof crypto !== "undefined" && crypto.subtle) {
    const encoded = new TextEncoder().encode(raw);
    const digest = await crypto.subtle.digest("SHA-256", encoded);
    return toHex(digest);
  }
  // Safe fallback hash if subtle is unavailable in restricted contexts
  let hash = 2166136261;
  for (let i = 0; i < raw.length; i++) {
    hash ^= raw.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(16).padStart(8, "0");
}

async function signHmacSha256(signingInput) {
  if (typeof crypto !== "undefined" && crypto.subtle) {
    const key = await crypto.subtle.importKey(
      "raw",
      new TextEncoder().encode(CLIENT_JWT_SECRET),
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["sign"]
    );
    const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(signingInput));
    return toBase64Url(sig);
  }
  return toBase64Url(await hashPassword(signingInput, CLIENT_JWT_SECRET));
}

export async function mintJwtSession(userProfile, ttlSeconds = 30 * 24 * 60 * 60) {
  const now = Math.floor(Date.now() / 1000);
  const header = { alg: "HS256", typ: "JWT" };
  const payload = {
    sub: userProfile.userId || normalizeEmail(userProfile.email),
    email: normalizeEmail(userProfile.email),
    fullName: userProfile.fullName,
    role: userProfile.role,
    targetTrack: userProfile.targetTrack,
    iat: now,
    exp: now + ttlSeconds,
  };
  const signingInput = `${toBase64Url(JSON.stringify(header))}.${toBase64Url(
    JSON.stringify(payload)
  )}`;
  const signature = await signHmacSha256(signingInput);
  const token = `${signingInput}.${signature}`;

  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(JWT_STORAGE_KEY, token);
    } catch {
      // ignore storage quota error
    }
  }
  return { token, payload };
}

export async function verifyJwtToken(token) {
  if (!token || typeof token !== "string") return null;
  const parts = token.split(".");
  if (parts.length !== 3) return null;
  try {
    const [headB64, payloadB64, sigB64] = parts;
    const expectedSig = await signHmacSha256(`${headB64}.${payloadB64}`);
    if (expectedSig !== sigB64) return null;
    const payload = JSON.parse(fromBase64UrlToString(payloadB64));
    const now = Math.floor(Date.now() / 1000);
    if (!payload?.exp || payload.exp <= now) return null;
    return payload;
  } catch {
    return null;
  }
}

export async function getActiveJwtSession() {
  if (typeof window === "undefined") return null;
  try {
    const token = localStorage.getItem(JWT_STORAGE_KEY);
    if (!token) return null;
    const payload = await verifyJwtToken(token);
    if (!payload) {
      localStorage.removeItem(JWT_STORAGE_KEY);
      return null;
    }
    return { token, payload };
  } catch {
    return null;
  }
}

export function clearJwtSession() {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(JWT_STORAGE_KEY);
  } catch {
    // ignore storage errors
  }
}

export function loadRegisteredUsers() {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(REGISTERED_USERS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveRegisteredUsers(users) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(REGISTERED_USERS_KEY, JSON.stringify(users.slice(0, 500)));
  } catch {
    // ignore storage errors
  }
}

export function removeRegisteredUser(email) {
  if (typeof window === "undefined" || !email) return;
  const clean = normalizeEmail(email);
  const filtered = loadRegisteredUsers().filter((u) => normalizeEmail(u.email) !== clean);
  saveRegisteredUsers(filtered);
}
