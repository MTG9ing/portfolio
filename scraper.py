#!/usr/bin/env python3
fixed_scraper = """
ULTIMATE YOUTUBE SCRAPER v6.0 - "PHOENIX"
Fixed, bulletproof, maximum data extraction
"""

import json
import re
import time
import random
import urllib.request
import urllib.error
from datetime import datetime, timezone
from pathlib import Path
from typing import List, Dict, Any, Optional, Callable
from dataclasses import dataclass, field, asdict
from concurrent.futures import ThreadPoolExecutor, as_completed
import threading
import os

try:
    import yt_dlp
    YTDLP_AVAILABLE = True
except ImportError:
    YTDLP_AVAILABLE = False
    print("⚠️  pip install yt-dlp")
    raise

try:
    import requests
    from requests.adapters import HTTPAdapter
    from urllib3.util.retry import Retry
    REQUESTS_AVAILABLE = True
except ImportError:
    REQUESTS_AVAILABLE = False

# ==========================================
# CONFIGURATION
# ==========================================

CHANNEL_HANDLE = "MTG9ing"
OUTPUT_DIR = Path("youtube_data")
OUTPUT_DIR.mkdir(exist_ok=True)
OUTPUT_FILE = OUTPUT_DIR / "complete_youtube_data.json"

MAX_RETRIES = 5
RETRY_DELAY = 2
BACKOFF_FACTOR = 1.5
MAX_WORKERS = 4
BATCH_SIZE = 100
REQUEST_TIMEOUT = 30
FETCH_LEVEL = "maximum"  # "basic", "standard", "maximum", "paranoid"

# ==========================================
# UTILITY FUNCTIONS (FIXED - These were missing!)
# ==========================================

def format_number(num) -> str:
    """Format large numbers with K/M/B suffixes"""
    if not num:
        return "0"
    try:
        n = int(num)
        if n >= 1_000_000_000:
            return f"{n/1_000_000_000:.1f}B".replace(".0B", "B")
        if n >= 1_000_000:
            return f"{n/1_000_000:.1f}M".replace(".0M", "M")
        if n >= 1_000:
            return f"{n/1_000:.1f}K".replace(".0K", "K")
        return str(n)
    except (ValueError, TypeError):
        return str(num)

def truncate_text(text: str, max_length: int = 500) -> str:
    """Truncate text with ellipsis"""
    if not text:
        return ""
    if len(text) <= max_length:
        return text
    return text[:max_length-3] + "..."

def safe_int(value, default: int = 0) -> int:
    """Safely convert to int"""
    if value is None:
        return default
    try:
        return int(value)
    except (ValueError, TypeError):
        return default

def sanitize_filename(filename: str) -> str:
    """Clean filename for filesystem"""
    return re.sub(r'[<>:"/\\\\|?*]', '_', filename)[:100]

# ==========================================
# DATA STRUCTURES (FIXED - Added 'type' field)
# ==========================================

@dataclass
class VideoData:
    # Basic
    id: str = ""
    title: str = ""
    description: str = ""
    url: str = ""
    type: str = "video"  # video, short, stream
    
    # Media
    duration: str = "0:00"
    duration_seconds: int = 0
    thumbnail: str = ""
    thumbnail_high: str = ""
    thumbnails: List[Dict] = field(default_factory=list)
    
    # Stats
    view_count: int = 0
    view_count_formatted: str = "0"
    like_count: int = 0
    like_count_formatted: str = "0"
    comment_count: int = 0
    comment_count_formatted: str = "0"
    
    # Time
    upload_date: str = ""
    published_at: str = ""
    published_timestamp: int = 0
    published_text: str = ""
    
    # Content
    tags: List[str] = field(default_factory=list)
    categories: List[str] = field(default_factory=list)
    language: str = ""
    subtitles: List[Dict] = field(default_factory=list)
    chapters: List[Dict] = field(default_factory=list)
    
    # Technical
    resolution: str = ""
    fps: int = 0
    codec: str = ""
    filesize_approx: str = ""
    audio_codec: str = ""
    
    # YouTube specific
    yt_rating: str = ""
    availability: str = ""
    age_limit: int = 0
    is_live: bool = False
    was_live: bool = False
    is_short: bool = False
    is_4k: bool = False
    is_hdr: bool = False
    
    # Engagement
    average_rating: float = 0.0
    heatmap: List[Dict] = field(default_factory=list)
    
    # Hidden data
    seo_meta: Dict = field(default_factory=dict)
    endscreen: List[Dict] = field(default_factory=list)
    cards: List[Dict] = field(default_factory=list)
    
    # Download info
    download_formats: List[Dict] = field(default_factory=list)
    best_video_url: str = ""
    best_audio_url: str = ""
    
    # Source tracking
    extraction_method: str = ""
    extraction_time: str = ""
    retry_count: int = 0
    
    def to_dict(self):
        return asdict(self)

