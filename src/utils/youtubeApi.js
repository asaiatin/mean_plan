const API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY;

export function hasApiKey() {
  return !!API_KEY && API_KEY !== 'your_api_key_here';
}

export async function searchYouTube(dishName) {
  const url = new URL('https://www.googleapis.com/youtube/v3/search');
  url.searchParams.set('part', 'snippet');
  url.searchParams.set('q', `${dishName} recipe`);
  url.searchParams.set('type', 'video');
  url.searchParams.set('maxResults', '4');
  url.searchParams.set('relevanceLanguage', 'en');
  url.searchParams.set('key', API_KEY);

  const res = await fetch(url.toString());
  if (!res.ok) throw new Error(`YouTube API error: ${res.status}`);

  const data = await res.json();
  return (data.items || []).map((item) => ({
    title:   item.snippet.title,
    channel: item.snippet.channelTitle,
    videoId: item.id.videoId,
  }));
}

export function youtubeSearchUrl(dishName) {
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(dishName + ' recipe')}`;
}
