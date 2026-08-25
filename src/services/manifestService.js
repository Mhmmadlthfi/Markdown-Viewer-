/**
 * Manifest Service
 * Loads and caches document metadata from public/manifest.json.
 */

let cachedManifest = null;

export async function getManifest() {
  if (cachedManifest) return cachedManifest;

  try {
    const res = await fetch('./manifest.json');
    if (!res.ok) {
      throw new Error(`Failed to load manifest.json (status: ${res.status})`);
    }
    cachedManifest = await res.json();
    return cachedManifest;
  } catch (err) {
    console.warn('Could not fetch manifest.json, falling back to default manifest', err);
    cachedManifest = {
      siteTitle: 'DocViewer',
      siteDescription: 'Documentation Engine',
      documents: [
        {
          slug: 'documentation',
          file: './docs/documentation.md',
          title: 'System Documentation',
          description: 'Default documentation',
          date: '2026-08-25',
          version: 'v1.0.0',
          author: 'Engineering Team'
        }
      ]
    };
    return cachedManifest;
  }
}