@dataclass
class PlaylistData:
    id: str = ""
    title: str = ""
    description: str = ""
    url: str = ""
    thumbnail: str = ""
    thumbnail_high: str = ""
    
    video_count: int = 0
    video_count_text: str = "0"
    view_count: int = 0
    view_count_formatted: str = "0"
    last_updated: str = ""
    
    videos: List[Dict] = field(default_factory=list)
    video_ids: List[str] = field(default_factory=list)
    
    playlist_author: str = ""
    playlist_uploader_id: str = ""
    
    extraction_method: str = ""
    
    def to_dict(self):
        return asdict(self)

@dataclass
class ChannelData:
    id: str = ""
    handle: str = CHANNEL_HANDLE
    title: str = ""
    description: str = ""
    url: str = ""
    
    thumbnail: str = ""
    banner: str = ""
    tv_banner: str = ""
    mobile_banner: str = ""
    
    subscribers: int = 0
    subscribers_formatted: str = "0"
    total_views: int = 0
    total_views_formatted: str = "0"
    total_videos: int = 0
    joined_date: str = ""
    
    monthly_views: int = 0
    estimated_revenue: str = ""
    country: str = ""
    keywords: List[str] = field(default_factory=list)
    
    website: str = ""
    social_links: Dict = field(default_factory=dict)
    
    extraction_method: str = ""
    
    def to_dict(self):
        return asdict(self)

# ==========================================
# RETRY MANAGER
# ==========================================

class RetryManager:
    def __init__(self, max_retries=MAX_RETRIES, base_delay=RETRY_DELAY):
        self.max_retries = max_retries
        self.base_delay = base_delay
        self.attempt_history = []
    
    def execute(self, func: Callable, *args, **kwargs) -> Any:
        last_exception = None
        
        for attempt in range(1, self.max_retries + 1):
            try:
                result = func(*args, **kwargs)
                if attempt > 1:
                    print(f"      ✓ Succeeded on attempt {attempt}")
                return result
            except Exception as e:
                last_exception = e
                self.attempt_history.append({
                    'attempt': attempt,
                    'error': str(e),
                    'time': datetime.now().isoformat()
                })
                
                if attempt == self.max_retries:
                    break
                
                delay = self.base_delay * (BACKOFF_FACTOR ** (attempt - 1))
                delay += random.uniform(0, 1)
                delay = min(delay, 60)
                
                print(f"      ✗ Attempt {attempt} failed: {str(e)[:50]}...")
                print(f"      ↻ Retrying in {delay:.1f}s...")
                time.sleep(delay)
        
        raise last_exception

# ==========================================
# MAIN SCRAPER CLASS
# ==========================================

