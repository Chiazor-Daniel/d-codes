import sys
import pprint

if sys.platform == "win32":
    sys.stdout.reconfigure(encoding='utf-8')

sys.path.append(r'c:\Users\USER\Desktop\HOUSe\justintimeapp\backend')
from src.core.config import Config
from src.youtube_data.service import YouTubeService

def main():
    api_key = Config.YT_API_KEY
    if not api_key or api_key == 'your_actual_api_key_here':
        print("Wait! Please add an actual valid YT_API_KEY to your .env file first.")
        return

    print("Initializing YouTube Service (The Information Gatherer)...")
    service = YouTubeService(api_key=api_key)
    
    query = "How to fix your account is susceptible to high risk on bitget"
    
    print(f"Fetching YouTube data for query: '{query}'...")
    print("Fetching top videos, stats, comments, and transcripts... Please hold.\n")
    print("-" * 60)
    
    try:
        results = service.fetch_raw_data(query)
        print(f"Found {len(results)} videos!\n")
        
        for i, res in enumerate(results, 1):
            v = res['video']
            comments = res['comments']
            
            print(f"--- VIDEO {i} ---")
            print(f"TITLE:       {v['title']}")
            print(f"STATS:       {v['view_count']} views | {v['like_count']} likes")
            
            if v['transcript'] != "Transcript unavailable":
                print(f"TRANSCRIPT:  {v['transcript'][:150]}... [TRUNCATED]")
            else:
                print(f"TRANSCRIPT:  {v['transcript']}")
            
            print(f"COMMENTS ({len(comments)} found):")
            for j, c in enumerate(comments[:5], 1): # Print top 5 to avoid flooding the console too much, but fetch logic grabbed 50
                print(f"  {j}. {c['author']}: '{c['text'][:100]}...'")
            if len(comments) > 5:
                print(f"  ...and {len(comments) - 5} more comments saved in memory.")
                
            print("-" * 60 + "\n")
            
    except Exception as e:
        print(f"\nAn error occurred: {e}")

if __name__ == "__main__":
    main()
