from googleapiclient.discovery import build
from youtube_transcript_api import YouTubeTranscriptApi

class YouTubeService:
    def __init__(self, api_key: str):
        self.client = build('youtube', 'v3', developerKey=api_key)

    def fetch_raw_data(self, query: str):
        """Purely synchronous: Fetches data and returns it as a list of dicts."""
        results = []
        search_res = self.client.search().list(
            q=query, part='snippet', maxResults=10, type='video'
        ).execute()

        for item in search_res['items']:
            v_id = item['id']['videoId']
            
            # Metadata & Stats
            v_stats = self.client.videos().list(id=v_id, part='statistics,snippet').execute()['items'][0]
            
            # Transcript
            try:
                raw_ts = YouTubeTranscriptApi.get_transcript(v_id)
                transcript = " ".join([t['text'] for t in raw_ts])
            except:
                transcript = "Transcript unavailable"

            # Comments
            comments = []
            try:
                c_res = self.client.commentThreads().list(videoId=v_id, part='snippet', maxResults=50).execute()
                for c_item in c_res['items']:
                    snippet = c_item['snippet']['topLevelComment']['snippet']
                    comments.append({
                        "text": snippet['textDisplay'],
                        "author": snippet['authorDisplayName']
                    })
            except:
                pass

            results.append({
                "video": {
                    "yt_video_id": v_id,
                    "title": v_stats['snippet']['title'],
                    "description": v_stats['snippet']['description'],
                    "thumbnail_url": v_stats['snippet']['thumbnails']['high']['url'],
                    "view_count": int(v_stats['statistics'].get('viewCount', 0)),
                    "like_count": int(v_stats['statistics'].get('likeCount', 0)),
                    "transcript": transcript
                },
                "comments": comments
            })
        return results