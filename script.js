/*
  إعدادات الموقع:
  - غيّر repository إذا نقلت المشروع إلى مستودع آخر.
  - يتم جلب أحدث إصدار منشور تلقائياً من GitHub Releases.
  - عند تعذّر الاتصال بـ GitHub، يستخدم الموقع الإصدار والرابط الاحتياطيين أدناه.
*/
const PLAYNEX_CONFIG = {
  repository: "ahmedwjhs-tech/p",
  fallbackVersion: "1.1.0",
  releasesPage: "https://github.com/ahmedwjhs-tech/p/releases",
  fallbackDownloadUrl: "https://github.com/ahmedwjhs-tech/p/releases"
};

const $ = (id) => document.getElementById(id);
$("year").textContent = new Date().getFullYear();

function cleanText(value, maxLength = 1800) {
  return String(value || "").replace(/<[^>]*>/g, "").trim().slice(0, maxLength);
}

function showFallback() {
  $("android-version").textContent = PLAYNEX_CONFIG.fallbackVersion;
  $("hero-version").textContent = PLAYNEX_CONFIG.fallbackVersion;
  $("update-version").textContent = "v" + PLAYNEX_CONFIG.fallbackVersion;
  $("update-title").textContent = "PLAYNEX LIVE v" + PLAYNEX_CONFIG.fallbackVersion;
  $("android-download").href = PLAYNEX_CONFIG.fallbackDownloadUrl;
  $("update-link").href = PLAYNEX_CONFIG.releasesPage;
  $("sync-message").textContent = "تعذّر جلب بيانات GitHub الآن؛ يظهر الإصدار الاحتياطي المحدد في إعدادات الموقع.";
}

async function loadLatestRelease() {
  showFallback();
  const api = `https://api.github.com/repos/${PLAYNEX_CONFIG.repository}/releases/latest`;
  try {
    const response = await fetch(api, {
      headers: { "Accept": "application/vnd.github+json" },
      cache: "no-store"
    });
    if (!response.ok) throw new Error("GitHub API response: " + response.status);
    const release = await response.json();
    const version = cleanText(release.tag_name || release.name || PLAYNEX_CONFIG.fallbackVersion, 80);
    const releaseUrl = release.html_url || PLAYNEX_CONFIG.releasesPage;
    const notes = cleanText(release.body, 1800) || "لا توجد ملاحظات مضافة لهذا الإصدار.";
    const date = release.published_at
      ? new Intl.DateTimeFormat("ar", { year: "numeric", month: "long", day: "numeric" }).format(new Date(release.published_at))
      : "";

    $("android-version").textContent = version;
    $("hero-version").textContent = version;
    $("update-version").textContent = version.startsWith("v") ? version : "v" + version;
    $("update-title").textContent = cleanText(release.name || ("PLAYNEX LIVE " + version), 120);
    $("update-notes").textContent = notes;
    $("update-date").textContent = date;
    $("release-date").textContent = date ? "• " + date : "";
    $("android-download").href = releaseUrl;
    $("update-link").href = releaseUrl;
    $("sync-message").textContent = "تم تحديث معلومات الإصدار من GitHub Releases.";
    $("release-status").textContent = "يفتح صفحة الإصدار الرسمي وملفات التنزيل على GitHub.";
  } catch (error) {
    $("release-status").textContent = "رابط الإصدارات الرسمي على GitHub.";
  }
}

loadLatestRelease();