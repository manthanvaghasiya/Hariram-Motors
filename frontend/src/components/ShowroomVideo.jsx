'use client';

import { useRef, useState, useEffect, useCallback } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Volume2, VolumeX, Maximize2, Minimize2, RotateCw } from 'lucide-react';

export default function ShowroomVideo() {
  const stageRef = useRef(null);
  const containerRef = useRef(null);
  const iframeRef = useRef(null);
  const playerRef = useRef(null);
  const controlsTimeoutRef = useRef(null);

  const [isMuted, setIsMuted] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isRotated, setIsRotated] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  // Pinned Scroll-Expanding Cinema Stage
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start start', 'end end'],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 110, damping: 24, mass: 0.35 });
  const cardScale = useTransform(smooth, [0, 0.85], [0.74, 1]);
  const cardRadius = useTransform(smooth, [0, 0.85], [32, 0]);
  const wordLeftX = useTransform(smooth, [0, 0.85], ['0%', '-42%']);
  const wordRightX = useTransform(smooth, [0, 0.85], ['0%', '42%']);
  const wordOpacity = useTransform(smooth, [0, 0.55], [1, 0]);
  const badgeOpacity = useTransform(smooth, [0.45, 0.85], [0, 1]);

  useEffect(() => {
    const updateSize = () => {
      if (isFullscreen) {
        setDimensions({ width: window.innerWidth, height: window.innerHeight });
      } else if (containerRef.current) {
        setDimensions({
          width: containerRef.current.clientWidth,
          height: containerRef.current.clientHeight,
        });
      }
    };
    updateSize();
    window.addEventListener('resize', updateSize);
    window.addEventListener('orientationchange', updateSize);
    let ro = null;
    if (containerRef.current) {
      ro = new ResizeObserver(updateSize);
      ro.observe(containerRef.current);
    }
    return () => {
      window.removeEventListener('resize', updateSize);
      window.removeEventListener('orientationchange', updateSize);
      ro?.disconnect();
    };
  }, [isFullscreen]);

  useEffect(() => {
    if (!isFullscreen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isFullscreen]);

  useEffect(() => {
    let player = null;
    const initYT = () => {
      if (!window.YT || !window.YT.Player) return;
      try {
        player = new window.YT.Player('showroom-yt-iframe', {
          events: {
            onReady: (e) => {
              try {
                const target = e?.target || player;
                if (target?.playVideo) {
                  playerRef.current = target;
                  target.mute?.();
                  target.playVideo();
                }
              } catch (_) {}
            },
            onStateChange: (e) => {
              try {
                const target = e?.target || playerRef.current || player;
                if (e?.data === 2) target?.playVideo?.();
                if (e?.data === 0) {
                  target?.seekTo?.(0);
                  target?.playVideo?.();
                }
              } catch (_) {}
            },
          },
        });
      } catch (_) {}
    };

    if (window.YT?.Player) initYT();
    else {
      const prevCallback = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        prevCallback?.();
        initYT();
      };
      if (!document.getElementById('yt-iframe-api')) {
        const tag = document.createElement('script');
        tag.id = 'yt-iframe-api';
        tag.src = 'https://www.youtube.com/iframe_api';
        const firstScript = document.getElementsByTagName('script')[0];
        firstScript?.parentNode?.insertBefore(tag, firstScript);
      }
    }
    return () => {
      try {
        player?.destroy?.();
      } catch (_) {}
    };
  }, []);

  useEffect(() => {
    const handleOtherVideoUnmuted = (e) => {
      if (e.detail?.src !== 'showroom-video') {
        setIsMuted(true);
        playerRef.current?.mute?.();
      }
    };
    window.addEventListener('video-unmuted', handleOtherVideoUnmuted);
    return () => window.removeEventListener('video-unmuted', handleOtherVideoUnmuted);
  }, []);

  const enterFullscreenMode = useCallback(async () => {
    const elem = containerRef.current;
    if (!elem) return;
    try {
      await (elem.requestFullscreen?.() || elem.webkitRequestFullscreen?.());
    } catch (_) {}
    setIsFullscreen(true);
    setShowControls(true);
    try {
      await screen.orientation?.lock?.('landscape');
    } catch (_) {}
  }, []);

  const exitFullscreenMode = useCallback(async () => {
    try {
      if (document.fullscreenElement || document.webkitFullscreenElement) {
        await (document.exitFullscreen?.() || document.webkitExitFullscreen?.());
      }
    } catch (_) {}
    setIsFullscreen(false);
    setIsRotated(false);
    setShowControls(true);
    try {
      screen.orientation?.unlock?.();
    } catch (_) {}
  }, []);

  useEffect(() => {
    const handleChange = () => {
      const native = !!(document.fullscreenElement || document.webkitFullscreenElement);
      if (!native && isFullscreen) {
        setIsFullscreen(false);
        setIsRotated(false);
      }
    };
    const onEsc = (e) => {
      if (e.key === 'Escape' && isFullscreen) exitFullscreenMode();
    };
    document.addEventListener('fullscreenchange', handleChange);
    document.addEventListener('webkitfullscreenchange', handleChange);
    window.addEventListener('keydown', onEsc);
    return () => {
      document.removeEventListener('fullscreenchange', handleChange);
      document.removeEventListener('webkitfullscreenchange', handleChange);
      window.removeEventListener('keydown', onEsc);
    };
  }, [isFullscreen, exitFullscreenMode]);

  const resetControlsTimer = useCallback(() => {
    if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
    if (isFullscreen) {
      controlsTimeoutRef.current = setTimeout(() => setShowControls(false), 3500);
    }
  }, [isFullscreen]);

  const toggleMute = (e) => {
    e?.stopPropagation();
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (playerRef.current?.mute) {
      if (nextMuted) playerRef.current.mute();
      else {
        playerRef.current.unMute();
        window.dispatchEvent(new CustomEvent('video-unmuted', { detail: { src: 'showroom-video' } }));
      }
    } else if (iframeRef.current) {
      iframeRef.current.contentWindow?.postMessage(
        `{"event":"command","func":"${nextMuted ? 'mute' : 'unMute'}","args":""}`,
        '*'
      );
      if (!nextMuted) {
        window.dispatchEvent(new CustomEvent('video-unmuted', { detail: { src: 'showroom-video' } }));
      }
    }
  };

  const toggleFullscreen = (e) => {
    e?.stopPropagation();
    if (isFullscreen) exitFullscreenMode();
    else enterFullscreenMode();
  };

  const getIframeStyle = useCallback(() => {
    const { width: W, height: H } = dimensions;
    const videoRatio = 16 / 9;
    if (!W || !H) {
      return { position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '100%', height: '100%', border: 'none', pointerEvents: 'none' };
    }
    if (isFullscreen) {
      const isPortrait = H > W;
      if (isPortrait && isRotated) {
        let targetW = H;
        let targetH = Math.ceil(H / videoRatio);
        if (targetH > W) { targetH = W; targetW = Math.ceil(W * videoRatio); }
        return { position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%) rotate(90deg)', width: `${targetW}px`, height: `${targetH}px`, maxWidth: 'none', maxHeight: 'none', border: 'none', pointerEvents: 'none' };
      }
      const cr = W / H;
      const targetW = cr >= videoRatio ? Math.ceil(H * videoRatio) : W;
      const targetH = cr >= videoRatio ? H : Math.ceil(W / videoRatio);
      return { position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: `${targetW}px`, height: `${targetH}px`, maxWidth: 'none', maxHeight: 'none', border: 'none', pointerEvents: 'none' };
    }
    const cr = W / H;
    const baseW = cr > videoRatio ? W : H * videoRatio;
    const baseH = cr > videoRatio ? W / videoRatio : H;
    const scaleFactor = W < 640 ? 1.38 : 1.26;
    return { position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: `${Math.ceil(baseW * scaleFactor)}px`, height: `${Math.ceil(baseH * scaleFactor)}px`, maxWidth: 'none', maxHeight: 'none', border: 'none', pointerEvents: 'none' };
  }, [dimensions, isFullscreen, isRotated]);

  return (
    <section ref={stageRef} className="relative h-[185vh] md:h-[210vh] bg-[#08080a] text-[#f4f1ea]">
      <div className="sticky top-0 h-[100svh] w-full flex items-center justify-center overflow-hidden">
        {/* Background radial glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(50% 45% at 50% 50%, rgba(139,116,232,0.14), transparent 70%)',
          }}
        />

        {/* Giant parting background words — framed cleanly inside viewport with strong legibility */}
        <motion.span
          aria-hidden="true"
          style={{ x: wordLeftX, opacity: wordOpacity }}
          className="pointer-events-none absolute left-6 sm:left-12 md:left-16 top-[16%] md:top-[17%] text-[clamp(2.2rem,6.6vw,6.2rem)] font-bold tracking-[-0.045em] leading-none text-[#f4f1ea] drop-shadow-[0_6px_28px_rgba(0,0,0,0.92)] z-20 will-change-transform"
        >
          INSIDE
        </motion.span>
        <motion.span
          aria-hidden="true"
          style={{ x: wordRightX, opacity: wordOpacity }}
          className="pointer-events-none absolute right-6 sm:right-12 md:right-16 bottom-[18%] md:bottom-[20%] font-editorial italic font-normal text-[clamp(2.5rem,7.2vw,6.8rem)] leading-none text-[#e9d5ff] drop-shadow-[0_6px_32px_rgba(0,0,0,0.95)] z-20 will-change-transform"
        >
          Showroom
        </motion.span>

        {/* Expanding Cinema Viewport */}
        <motion.div
          ref={containerRef}
          data-cursor={isMuted ? 'SOUND' : 'SHOWROOM'}
          style={isFullscreen ? undefined : { scale: cardScale, borderRadius: cardRadius }}
          className={
            isFullscreen
              ? 'fixed inset-0 z-[99999] w-screen h-screen bg-black flex items-center justify-center overflow-hidden'
              : 'relative z-10 w-full h-[60svh] sm:h-[78svh] md:h-[100svh] bg-black overflow-hidden shadow-[0_32px_90px_rgba(0,0,0,0.75)] will-change-transform border border-white/10'
          }
        >
          <iframe
            id="showroom-yt-iframe"
            ref={iframeRef}
            style={getIframeStyle()}
            src="https://www.youtube.com/embed/Y2ZcHOgOJN0?enablejsapi=1&autoplay=1&mute=1&loop=1&playlist=Y2ZcHOgOJN0&controls=0&rel=0&modestbranding=1&playsinline=1&iv_load_policy=3&disablekb=1&fs=0"
            title="Hariram Motors Showroom Virtual Tour"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />

          <div
            onClick={() => {
              if (isFullscreen) { setShowControls((p) => !p); resetControlsTimer(); }
            }}
            onMouseMove={() => {
              if (isFullscreen) { setShowControls(true); resetControlsTimer(); }
            }}
            className="absolute inset-0 z-10 bg-transparent pointer-events-auto"
          />

          {/* Subtle top/bottom vignette scrim for headline & control contrast */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-black/45 via-transparent to-black/60"
          />

          {/* Reveals when expanded to fullscreen canvas */}
          {!isFullscreen && (
            <motion.div
              style={{ opacity: badgeOpacity }}
              className="pointer-events-none absolute bottom-6 left-5 sm:bottom-10 sm:left-10 z-20 flex items-center gap-3 rounded-full border border-white/15 bg-black/65 backdrop-blur-md px-4 py-2"
            >
              <span className="h-2 w-2 rounded-full bg-[#a78bfa] animate-atelier-pulse" />
              <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-[#f4f1ea]">
                Hariram Motors · Live Floor Tour · Surat
              </span>
            </motion.div>
          )}

          {/* Controls — positioned bottom-right to stay clear of the fixed top navbar */}
          <div
            className={`absolute bottom-6 right-5 sm:bottom-10 sm:right-10 sm:pr-16 z-30 flex items-center gap-2 transition-opacity duration-300 ${
              isFullscreen && !showControls ? 'opacity-0 pointer-events-none' : 'opacity-100'
            }`}
          >
            {isFullscreen && dimensions.height > dimensions.width && (
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); setIsRotated((p) => !p); }}
                aria-label="Rotate video"
                className={`h-11 w-11 rounded-full backdrop-blur-md flex items-center justify-center border cursor-pointer ${
                  isRotated ? 'bg-[#7c3aed] border-[#a78bfa] text-white' : 'bg-black/65 border-white/20 text-white'
                }`}
              >
                <RotateCw className="h-4 w-4" />
              </button>
            )}
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? 'Unmute video' : 'Mute video'}
              className={`h-11 w-11 rounded-full backdrop-blur-md flex items-center justify-center border transition-colors cursor-pointer ${
                !isMuted ? 'bg-[#7c3aed] border-[#a78bfa] text-white' : 'bg-black/65 border-white/20 text-white hover:bg-black/90'
              }`}
            >
              {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
              className="h-11 w-11 rounded-full bg-black/65 hover:bg-black/90 backdrop-blur-md flex items-center justify-center border border-white/20 text-white cursor-pointer"
            >
              {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
