'use client';

import { useRef, useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { Volume2, VolumeX, Play } from 'lucide-react';

export default function ReelVideo({ src, customerName, carModel, className = '' }) {
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const iframeRef = useRef(null);

  const [hasStarted, setHasStarted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const isYouTube = src && (src.includes('youtube.com') || src.includes('youtu.be'));
  let youtubeId = '';
  if (isYouTube) {
    if (src.includes('/shorts/')) youtubeId = src.split('/shorts/')[1].split('?')[0];
    else if (src.includes('youtu.be/')) youtubeId = src.split('youtu.be/')[1].split('?')[0];
    else if (src.includes('v=')) youtubeId = src.split('v=')[1].split('&')[0];
  }

  const sendYouTubeCommand = useCallback((func, args = []) => {
    if (iframeRef.current?.contentWindow) {
      try {
        iframeRef.current.contentWindow.postMessage(
          JSON.stringify({ event: 'command', func, args }),
          '*'
        );
      } catch (_) {}
    }
  }, []);

  const pauseAndMute = useCallback(() => {
    if (isYouTube) {
      sendYouTubeCommand('pauseVideo');
      sendYouTubeCommand('mute');
    } else if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.muted = true;
    }
    setIsPlaying(false);
    setIsMuted(true);
  }, [isYouTube, sendYouTubeCommand]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting && isPlaying) pauseAndMute();
        });
      },
      { threshold: 0.25 }
    );
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [isPlaying, pauseAndMute]);

  useEffect(() => {
    const handleGlobalPlay = (e) => {
      if (e.detail?.id !== src) pauseAndMute();
    };
    const handleStopAll = () => pauseAndMute();
    window.addEventListener('global-video-play', handleGlobalPlay);
    window.addEventListener('stop-all-reels', handleStopAll);
    return () => {
      window.removeEventListener('global-video-play', handleGlobalPlay);
      window.removeEventListener('stop-all-reels', handleStopAll);
    };
  }, [src, pauseAndMute]);

  const handleTogglePlay = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    if (isPlaying) {
      if (isYouTube) sendYouTubeCommand('pauseVideo');
      else videoRef.current?.pause();
      setIsPlaying(false);
    } else {
      if (!hasStarted) setHasStarted(true);
      if (isYouTube) {
        sendYouTubeCommand('unMute');
        sendYouTubeCommand('playVideo');
      } else if (videoRef.current) {
        videoRef.current.muted = false;
        videoRef.current.play().catch(() => {});
      }
      setIsPlaying(true);
      setIsMuted(false);
      window.dispatchEvent(new CustomEvent('global-video-play', { detail: { id: src } }));
    }
  };

  const toggleMute = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    const newMuted = !isMuted;
    setIsMuted(newMuted);
    if (isYouTube) sendYouTubeCommand(newMuted ? 'mute' : 'unMute');
    else if (videoRef.current) videoRef.current.muted = newMuted;
  };

  const posterUrl =
    isYouTube && youtubeId
      ? `https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`
      : src?.includes('cloudinary.com')
        ? src.replace('f_auto', 'f_auto,so_1').replace(/\.(mp4|MOV|mov)$/i, '.jpg')
        : undefined;

  return (
    <div
      ref={containerRef}
      role="button"
      tabIndex={0}
      aria-label={`${isPlaying ? 'Pause' : 'Play'} reel: ${customerName || 'Customer story'}`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleTogglePlay(e);
        }
      }}
      className={`relative w-full h-full bg-[#0b0b0e] overflow-hidden group cursor-pointer select-none ${className}`}
      onClick={handleTogglePlay}
    >
      {hasStarted ? (
        isYouTube ? (
          <iframe
            ref={iframeRef}
            className="w-full h-full object-contain absolute inset-0 pointer-events-none"
            src={`https://www.youtube.com/embed/${youtubeId}?enablejsapi=1&autoplay=1&mute=0&loop=1&playlist=${youtubeId}&controls=0&rel=0&modestbranding=1&playsinline=1`}
            title={customerName || 'Customer Reel'}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            onLoad={() => {
              sendYouTubeCommand('unMute');
              sendYouTubeCommand('playVideo');
            }}
          />
        ) : (
          <video
            ref={videoRef}
            src={src.includes('cloudinary.com') ? src.replace('f_auto', 'f_mp4') + '?sw_ignore=true' : src}
            className="w-full h-full object-contain"
            muted={isMuted}
            autoPlay
            loop
            playsInline
            preload="auto"
          />
        )
      ) : (
        posterUrl && (
          <Image
            src={posterUrl}
            alt={customerName || 'Reel preview'}
            fill
            sizes="(max-width: 640px) 82vw, (max-width: 1024px) 42vw, 24vw"
            className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
            unoptimized
          />
        )
      )}

      {/* Editorial Scrim */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/20" />

      {/* Minimal Champagne Play Trigger */}
      {!isPlaying && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-white/30 bg-black/45 backdrop-blur-md text-[#f4f1ea] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#7c3aed] group-hover:border-[#a78bfa] group-hover:text-white">
            <Play className="h-5 w-5 ml-0.5" fill="currentColor" />
          </div>
        </div>
      )}

      {/* Sound toggle while playing */}
      {isPlaying && (
        <button
          type="button"
          onClick={toggleMute}
          onPointerDown={(e) => e.stopPropagation()}
          aria-label={isMuted ? 'Unmute reel' : 'Mute reel'}
          className="absolute top-3.5 right-3.5 z-30 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/70 backdrop-blur-md border border-white/20 text-white hover:bg-black/90 transition-colors cursor-pointer"
        >
          {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4 text-[#a78bfa]" />}
        </button>
      )}

      {(customerName || carModel) && (
        <div className="pointer-events-none absolute bottom-4 left-4 right-4 z-20">
          {carModel && (
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#c4b5fd] mb-1 truncate">
              {carModel}
            </p>
          )}
          {customerName && (
            <p className="text-sm font-semibold text-[#f4f1ea] truncate">
              {customerName}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
