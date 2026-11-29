import React, { useState, useEffect, useRef } from 'react';
import { Music, Play, Pause, Volume2, VolumeX, Disc3, ExternalLink } from 'lucide-react';
import { MusicSourceType } from '../types';

interface MusicPlayerProps {
  type: MusicSourceType;
  url: string;
  title: string;
  artist: string;
  autoPlay?: boolean;
}

export const MusicPlayer: React.FC<MusicPlayerProps> = ({
  type,
  url,
  title,
  artist,
  autoPlay = true,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  // Audio synthesize fallback generator for preset music with auto-play on load
  useEffect(() => {
    if (type === 'preset' || type === 'custom_audio') {
      const audio = new Audio();
      
      // Reliable royalty-free audio tracks that play seamlessly across all devices
      if (url.includes('rain') || url.includes('sorry')) {
        audio.src = 'https://assets.mixkit.co/music/preview/mixkit-serene-view-443.mp3';
      } else if (
        url.includes('romantic') || 
        url.includes('valentine') || 
        url.includes('anniversary') || 
        url.includes('proposal')
      ) {
        audio.src = 'https://assets.mixkit.co/music/preview/mixkit-romantic-moment-1143.mp3';
      } else if (url.includes('graduation') || url.includes('congratulations')) {
        audio.src = 'https://assets.mixkit.co/music/preview/mixkit-inspiring-cinematic-ambient-1162.mp3';
      } else if (url.startsWith('http')) {
        audio.src = url;
      } else {
        audio.src = 'https://assets.mixkit.co/music/preview/mixkit-celebration-happiness-guitar-14.mp3';
      }

      audio.loop = true;
      audioRef.current = audio;

      // Autoplay: attempt immediate playback, with seamless one-touch fallback on screen touch or scroll
      const attemptPlay = () => {
        audio.play()
          .then(() => {
            setIsPlaying(true);
          })
          .catch(() => {
            // As soon as user touches or scrolls anywhere on screen, play audio immediately
            const startOnInteraction = () => {
              if (audioRef.current) {
                audioRef.current.play()
                  .then(() => setIsPlaying(true))
                  .catch(() => {});
              }
              cleanup();
            };

            const cleanup = () => {
              window.removeEventListener('click', startOnInteraction);
              window.removeEventListener('touchstart', startOnInteraction);
              window.removeEventListener('scroll', startOnInteraction);
              window.removeEventListener('keydown', startOnInteraction);
            };

            window.addEventListener('click', startOnInteraction, { passive: true, once: true });
            window.addEventListener('touchstart', startOnInteraction, { passive: true, once: true });
            window.addEventListener('scroll', startOnInteraction, { passive: true, once: true });
            window.addEventListener('keydown', startOnInteraction, { passive: true, once: true });
          });
      };

      if (autoPlay) {
        attemptPlay();
      }

      return () => {
        audio.pause();
        audioRef.current = null;
      };
    } else if (type === 'youtube' && autoPlay) {
      // Seamless autoplay for YouTube videos: trigger on load and on first touch/scroll
      const playYouTube = () => {
        if (iframeRef.current && iframeRef.current.contentWindow) {
          iframeRef.current.contentWindow.postMessage('{"event":"command","func":"playVideo","args":""}', '*');
          setIsPlaying(true);
        }
      };

      // Attempt immediate play
      setTimeout(playYouTube, 1000);

      window.addEventListener('click', playYouTube, { passive: true, once: true });
      window.addEventListener('touchstart', playYouTube, { passive: true, once: true });
      window.addEventListener('scroll', playYouTube, { passive: true, once: true });
      window.addEventListener('keydown', playYouTube, { passive: true, once: true });

      return () => {
        window.removeEventListener('click', playYouTube);
        window.removeEventListener('touchstart', playYouTube);
        window.removeEventListener('scroll', playYouTube);
        window.removeEventListener('keydown', playYouTube);
      };
    }
  }, [type, url, autoPlay]);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        audioRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
      }
    } else if (type === 'youtube' && iframeRef.current && iframeRef.current.contentWindow) {
      if (isPlaying) {
        iframeRef.current.contentWindow.postMessage('{"event":"command","func":"pauseVideo","args":""}', '*');
        setIsPlaying(false);
      } else {
        iframeRef.current.contentWindow.postMessage('{"event":"command","func":"playVideo","args":""}', '*');
        setIsPlaying(true);
      }
    } else {
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
    }
    setIsMuted(!isMuted);
  };

  // Convert Spotify URL to embed
  const getSpotifyEmbedUrl = (rawUrl: string) => {
    try {
      if (rawUrl.includes('/track/')) {
        const id = rawUrl.split('/track/')[1].split('?')[0];
        return `https://open.spotify.com/embed/track/${id}?utm_source=generator&theme=0`;
      }
      if (rawUrl.includes('/playlist/')) {
        const id = rawUrl.split('/playlist/')[1].split('?')[0];
        return `https://open.spotify.com/embed/playlist/${id}?utm_source=generator&theme=0`;
      }
    } catch {
      // fallback
    }
    return 'https://open.spotify.com/embed/track/0VjIjW4GlUZAMYd2vXMi3b?utm_source=generator&theme=0';
  };

  // Convert YouTube URL to embed with autoplay support
  const getYouTubeEmbedUrl = (rawUrl: string) => {
    let videoId = 'rtOvBOTyX00';
    if (rawUrl.includes('v=')) {
      videoId = rawUrl.split('v=')[1].split('&')[0];
    } else if (rawUrl.includes('youtu.be/')) {
      videoId = rawUrl.split('youtu.be/')[1].split('?')[0];
    }
    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    return `https://www.youtube.com/embed/${videoId}?autoplay=1&enablejsapi=1&loop=1&playlist=${videoId}&playsinline=1&origin=${origin}`;
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 select-none">
      {/* Background YouTube Audio Stream (Always mounted so song plays immediately on website open) */}
      {type === 'youtube' && !isExpanded && (
        <div className="fixed -bottom-96 -right-96 w-1 h-1 opacity-0 pointer-events-none overflow-hidden">
          <iframe
            ref={iframeRef}
            src={getYouTubeEmbedUrl(url)}
            width="100%"
            height="100%"
            title="Background Audio Player"
            frameBorder="0"
            allow="autoplay; encrypted-media"
            onLoad={() => {
              iframeRef.current?.contentWindow?.postMessage('{"event":"command","func":"playVideo","args":""}', '*');
            }}
          />
        </div>
      )}

      {/* Expanded Spotify / YouTube Player View */}
      {isExpanded && (
        <div className="mb-3 w-80 md:w-96 bg-slate-900/95 border border-white/15 backdrop-blur-xl rounded-2xl p-4 shadow-2xl transition-all">
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <div className="flex items-center space-x-2">
              <Disc3 className="w-5 h-5 text-rose-400 animate-spin" />
              <span className="text-sm font-semibold text-white">Occasion Soundtrack</span>
            </div>
            <button
              onClick={() => setIsExpanded(false)}
              className="text-xs text-slate-400 hover:text-white px-2 py-0.5 rounded-md hover:bg-white/10"
            >
              Minimize
            </button>
          </div>

          <div className="mt-3">
            {type === 'spotify' ? (
              <iframe
                src={getSpotifyEmbedUrl(url)}
                width="100%"
                height="152"
                frameBorder="0"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
                className="rounded-xl shadow-inner"
              />
            ) : type === 'youtube' ? (
              <div className="rounded-xl overflow-hidden aspect-video shadow-inner">
                <iframe
                  ref={iframeRef}
                  src={getYouTubeEmbedUrl(url)}
                  width="100%"
                  height="100%"
                  title="YouTube video player"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  onLoad={() => {
                    iframeRef.current?.contentWindow?.postMessage('{"event":"command","func":"playVideo","args":""}', '*');
                  }}
                />
              </div>
            ) : (
              <div className="p-3 bg-white/5 rounded-xl flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-white">{title || 'Special Melody'}</p>
                  <p className="text-xs text-rose-300">{artist || 'Customsitesnepal Special'}</p>
                </div>
                <button
                  onClick={togglePlay}
                  className="p-3 rounded-full bg-rose-500 text-white hover:bg-rose-600 shadow-lg shadow-rose-500/30 transition-transform active:scale-95"
                >
                  {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Floating Vinyl Capsule Button */}
      <div className="flex items-center space-x-2 bg-slate-900/90 border border-white/15 backdrop-blur-md rounded-full pl-2 pr-4 py-2 shadow-2xl hover:border-rose-400/50 transition-all">
        {/* Animated Vinyl Disc */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="relative w-11 h-11 rounded-full bg-slate-950 flex items-center justify-center border-2 border-slate-700 shadow-inner group cursor-pointer"
          title="Click to view full music player"
        >
          <div className={`w-full h-full rounded-full flex items-center justify-center ${isPlaying ? 'animate-spin' : ''}`} style={{ animationDuration: '4s' }}>
            {/* Vinyl grooves */}
            <div className="w-8 h-8 rounded-full border border-slate-800 flex items-center justify-center bg-gradient-to-tr from-slate-900 to-slate-800">
              <div className="w-3.5 h-3.5 rounded-full bg-rose-500 flex items-center justify-center text-[8px] text-white font-bold">
                ♪
              </div>
            </div>
          </div>

          {/* Equalizer animation overlay when playing */}
          {isPlaying && (
            <div className="absolute -top-1 -right-1 flex space-x-0.5 h-3 items-end">
              <span className="w-1 bg-rose-400 rounded-full animate-bounce" style={{ height: '100%', animationDelay: '0ms' }} />
              <span className="w-1 bg-rose-400 rounded-full animate-bounce" style={{ height: '70%', animationDelay: '150ms' }} />
              <span className="w-1 bg-rose-400 rounded-full animate-bounce" style={{ height: '90%', animationDelay: '300ms' }} />
            </div>
          )}
        </button>

        {/* Track Info */}
        <div 
          onClick={() => setIsExpanded(!isExpanded)}
          className="cursor-pointer max-w-[130px] md:max-w-[160px] truncate"
        >
          <p className="text-xs font-semibold text-white truncate leading-tight flex items-center gap-1">
            <Music className="w-3 h-3 text-rose-400 shrink-0" />
            <span className="truncate">{title || 'Special Track'}</span>
          </p>
          <p className="text-[10px] text-slate-400 truncate">{artist || 'Special Occasion'}</p>
        </div>

        {/* Quick Play/Pause for Preset Audio */}
        {(type === 'preset' || type === 'custom_audio') && (
          <button
            onClick={togglePlay}
            className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            title={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
          </button>
        )}

        {/* Toggle Expand */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-xs text-rose-300 hover:text-white px-1 font-medium transition-colors"
          title="Open song controls"
        >
          {isExpanded ? 'Hide' : 'Open'}
        </button>
      </div>
    </div>
  );
};