class YouTubeOmniScraper:
    def __init__(self):
        self.store = {
            'meta': {
                'scraped_at': datetime.now(timezone.utc).isoformat(),
                'version': '6.0',
                'fetch_level': FETCH_LEVEL,
                'channel': CHANNEL_HANDLE
            },
            'channel': {},
            'videos': [],
            'shorts': [],
            'streams': [],
            'playlists': [],
            'community': [],
            'stats': {
                'total_videos': 0,
                'total_shorts': 0,
                'total_streams': 0,
                'total_playlists': 0,
                'total_views_calculated': 0
            }
        }
        self.retry = RetryManager()
        self.session = None
        
        if REQUESTS_AVAILABLE:
            self.session = requests.Session()
            retry_strategy = Retry(
                total=MAX_RETRIES,
                backoff_factor=BACKOFF_FACTOR,
                status_forcelist=[429, 500, 502, 503, 504]
            )
            adapter = HTTPAdapter(max_retries=retry_strategy)
            self.session.mount("http://", adapter)
            self.session.mount("https://", adapter)
    
    def extract_basic(self, url: str, extract_flat: bool = True) -> Dict:
        def _extract():
            opts = {
                'quiet': True,
                'no_warnings': True,
                'skip_download': True,
                'extract_flat': extract_flat,
            }
            with yt_dlp.YoutubeDL(opts) as ydl:
                return ydl.extract_info(url, download=False)
        return self.retry.execute(_extract)
    
    def extract_deep(self, url: str) -> Dict:
        def _extract():
            opts = {
                'quiet': True,
                'no_warnings': True,
                'skip_download': True,
                'extract_flat': False,
                'writeinfojson': False,
                'getcomments': True,
                'getlikes': True,
                'getduration': True,
                'getthumbnail': True,
                'getdescription': True,
                'gettags': True,
                'getcategories': True,
                'getfilesize': True,
                'getformat': True,
            }
            if FETCH_LEVEL in ['maximum', 'paranoid']:
                opts['format'] = 'best'
                opts['listformats'] = False
            with yt_dlp.YoutubeDL(opts) as ydl:
                return ydl.extract_info(url, download=False)
        return self.retry.execute(_extract)
    
    def extract_hidden(self, video_id: str) -> Dict:
        hidden_data = {
            'seo_meta': {},
            'heatmap': [],
            'chapters': [],
            'endscreen': [],
            'cards': [],
            'transcript': None
        }
        
        try:
            url = f"https://www.youtube.com/watch?v={video_id}"
            headers = {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
                'Accept-Language': 'en-US,en;q=0.9',
                'Cookie': f'CONSENT=YES+cb.20210328-17-p0.en+FX+{random.randint(100, 999)}'
            }
            
            if self.session:
                response = self.session.get(url, headers=headers, timeout=REQUEST_TIMEOUT)
                html = response.text
            else:
                req = urllib.request.Request(url, headers=headers)
                with urllib.request.urlopen(req, timeout=REQUEST_TIMEOUT) as resp:
                    html = resp.read().decode('utf-8')
            
            ytid_match = re.search(r'var ytInitialData = ({.+?});</script>', html, re.DOTALL)
            if ytid_match:
                yt_data = json.loads(ytid_match.group(1))
                
                try:
                    heatmap = yt_data.get('playerOverlays', {}).get('playerOverlayRenderer', {}).get('decoratedPlayerBarRenderer', {}).get('decoratedPlayerBarRenderer', {}).get('playerBar', {}).get('multiMarkersPlayerBarRenderer', {}).get('markersMap', [])
                    if heatmap:
                        hidden_data['heatmap'] = heatmap
                except:
                    pass
                
                try:
                    chapters = yt_data.get('playerOverlays', {}).get('playerOverlayRenderer', {}).get('decoratedPlayerBarRenderer', {}).get('decoratedPlayerBarRenderer', {}).get('playerBar', {}).get('chapteredPlayerBarRenderer', {}).get('chapters', [])
                    hidden_data['chapters'] = chapters
                except:
                    pass
                
                try:
                    panels = yt_data.get('engagementPanels', [])
                    for panel in panels:
                        panel_id = panel.get('engagementPanelSectionListRenderer', {}).get('panelIdentifier', '')
                        if 'transcript' in panel_id.lower():
                            hidden_data['has_transcript'] = True
                except:
                    pass
                
                meta_match = re.search(r'<meta name="description" content="([^"]+)"', html)
                if meta_match:
                    hidden_data['seo_meta']['meta_description'] = meta_match.group(1)
                
                keywords_match = re.search(r'<meta name="keywords" content="([^"]+)"', html)
                if keywords_match:
                    hidden_data['seo_meta']['keywords'] = keywords_match.group(1).split(',')
            
            ytipr_match = re.search(r'var ytInitialPlayerResponse = ({.+?});</script>', html, re.DOTALL)
            if ytipr_match:
                player_data = json.loads(ytipr_match.group(1))
                
                try:
                    cards = player_data.get('cards', {}).get('cardCollectionRenderer', {}).get('cards', [])
                    hidden_data['cards'] = cards
                except:
                    pass
                
                try:
                    endscreen = player_data.get('endscreen', {}).get('endscreenRenderer', {}).get('elements', [])
                    hidden_data['endscreen'] = endscreen
                except:
                    pass
                
                try:
                    storyboards = player_data.get('storyboards', {})
                    hidden_data['storyboards'] = storyboards
                except:
                    pass
                    
        except Exception as e:
            hidden_data['error'] = str(e)
        
        return hidden_data
    
    def scrape_channel(self) -> ChannelData:
        print(f"\\n{'='*70}")
        print("📺 CHANNEL EXTRACTION")
        print(f"{'='*70}")
        
        channel = ChannelData(handle=CHANNEL_HANDLE)
        
        try:
            print("   Method 1: yt-dlp...")
            url = f"https://www.youtube.com/@{CHANNEL_HANDLE}"
            info = self.extract_basic(url)
            
            channel.id = info.get('channel_id') or info.get('uploader_id') or ""
            channel.title = info.get('channel') or info.get('uploader') or CHANNEL_HANDLE
            channel.description = info.get('description', '')
            channel.thumbnail = info.get('thumbnail', '')
            channel.url = f"https://www.youtube.com/@{CHANNEL_HANDLE}"
            
            channel.subscribers = info.get('channel_follower_count', 0)
            channel.subscribers_formatted = format_number(channel.subscribers)
            channel.extraction_method = "yt-dlp-basic"
            
        except Exception as e:
            print(f"      ✗ Failed: {e}")
        
        if FETCH_LEVEL in ['maximum', 'paranoid']:
            try:
                print("   Method 2: Deep extraction...")
                info = self.extract_deep(url)
                channel.title = info.get('channel') or channel.title
                channel.description = info.get('description') or channel.description
                
                if 'thumbnails' in info:
                    for thumb in info['thumbnails']:
                        if isinstance(thumb, dict):
                            if 'banner' in str(thumb.get('id', '')):
                                channel.banner = thumb.get('url', '')
                
                channel.extraction_method = "yt-dlp-deep"
            except Exception as e:
                print(f"      ✗ Failed: {e}")
        
        try:
            print("   Method 3: HTML scraping...")
            about_url = f"https://www.youtube.com/@{CHANNEL_HANDLE}/about"
            headers = {'User-Agent': 'Mozilla/5.0'}
            req = urllib.request.Request(about_url, headers=headers)
            
            with urllib.request.urlopen(req, timeout=REQUEST_TIMEOUT) as resp:
                html = resp.read().decode('utf-8')
            
            match = re.search(r'var ytInitialData = ({.+?});</script>', html, re.DOTALL)
            if match:
                data = json.loads(match.group(1))
                
                header = data.get('header', {}).get('c4TabbedHeaderRenderer', {})
                
                sub_text = header.get('subscriberCountText', {}).get('simpleText', '')
                if sub_text:
                    subs = self._parse_count_text(sub_text)
                    if subs > channel.subscribers:
                        channel.subscribers = subs
                        channel.subscribers_formatted = format_number(subs)
                
                if not channel.banner:
                    banner = header.get('banner', {})
                    if isinstance(banner, dict):
                        channel.banner = banner.get('bannerImage') or banner.get('thumbnails', [{}])[-1].get('url', '')
                
                channel.tv_banner = header.get('tvBanner', {}).get('thumbnails', [{}])[0].get('url', '')
                channel.mobile_banner = header.get('mobileBanner', {}).get('thumbnails', [{}])[0].get('url', '')
                
                metadata = data.get('metadata', {}).get('channelMetadataRenderer', {})
                channel.keywords = metadata.get('keywords', '').split(',') if metadata.get('keywords') else []
                channel.country = metadata.get('country', '')
                
                channel.extraction_method += "+html"
                
        except Exception as e:
            print(f"      ✗ Failed: {e}")
        
        self.store['channel'] = channel.to_dict()
        
        print(f"   ✅ {channel.title}")
        print(f"   👥 {channel.subscribers_formatted} subscribers")
        print(f"   🏳️  {channel.country or 'Unknown location'}")
        
        return channel
    
    def scrape_all_videos(self) -> List[VideoData]:
        print(f"\\n{'='*70}")
        print("🎬 VIDEO EXTRACTION (ALL TYPES)")
        print(f"{'='*70}")
        
        all_videos = []
        
        tabs = [
            ('videos', f'https://www.youtube.com/@{CHANNEL_HANDLE}/videos'),
            ('shorts', f'https://www.youtube.com/@{CHANNEL_HANDLE}/shorts'),
            ('streams', f'https://www.youtube.com/@{CHANNEL_HANDLE}/streams'),
        ]
        
        for tab_name, url in tabs:
            print(f"\\n   📂 {tab_name.upper()}...")
            videos = self._scrape_tab_complete(url, tab_name)
            all_videos.extend(videos)
            print(f"      ✅ {len(videos)} {tab_name}")
        
        videos = [v for v in all_videos if v.type == 'video']
        shorts = [v for v in all_videos if v.type == 'short']
        streams = [v for v in all_videos if v.type == 'stream']
        
        self.store['videos'] = [v.to_dict() for v in videos]
        self.store['shorts'] = [v.to_dict() for v in shorts]
        self.store['streams'] = [v.to_dict() for v in streams]
        
        total_views = sum(v.view_count for v in all_videos)
        self.store['stats'].update({
            'total_videos': len(videos),
            'total_shorts': len(shorts),
            'total_streams': len(streams),
            'total_views_calculated': total_views
        })
        
        if total_views > self.store['channel'].get('total_views', 0):
            self.store['channel']['total_views'] = total_views
            self.store['channel']['total_views_formatted'] = format_number(total_views)
        
        print(f"\\n   📊 TOTALS:")
        print(f"      Videos: {len(videos)}")
        print(f"      Shorts: {len(shorts)}")
        print(f"      Streams: {len(streams)}")
        print(f"      Combined views: {format_number(total_views)}")
        
        return all_videos
    
    def _scrape_tab_complete(self, url: str, tab_type: str) -> List[VideoData]:
        videos = []
        seen_ids = set()
        
        print("      Phase 1: Collecting video IDs...")
        all_entries = []
        
        start = 0
        max_iterations = 50  # Safety limit
        iteration = 0
        
        while iteration < max_iterations:
            iteration += 1
            try:
                opts = {
                    'quiet': True,
                    'no_warnings': True,
                    'skip_download': True,
                    'extract_flat': True,
                    'playliststart': start,
                    'playlistend': start + BATCH_SIZE,
                }
                
                with yt_dlp.YoutubeDL(opts) as ydl:
                    info = ydl.extract_info(url, download=False)
                    entries = info.get('entries', [])
                    
                    if not entries:
                        break
                    
                    new_entries = [e for e in entries if isinstance(e, dict) and e.get('id') not in seen_ids]
                    
                    for e in new_entries:
                        seen_ids.add(e['id'])
                        all_entries.append(e)
                    
                    print(f"         Batch {start}: +{len(new_entries)} (total: {len(all_entries)})")
                    
                    if len(entries) < BATCH_SIZE - 5:
                        break
                    
                    start += len(entries)
                    time.sleep(0.3)
                    
            except Exception as e:
                print(f"         ✗ Error: {e}")
                break
        
        print(f"      Collected {len(all_entries)} unique video IDs")
        
        print("      Phase 2: Enriching with details...")
        
        batch_size = 10
        total_batches = (len(all_entries) + batch_size - 1) // batch_size
        
        for i in range(0, len(all_entries), batch_size):
            batch = all_entries[i:i+batch_size]
            current_batch = i//batch_size + 1
            print(f"         Batch {current_batch}/{total_batches}...")
            
            for entry in batch:
                try:
                    video = self._enrich_video(entry, tab_type)
                    if video:
                        videos.append(video)
                except Exception as e:
                    print(f"            ✗ {entry.get('id', 'unknown')}: {e}")
            
            time.sleep(0.5)
        
        return videos
    
    def _enrich_video(self, entry: Dict, tab_type: str) -> Optional[VideoData]:
        video_id = entry.get('id')
        if not video_id:
            return None
        
        video = VideoData(id=video_id)
        video.url = f"https://www.youtube.com/watch?v={video_id}"
        video.extraction_time = datetime.now().isoformat()
        
        video.title = entry.get('title', 'Untitled')
        video.description = truncate_text(entry.get('description', ''))
        video.upload_date = entry.get('upload_date', '')
        video.published_at = self._format_iso_date(video.upload_date)
        video.published_timestamp = self._to_timestamp(video.upload_date)
        video.published_text = self._relative_time(video.upload_date)
        video.view_count = safe_int(entry.get('view_count'))
        video.view_count_formatted = format_number(video.view_count)
        
        video.thumbnail = f"https://i.ytimg.com/vi/{video_id}/mqdefault.jpg"
        video.thumbnail_high = f"https://i.ytimg.com/vi/{video_id}/hqdefault.jpg"
        video.thumbnails = [
            {'url': f"https://i.ytimg.com/vi/{video_id}/default.jpg", 'width': 120, 'height': 90},
            {'url': f"https://i.ytimg.com/vi/{video_id}/mqdefault.jpg", 'width': 320, 'height': 180},
            {'url': f"https://i.ytimg.com/vi/{video_id}/hqdefault.jpg", 'width': 480, 'height': 360},
            {'url': f"https://i.ytimg.com/vi/{video_id}/sddefault.jpg", 'width': 640, 'height': 480},
            {'url': f"https://i.ytimg.com/vi/{video_id}/maxresdefault.jpg", 'width': 1280, 'height': 720},
        ]
        
        duration_sec = safe_int(entry.get('duration'))
        video.duration_seconds = duration_sec
        video.duration = entry.get('duration_string') or self._format_duration(duration_sec)
        
        video.is_short = (
            tab_type == 'shorts' or 
            (duration_sec > 0 and duration_sec <= 60)
        )
        video.is_live = entry.get('is_live', False)
        video.was_live = entry.get('was_live', False)
        video.type = 'short' if video.is_short else ('stream' if video.was_live or video.is_live else 'video')
        
        video.extraction_method = 'batch-basic'
        
        if FETCH_LEVEL in ['maximum', 'paranoid']:
            try:
                self._deep_enrich_video(video)
            except Exception as e:
                video.retry_count += 1
        
        if FETCH_LEVEL == 'paranoid':
            try:
                hidden = self.extract_hidden(video_id)
                video.heatmap = hidden.get('heatmap', [])
                video.chapters = hidden.get('chapters', [])
                video.cards = hidden.get('cards', [])
                video.endscreen = hidden.get('endscreen', [])
                video.seo_meta = hidden.get('seo_meta', {})
            except Exception as e:
                pass
        
        return video
    
    def _deep_enrich_video(self, video: VideoData):
        def _extract():
            opts = {
                'quiet': True,
                'no_warnings': True,
                'skip_download': True,
                'extract_flat': False,
            }
            
            with yt_dlp.YoutubeDL(opts) as ydl:
                return ydl.extract_info(video.url, download=False)
        
        try:
            info = self.retry.execute(_extract)
            
            video.title = info.get('title', video.title)
            video.description = truncate_text(info.get('description', video.description), 1000)
            video.duration = info.get('duration_string') or video.duration
            video.duration_seconds = safe_int(info.get('duration'), video.duration_seconds)
            
            video.view_count = safe_int(info.get('view_count'), video.view_count)
            video.view_count_formatted = format_number(video.view_count)
            video.like_count = safe_int(info.get('like_count'))
            video.like_count_formatted = format_number(video.like_count)
            video.comment_count = safe_int(info.get('comment_count'))
            video.comment_count_formatted = format_number(video.comment_count)
            video.average_rating = info.get('average_rating', 0)
            
            video.tags = info.get('tags', [])
            video.categories = info.get('categories', [])
            video.language = info.get('language', '')
            video.age_limit = info.get('age_limit', 0)
            video.availability = info.get('availability', '')
            
            # Extract download formats
            if 'formats' in info:
                formats = []
                for f in info['formats']:
                    if f.get('vcodec', 'none') != 'none':  # Video formats
                        formats.append({
                            'format_id': f.get('format_id'),
                            'ext': f.get('ext'),
                            'resolution': f.get('resolution'),
                            'filesize': f.get('filesize'),
                            'filesize_approx': f.get('filesize_approx'),
                            'url': f.get('url'),
                            'quality': f.get('quality'),
                            'vcodec': f.get('vcodec'),
                            'acodec': f.get('acodec')
                        })
                video.download_formats = formats
                
                # Find best quality
                best_video = None
                best_audio = None
                for f in info['formats']:
                    if f.get('vcodec', 'none') != 'none' and f.get('acodec', 'none') == 'none':
                        if not best_video or f.get('height', 0) > best_video.get('height', 0):
                            best_video = f
                    if f.get('acodec', 'none') != 'none' and f.get('vcodec', 'none') == 'none':
                        if not best_audio or f.get('abr', 0) > best_audio.get('abr', 0):
                            best_audio = f
                
                if best_video:
                    video.best_video_url = best_video.get('url', '')
                    video.resolution = best_video.get('resolution', '')
                    video.fps = safe_int(best_video.get('fps'))
                    video.codec = best_video.get('vcodec', '')
                    video.is_4k = safe_int(best_video.get('height')) >= 2160
                    video.is_hdr = 'hdr' in str(best_video.get('dynamic_range', '')).lower()
                
                if best_audio:
                    video.best_audio_url = best_audio.get('url', '')
                    video.audio_codec = best_audio.get('acodec', '')
            
            if 'subtitles' in info:
                video.subtitles = [
                    {'lang': k, 'url': v[0].get('url', '')} 
                    for k, v in info['subtitles'].items() 
                    if isinstance(v, list) and v
                ]
            
            video.extraction_method = 'deep-full'
            
        except Exception as e:
            raise e
    
    def scrape_playlists(self) -> List[PlaylistData]:
        print(f"\\n{'='*70}")
        print("📁 PLAYLIST EXTRACTION")
        print(f"{'='*70}")
        
        url = f"https://www.youtube.com/@{CHANNEL_HANDLE}/playlists"
        
        all_playlists = []
        seen_ids = set()
        
        start = 0
        max_iterations = 30
        iteration = 0
        
        while iteration < max_iterations:
            iteration += 1
            try:
                opts = {
                    'quiet': True,
                    'no_warnings': True,
                    'skip_download': True,
                    'extract_flat': True,
                    'playliststart': start,
                    'playlistend': start + BATCH_SIZE,
                }
                
                with yt_dlp.YoutubeDL(opts) as ydl:
                    info = ydl.extract_info(url, download=False)
                    entries = info.get('entries', [])
                    
                    if not entries:
                        break
                    
                    for entry in entries:
                        if not isinstance(entry, dict):
                            continue
                        
                        pl_id = entry.get('id')
                        if not pl_id or pl_id in seen_ids:
                            continue
                        
                        seen_ids.add(pl_id)
                        
                        pl = PlaylistData(
                            id=pl_id,
                            title=entry.get('title', 'Untitled'),
                            description=truncate_text(entry.get('description', ''), 300),
                            url=f"https://www.youtube.com/playlist?list={pl_id}",
                            video_count=safe_int(entry.get('playlist_count')),
                            video_count_text=format_number(entry.get('playlist_count')),
                            extraction_method='basic'
                        )
                        
                        all_playlists.append(pl)
                    
                    print(f"   Batch {start}: +{len(entries)} (total: {len(all_playlists)})")
                    
                    if len(entries) < BATCH_SIZE - 5:
                        break
                    
                    start += len(entries)
                    time.sleep(0.3)
                    
            except Exception as e:
                print(f"   ✗ Error: {e}")
                break
        
        print(f"   Found {len(all_playlists)} playlists")
        
        enrich_count = min(10, len(all_playlists))
        print(f"   Enriching top {enrich_count} playlists...")
        
        for i, pl in enumerate(all_playlists[:enrich_count]):
            print(f"      [{i+1}] {pl.title[:40]}...")
            self._enrich_playlist(pl)
            time.sleep(0.3)
        
        self.store['playlists'] = [p.to_dict() for p in all_playlists]
        self.store['stats']['total_playlists'] = len(all_playlists)
        
        print(f"   ✅ Complete")
        
        return all_playlists
    
    def _enrich_playlist(self, pl: PlaylistData):
        try:
            def _extract():
                opts = {
                    'quiet': True,
                    'no_warnings': True,
                    'skip_download': True,
                    'extract_flat': True,
                    'playlistend': None,
                }
                
                with yt_dlp.YoutubeDL(opts) as ydl:
                    return ydl.extract_info(pl.url, download=False)
            
            info = self.retry.execute(_extract)
            
            videos = []
            video_ids = []
            
            for v in info.get('entries', []):
                if isinstance(v, dict):
                    vid_id = v.get('id')
                    if vid_id:
                        video_ids.append(vid_id)
                        videos.append({
                            'id': vid_id,
                            'title': v.get('title', 'Untitled'),
                            'duration': v.get('duration_string') or self._format_duration(safe_int(v.get('duration'))),
                            'url': f"https://www.youtube.com/watch?v={vid_id}"
                        })
            
            if videos:
                first_id = videos[0]['id']
                pl.thumbnail = f"https://i.ytimg.com/vi/{first_id}/mqdefault.jpg"
                pl.thumbnail_high = f"https://i.ytimg.com/vi/{first_id}/hqdefault.jpg"
                pl.videos = videos
                pl.video_ids = video_ids
                pl.video_count = len(videos)
                pl.video_count_text = format_number(len(videos))
            
            pl.extraction_method = 'full'
            
        except Exception as e:
            pl.extraction_method = f'failed:{str(e)[:50]}'
    
    def _format_duration(self, seconds: int) -> str:
        if not seconds or seconds <= 0:
            return "0:00"
        hours = seconds // 3600
        minutes = (seconds % 3600) // 60
        secs = seconds % 60
        if hours > 0:
            return f"{hours}:{minutes:02d}:{secs:02d}"
        return f"{minutes}:{secs:02d}"
    
    def _format_iso_date(self, date_str: str) -> str:
        if not date_str or len(date_str) != 8:
            return datetime.now().isoformat()
        try:
            return f"{date_str[:4]}-{date_str[4:6]}-{date_str[6:8]}T00:00:00Z"
        except:
            return datetime.now().isoformat()
    
    def _to_timestamp(self, date_str: str) -> int:
        try:
            if len(date_str) == 8:
                dt = datetime(int(date_str[:4]), int(date_str[4:6]), int(date_str[6:8]))
                return int(dt.timestamp())
        except:
            pass
        return 0
    
    def _relative_time(self, date_str: str) -> str:
        if not date_str or len(date_str) != 8:
            return "Recently"
        
        try:
            year, month, day = int(date_str[:4]), int(date_str[4:6]), int(date_str[6:8])
            date = datetime(year, month, day)
            now = datetime.now()
            diff = now - date
            
            days = diff.days
            if days < 0: return "Future"
            if days == 0: return "Today"
            if days == 1: return "Yesterday"
            if days < 7: return f"{days} days ago"
            if days < 30: return f"{days//7} weeks ago"
            if days < 365: return f"{days//30} months ago"
            return f"{days//365} years ago"
        except:
            return date_str
    
    def _parse_count_text(self, text: str) -> int:
        if not text:
            return 0
        
        text = text.lower().replace('subscribers', '').replace('views', '').strip()
        
        multipliers = {'k': 1000, 'm': 1000000, 'b': 1000000000}
        
        match = re.match(r'^(\d+(?:\.\d+)?)\s*([kmb])?$', text)
        if match:
            num = float(match.group(1))
            suffix = match.group(2)
            if suffix:
                return int(num * multipliers[suffix])
            return int(num)
        
        try:
            return int(float(text.replace(',', '')))
        except:
            return 0
    
    def save(self):
        with open(OUTPUT_FILE, 'w', encoding='utf-8') as f:
            json.dump(self.store, f, indent=2, ensure_ascii=False)
        
        (OUTPUT_DIR / "videos.json").write_text(
            json.dumps(self.store['videos'], indent=2, ensure_ascii=False),
            encoding='utf-8'
        )
        (OUTPUT_DIR / "shorts.json").write_text(
            json.dumps(self.store['shorts'], indent=2, ensure_ascii=False),
            encoding='utf-8'
        )
        (OUTPUT_DIR / "playlists.json").write_text(
            json.dumps(self.store['playlists'], indent=2, ensure_ascii=False),
            encoding='utf-8'
        )
        (OUTPUT_DIR / "channel.json").write_text(
            json.dumps(self.store['channel'], indent=2, ensure_ascii=False),
            encoding='utf-8'
        )
        
        try:
            import csv
            with open(OUTPUT_DIR / "videos.csv", 'w', newline='', encoding='utf-8') as f:
                if self.store['videos']:
                    writer = csv.DictWriter(f, fieldnames=['id', 'title', 'published_at', 'view_count', 'duration', 'url'])
                    writer.writeheader()
                    for v in self.store['videos']:
                        writer.writerow({
                            'id': v.get('id', ''),
                            'title': v.get('title', '')[:100],
                            'published_at': v.get('published_at', ''),
                            'view_count': v.get('view_count', 0),
                            'duration': v.get('duration', ''),
                            'url': v.get('url', '')
                        })
        except Exception as e:
            print(f"   CSV export failed: {e}")
        
        print(f"\\n💾 SAVED:")
        print(f"   Main: {OUTPUT_FILE}")
        print(f"   Videos: {OUTPUT_DIR / 'videos.json'}")
        print(f"   Shorts: {OUTPUT_DIR / 'shorts.json'}")
        print(f"   Playlists: {OUTPUT_DIR / 'playlists.json'}")
        print(f"   Channel: {OUTPUT_DIR / 'channel.json'}")
    
    def generate_report(self):
        print(f"\\n{'='*70}")
        print("📊 FINAL REPORT")
        print(f"{'='*70}")
        
        c = self.store['channel']
        s = self.store['stats']
        
        print(f"\\nChannel: {c.get('title', CHANNEL_HANDLE)}")
        print(f"ID: {c.get('id', 'unknown')}")
        print(f"Subscribers: {c.get('subscribers_formatted', '0')}")
        print(f"Total Views: {c.get('total_views_formatted', '0')}")
        print(f"Country: {c.get('country', 'unknown')}")
        
        print(f"\\nContent:")
        print(f"  Videos: {s.get('total_videos', 0):,}")
        print(f"  Shorts: {s.get('total_shorts', 0):,}")
        print(f"  Streams: {s.get('total_streams', 0):,}")
        print(f"  Playlists: {s.get('total_playlists', 0):,}")
        print(f"  TOTAL: {sum([s.get('total_videos', 0), s.get('total_shorts', 0), s.get('total_streams', 0)]):,}")
        
        print(f"\\nData Quality:")
        videos_with_likes = sum(1 for v in self.store['videos'] if v.get('like_count', 0) > 0)
        videos_with_downloads = sum(1 for v in self.store['videos'] if v.get('download_formats'))
        total_vids = len(self.store['videos'])
        
        if total_vids > 0:
            print(f"  Videos with likes: {videos_with_likes}/{total_vids} ({videos_with_likes/total_vids*100:.1f}%)")
            print(f"  Videos with download URLs: {videos_with_downloads}/{total_vids} ({videos_with_downloads/total_vids*100:.1f}%)")
        
        print(f"\\nExtraction Level: {FETCH_LEVEL}")
        print(f"Completed: {datetime.now().isoformat()}")

def main():
    print("=" * 70)
    print("   ULTIMATE YOUTUBE SCRAPER v6.0 - 'PHOENIX'")
    print("   Fixed, bulletproof, maximum data extraction")
    print("=" * 70)
    print(f"Channel: @{CHANNEL_HANDLE}")
    print(f"Level: {FETCH_LEVEL}")
    print(f"Max Retries: {MAX_RETRIES}")
    print("=" * 70)
    
    scraper = YouTubeOmniScraper()
    
    try:
        scraper.scrape_channel()
        scraper.scrape_all_videos()
        scraper.scrape_playlists()
        scraper.save()
        scraper.generate_report()
        
    except KeyboardInterrupt:
        print("\\n\\n⚠️  Interrupted by user")
        print("   Saving partial data...")
        scraper.save()
    except Exception as e:
        print(f"\\n\\n❌ Fatal error: {e}")
        import traceback
        traceback.print_exc()
        print("\\n   Attempting to save partial data...")
        scraper.save()

if __name__ == "__main__":
    main()
