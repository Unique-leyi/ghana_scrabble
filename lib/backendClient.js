const DEFAULT_API_URL = "http://localhost:8000";

export function getBackendUrl() {
  const raw =
    process.env.NEXT_PUBLIC_API_URL ||
    process.env.BACKEND_API_URL ||
    DEFAULT_API_URL;
  return String(raw).trim().replace(/\/+$/, "");
}

export function resolveMediaUrl(src) {
  const val = String(src || "").trim();
  if (!val) return "/images/news/scrabble_1.png";
  if (val.startsWith("/uploads/")) {
    return `${getBackendUrl()}${val}`;
  }
  return val;
}

function normalizeArticle(article) {
  if (!article) return null;
  return {
    ...article,
    coverImage: resolveMediaUrl(article.coverImage),
  };
}

async function fetchWithTimeout(url, options = {}, timeoutMs = 3500) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

export async function fetchArticlesFromBackend(params = {}) {
  try {
    const qs = new URLSearchParams();
    if (params.category && params.category !== "All") {
      qs.set("category", params.category);
    }
    if (params.search) qs.set("search", params.search);
    if (params.limit) qs.set("limit", String(params.limit));

    const query = qs.toString() ? `?${qs.toString()}` : "";
    const res = await fetchWithTimeout(
      `${getBackendUrl()}/api/posts${query}`,
      { headers: { Accept: "application/json" } }
    );
    if (!res.ok) return null;
    const data = await res.json();
    if (!Array.isArray(data.articles)) return null;
    return {
      articles: data.articles.map(normalizeArticle),
      source: "backend",
    };
  } catch {
    return null;
  }
}

export async function fetchArticleBySlugFromBackend(slugOrId) {
  try {
    const res = await fetchWithTimeout(
      `${getBackendUrl()}/api/posts/${encodeURIComponent(slugOrId)}`,
      { headers: { Accept: "application/json" } }
    );
    if (res.status === 404) {
      return { article: null, related: [], source: "backend", notFound: true };
    }
    if (!res.ok) return null;
    const data = await res.json();
    return {
      article: normalizeArticle(data.article),
      related: Array.isArray(data.related)
        ? data.related.map(normalizeArticle)
        : [],
      source: "backend",
    };
  } catch {
    return null;
  }
}

export async function verifyPinWithBackend(pin) {
  try {
    const res = await fetchWithTimeout(
      `${getBackendUrl()}/api/auth/verify-pin`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin }),
      },
      4000
    );
    const data = await res.json();
    return { ok: res.ok && Boolean(data.authenticated), data, source: "backend" };
  } catch {
    // Fallback to local Next.js auth route if backend server is offline
    const res = await fetch("/api/independence-cup/admin-auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ pin }),
    });
    const data = await res.json();
    return { ok: res.ok && Boolean(data.authenticated), data, source: "local" };
  }
}

export async function saveArticleWithBackend(payload, pin) {
  const isEdit = Boolean(payload.slug);
  const backendPath = isEdit
    ? `${getBackendUrl()}/api/posts/${encodeURIComponent(payload.slug)}`
    : `${getBackendUrl()}/api/posts`;
  const localPath = isEdit
    ? `/api/news/${encodeURIComponent(payload.slug)}`
    : "/api/news";
  const method = isEdit ? "PATCH" : "POST";

  try {
    const res = await fetchWithTimeout(
      backendPath,
      {
        method,
        headers: {
          "Content-Type": "application/json",
          "x-admin-pin": pin,
        },
        body: JSON.stringify(payload),
      },
      8000
    );
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || "Could not save article.");
    }
    return { article: normalizeArticle(data.article), source: "backend" };
  } catch (err) {
    // Only fall back on network/abort errors, never on 4xx validation/auth errors
    const isNetworkError =
      err.name === "AbortError" ||
      err instanceof TypeError ||
      /failed to fetch|network/i.test(String(err.message || ""));
    if (!isNetworkError) throw err;

    const res = await fetch(localPath, {
      method,
      headers: {
        "Content-Type": "application/json",
        "x-admin-pin": pin,
      },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || "Could not save article.");
    }
    return { article: normalizeArticle(data.article), source: "local" };
  }
}

export async function deleteArticleWithBackend(slug, pin) {
  try {
    const res = await fetchWithTimeout(
      `${getBackendUrl()}/api/posts/${encodeURIComponent(slug)}`,
      {
        method: "DELETE",
        headers: { "x-admin-pin": pin },
      },
      6000
    );
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      throw new Error(data.error || "Could not delete article.");
    }
    return { ok: true, source: "backend" };
  } catch (err) {
    const isNetworkError =
      err.name === "AbortError" ||
      err instanceof TypeError ||
      /failed to fetch|network/i.test(String(err.message || ""));
    if (!isNetworkError) throw err;

    const res = await fetch(`/api/news/${encodeURIComponent(slug)}`, {
      method: "DELETE",
      headers: { "x-admin-pin": pin },
    });
    return { ok: res.ok, source: "local" };
  }
}

