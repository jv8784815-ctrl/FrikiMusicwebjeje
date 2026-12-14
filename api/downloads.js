const { findWindows } = require('./_windows');
// Repo histórico: sigue siendo la fuente de Windows y aporta sus descargas de Android al total.
const REPO = 'jv8784815-ctrl/repositpory-for-apk-3wfqewfd32134';
// Repo actual: desde la v4.7.8 las actualizaciones de Android se publican aquí.
const REPO_ANDROID = 'jv8784815-ctrl/FrikiMusic';
const MAX_PAGES = 10;
const TIMEOUT_MS = 8000;

function isApk(asset) {
  return /\.apk$/i.test(asset.name || '');
}

function isWindows(asset) {
  return /\.(exe|msi)$/i.test(asset.name || '');
}

async function fetchAllReleases(repo, headers) {
  var releases = [];
  var page = 1;

  while (page <= MAX_PAGES) {
    var response = await fetch(
      'https://api.github.com/repos/' + repo + '/releases?per_page=100&page=' + page,
      { headers: headers, signal: AbortSignal.timeout(TIMEOUT_MS) }
    );

    if (!response.ok) {
      throw new Error('GitHub API respondió ' + response.status);
    }

    var batch = await response.json();
    releases = releases.concat(batch);

    if (batch.length < 100) break;
    page += 1;
  }

  return releases;
}

module.exports = async function handler(req, res) {
  try {
    var headers = { Accept: 'application/vnd.github+json' };
    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = 'Bearer ' + process.env.GITHUB_TOKEN;
    }

    var releases = await fetchAllReleases(REPO, headers);

    // Repo nuevo de Android: si falla, se sigue con el viejo y se cachea menos tiempo.
    var androidReleases = [];
    var androidFailed = false;
    try {
      androidReleases = (await fetchAllReleases(REPO_ANDROID, headers)).filter(function (r) { return !r.draft; });
    } catch (e) {
      androidFailed = true;
    }

    var totalDownloads = 0;
    var latestRelease = null;
    var latestAsset = null;
    var win = { release: null, asset: null, total: 0 };

    // Android: primero el repo nuevo, así la "última versión" sale de ahí.
    androidReleases.forEach(function (release) {
      (release.assets || []).forEach(function (asset) {
        if (!isApk(asset)) return;
        totalDownloads += asset.download_count || 0;
        if (!latestRelease) {
          latestRelease = release;
          latestAsset = asset;
        }
      });
    });

    // Repo viejo: Windows como siempre, y sus descargas de APK se suman al total.
    releases.forEach(function (release) {
      (release.assets || []).forEach(function (asset) {
        if (isWindows(asset)) {
          win.total += asset.download_count || 0;
          if (!win.release) {
            win.release = release;
            win.asset = asset;
          } else if (win.release === release && /\.msi$/i.test(win.asset.name) && /\.exe$/i.test(asset.name)) {

            win.asset = asset;
          }
        }
        if (isApk(asset)) {
          totalDownloads += asset.download_count || 0;
          if (!latestRelease) {
            latestRelease = release;
            latestAsset = asset;
          }
        }
      });
    });

    var payload = {
      version: latestRelease ? (latestRelease.tag_name || latestRelease.name || null) : null,
      size: latestAsset ? latestAsset.size : null,
      publishedAt: latestRelease ? (latestRelease.published_at || latestRelease.created_at || null) : null,
      downloadUrl: latestAsset ? latestAsset.browser_download_url : null,
      totalDownloads: totalDownloads,
      windows: {
        version: win.release ? (win.release.tag_name || win.release.name || null) : null,
        size: win.asset ? win.asset.size : null,
        publishedAt: win.release ? (win.release.published_at || win.release.created_at || null) : null,
        downloadUrl: win.asset ? win.asset.browser_download_url : null,
        totalDownloads: win.total
      }
    };

    res.setHeader('Cache-Control', androidFailed ? 's-maxage=60, stale-while-revalidate=600' : 's-maxage=600, stale-while-revalidate=3600');
    res.status(200).json(payload);
  } catch (err) {

    try {
      var w = await findWindows();
      res.setHeader('Cache-Control', 's-maxage=60, stale-while-revalidate=600');
      res.status(200).json({
        partial: true,
        windows: { version: w.version, size: w.size, publishedAt: w.publishedAt, downloadUrl: w.url, totalDownloads: 0 }
      });
    } catch (e) {
      res.status(502).json({ error: 'No se pudo leer el repositorio de releases' });
    }
  }
};
