const VIDEO_ID = /^[\w-]{11}$/;

/**
 * Extracts an 11-character YouTube video ID from a watch, youtu.be, embed,
 * shorts or live URL (or a bare ID). Returns null for anything else, so only
 * validated IDs are ever interpolated into an embed URL.
 */
export function getYouTubeId(input: string | undefined | null): string | null {
  if (!input) return null;
  const value = input.trim();
  if (VIDEO_ID.test(value)) return value;

  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return null;
  }

  const host = url.hostname.replace(/^www\./, '').replace(/^m\./, '');
  if (host === 'youtu.be') {
    const id = url.pathname.slice(1).split('/')[0];
    return VIDEO_ID.test(id) ? id : null;
  }

  if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
    const watchId = url.searchParams.get('v');
    if (watchId && VIDEO_ID.test(watchId)) return watchId;
    const match = url.pathname.match(/^\/(?:embed|shorts|live|v)\/([\w-]{11})(?:[/?]|$)/);
    if (match) return match[1];
  }

  return null;
}

export function getYouTubeWatchUrl(id: string): string {
  return `https://www.youtube.com/watch?v=${id}`;
}

const LOCAL_VIDEO = /^\/projects\/videos\/[\w-]+\.mp4$/;
/**
 * Returns the path for a self-hosted demo video under /public/projects/videos,
 * or null. Only this exact shape is accepted, so nothing else reaches <video src>.
 */
export function getLocalVideoSrc(input: string | undefined | null): string | null {
  if (!input) return null;
  const value = input.trim();
  return LOCAL_VIDEO.test(value) ? value : null;
}