export async function uploadImageWithBackend(file, pin) {
  try {
    const form = new FormData();
    form.append("image", file);
    const res = await fetchWithTimeout(
      `${getBackendUrl()}/api/uploads/image`,
      {
        method: "POST",
        headers: { "x-admin-pin": pin },
        body: form,
      },
      10000
    );
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || "Image upload failed.");
    }
    return { url: data.url || resolveMediaUrl(data.path), source: "backend" };
  } catch (err) {
    const isNetworkError =
      err.name === "AbortError" ||
      err instanceof TypeError ||
      /failed to fetch|network/i.test(String(err.message || ""));
    if (!isNetworkError) throw err;
    return null;
  }
}

export async function fetchRatingsFromBackend() {
  try {
    const res = await fetchWithTimeout(`${getBackendUrl()}/api/ratings`, {
      headers: { Accept: "application/json" },
    });
    if (!res.ok) return null;
    const data = await res.json();
    if (!Array.isArray(data.ratings) || data.ratings.length === 0) return null;
    return {
      ratings: data.ratings,
      source: "backend",
    };
  } catch {
    return null;
  }
}

// ---------- Ghana Independence Scrabble Cup 2027 Helpers ----------

function isBackendUnavailable(err, status) {
  if (status && status >= 500) return true;
  if (!err) return false;
  return (
    err.name === "AbortError" ||
    err instanceof TypeError ||
    /failed to fetch|network|aborted/i.test(String(err.message || ""))
  );
}

export async function fetchIndependenceParticipants(adminPin = "") {
  const headers = { Accept: "application/json" };
  if (adminPin) headers["x-admin-pin"] = adminPin;

  try {
    const res = await fetchWithTimeout(
      `${getBackendUrl()}/api/independence-cup/participants`,
      { headers },
      4000
    );
    if (res.ok) {
      const data = await res.json();
      return { ...data, source: "backend" };
    }
    if (!isBackendUnavailable(null, res.status)) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.error || "Could not load participants.");
    }
  } catch (err) {
    if (!isBackendUnavailable(err)) throw err;
  }

  const res = await fetch("/api/independence-cup/participants", { headers });
  const data = await res.json();
  return { ...data, source: "local" };
}

export async function registerIndependenceParticipant(payload, adminPin = "") {
  const headers = { "Content-Type": "application/json" };
  if (adminPin) headers["x-admin-pin"] = adminPin;

  try {
    const res = await fetchWithTimeout(
      `${getBackendUrl()}/api/independence-cup/participants`,
      {
        method: "POST",
        headers,
        body: JSON.stringify(payload),
      },
      6000
    );
    const data = await res.json().catch(() => ({}));
    if (res.ok) return { ...data, source: "backend" };
    if (!isBackendUnavailable(null, res.status)) {
      throw new Error(data.error || "Could not complete registration.");
    }
  } catch (err) {
    if (!isBackendUnavailable(err)) throw err;
  }

  const res = await fetch("/api/independence-cup/participants", {
    method: "POST",
    headers,
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || "Could not complete registration.");
  }
  return { ...data, source: "local" };
}

export async function updateIndependenceParticipant(payload, adminPin) {
  const headers = {
    "Content-Type": "application/json",
    "x-admin-pin": adminPin,
  };

  try {
    const res = await fetchWithTimeout(
      `${getBackendUrl()}/api/independence-cup/participants`,
      {
        method: "PATCH",
        headers,
        body: JSON.stringify(payload),
      },
      6000
    );
    const data = await res.json().catch(() => ({}));
    if (res.ok) return { ...data, source: "backend" };
    if (!isBackendUnavailable(null, res.status)) {
      throw new Error(data.error || "Could not update participant.");
    }
  } catch (err) {
    if (!isBackendUnavailable(err)) throw err;
  }

  const res = await fetch("/api/independence-cup/participants", {
    method: "PATCH",
    headers,
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || "Could not update participant.");
  }
  return { ...data, source: "local" };
}

export async function deleteIndependenceParticipant(id, adminPin) {
  const headers = { "x-admin-pin": adminPin };

  try {
    const res = await fetchWithTimeout(
      `${getBackendUrl()}/api/independence-cup/participants?id=${encodeURIComponent(
        id
      )}`,
      { method: "DELETE", headers },
      6000
    );
    const data = await res.json().catch(() => ({}));
    if (res.ok) return { ...data, ok: true, source: "backend" };
    if (!isBackendUnavailable(null, res.status)) {
      throw new Error(data.error || "Could not delete participant.");
    }
  } catch (err) {
    if (!isBackendUnavailable(err)) throw err;
  }

  const res = await fetch(
    `/api/independence-cup/participants?id=${encodeURIComponent(id)}`,
    { method: "DELETE", headers }
  );
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.error || "Could not delete participant.");
  }
  return { ok: true, source: "local" };
}
