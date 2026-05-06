import { useEffect, useRef } from 'react';
import doctorBase from '../assets/doctor-base.png';
import doctorGhost from '../assets/doctor-ghost.png';
import doctorLightRight from '../assets/doctor-light-right.png';
import doctorLightTop from '../assets/doctor-light-top.png';

const labels = ['Medical AI Platform', 'Software + Robotics', 'Clinical Support'];
const DEFAULT_SPOTLIGHT = { x: 0.34, y: 0.38 };

// These values are the safest place to tune the feel of the hero interaction.
// Lower the opacity caps or parallax numbers if you want an even quieter result.
const LIGHTING_TUNING = {
  rightOpacityCap: 0.38,
  topOpacityCap: 0.24,
  imageParallaxX: 14,
  imageParallaxY: 8,
  textParallaxX: 4,
  textParallaxY: 2.5,
  maxTiltX: 2.8,
  maxTiltY: 4.2,
};

const imageLayers = [
  {
    key: 'base',
    src: doctorBase,
    alt: 'Doctor in dramatic studio lighting wearing a white coat, surgical mask, glasses, and stethoscope.',
  },
  {
    key: 'right',
    src: doctorLightRight,
  },
  {
    key: 'top',
    src: doctorLightTop,
  },
  // Add more aligned lighting passes here later if you export them:
  // { key: 'left', src: doctorLightLeft },
  // { key: 'rim', src: doctorBlueRim },
];

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const lerp = (start, end, amount) => start + (end - start) * amount;
const smooth = (value) => value * value * (3 - 2 * value);

function Hero() {
  const heroRef = useRef(null);
  const tiltRef = useRef(null);
  const stackRef = useRef(null);
  const contentRef = useRef(null);
  const glowRef = useRef(null);
  const spotlightRef = useRef(null);
  const shadowRef = useRef(null);
  const layerRefs = useRef({});

  const registerLayer = (key) => (node) => {
    if (node) {
      layerRefs.current[key] = node;
    }
  };

  useEffect(() => {
    const heroNode = heroRef.current;
    const tiltNode = tiltRef.current;
    const stackNode = stackRef.current;
    const contentNode = contentRef.current;
    const glowNode = glowRef.current;
    const spotlightNode = spotlightRef.current;
    const shadowNode = shadowRef.current;

    if (!heroNode || !tiltNode || !stackNode || !contentNode || !glowNode || !spotlightNode || !shadowNode) {
      return undefined;
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finePointer = window.matchMedia('(pointer: fine)');
    let frameId = 0;
    const state = {
      initialized: false,
      spotlightX: 0,
      spotlightY: 0,
      targetSpotlightX: 0,
      targetSpotlightY: 0,
      shadowX: 0,
      shadowY: 0,
      targetShadowX: 0,
      targetShadowY: 0,
      glowX: 0,
      glowY: 0,
      targetGlowX: 0,
      targetGlowY: 0,
      tiltX: 0,
      tiltY: 0,
      targetTiltX: 0,
      targetTiltY: 0,
      translateX: 0,
      translateY: 0,
      targetTranslateX: 0,
      targetTranslateY: 0,
      contentX: 0,
      contentY: 0,
      targetContentX: 0,
      targetContentY: 0,
      scrollY: 0,
      targetScrollY: 0,
      scrollScale: 1.018,
      targetScrollScale: 1.018,
      rightOpacity: 0,
      topOpacity: 0,
      targetRightOpacity: 0,
      targetTopOpacity: 0,
    };

    const setDefaultAmbientTargets = (sync = false) => {
      const width = heroNode.offsetWidth;
      const height = heroNode.offsetHeight;
      const spotlightX = width * DEFAULT_SPOTLIGHT.x;
      const spotlightY = height * DEFAULT_SPOTLIGHT.y;
      const shadowX = spotlightX + width * 0.025;
      const shadowY = spotlightY - height * 0.015;

      state.targetSpotlightX = spotlightX;
      state.targetSpotlightY = spotlightY;
      state.targetShadowX = shadowX;
      state.targetShadowY = shadowY;

      if (sync || !state.initialized) {
        state.spotlightX = spotlightX;
        state.spotlightY = spotlightY;
        state.shadowX = shadowX;
        state.shadowY = shadowY;
      }
    };

    const syncTransforms = () => {
      spotlightNode.style.transform = `translate3d(${state.spotlightX}px, ${state.spotlightY}px, 0) translate(-50%, -50%)`;
      shadowNode.style.transform = `translate3d(${state.shadowX}px, ${state.shadowY}px, 0) translate(-50%, -50%)`;
      glowNode.style.transform = `translate3d(${state.glowX}px, ${state.glowY}px, 0)`;
      tiltNode.style.transform = `translate3d(${state.translateX}px, ${state.translateY}px, 0) rotateX(${state.tiltX}deg) rotateY(${state.tiltY}deg)`;
      stackNode.style.transform = `translate3d(0, ${state.scrollY}px, 0) scale(${state.scrollScale})`;
      contentNode.style.transform = `translate3d(${state.contentX}px, ${state.contentY}px, 0)`;

      if (layerRefs.current.right) {
        layerRefs.current.right.style.opacity = `${state.rightOpacity}`;
      }

      if (layerRefs.current.top) {
        layerRefs.current.top.style.opacity = `${state.topOpacity}`;
      }
    };

    const requestUpdate = () => {
      if (!frameId) {
        frameId = requestAnimationFrame(updateTransform);
      }
    };

    const resetPointerTargets = () => {
      setDefaultAmbientTargets();
      state.targetGlowX = 0;
      state.targetGlowY = 0;
      state.targetTiltX = 0;
      state.targetTiltY = 0;
      state.targetTranslateX = 0;
      state.targetTranslateY = 0;
      state.targetContentX = 0;
      state.targetContentY = 0;
      state.targetRightOpacity = 0;
      state.targetTopOpacity = 0;
      requestUpdate();
    };

    // Mouse movement is converted into normalized 0..1 values, then softly
    // crossfaded across pre-lit doctor renders. That keeps the effect cheap:
    // only opacity + transform are updated inside requestAnimationFrame.
    const handlePointerMove = (event) => {
      if (prefersReducedMotion.matches || !finePointer.matches) {
        return;
      }

      const rect = heroNode.getBoundingClientRect();
      const x = clamp(event.clientX - rect.left, 0, rect.width);
      const y = clamp(event.clientY - rect.top, 0, rect.height);
      const xRatio = x / rect.width;
      const yRatio = y / rect.height;
      const normalizedX = xRatio - 0.5;
      const normalizedY = yRatio - 0.5;
      const rightMix = smooth(clamp((xRatio - 0.24) / 0.76, 0, 1));
      const topMix = smooth(clamp((0.9 - yRatio) / 0.9, 0, 1));

      state.targetSpotlightX = x;
      state.targetSpotlightY = y;
      state.targetShadowX = x - normalizedX * 56;
      state.targetShadowY = y - normalizedY * 42;
      state.targetGlowX = normalizedX * 18;
      state.targetGlowY = normalizedY * -12;
      state.targetTiltX = normalizedY * -LIGHTING_TUNING.maxTiltX;
      state.targetTiltY = normalizedX * LIGHTING_TUNING.maxTiltY;
      state.targetTranslateX = normalizedX * -LIGHTING_TUNING.imageParallaxX;
      state.targetTranslateY = normalizedY * -LIGHTING_TUNING.imageParallaxY;
      state.targetContentX = normalizedX * LIGHTING_TUNING.textParallaxX;
      state.targetContentY = normalizedY * LIGHTING_TUNING.textParallaxY;
      state.targetRightOpacity = rightMix * LIGHTING_TUNING.rightOpacityCap;
      state.targetTopOpacity = topMix * LIGHTING_TUNING.topOpacityCap;
      requestUpdate();
    };

    const updateScrollTargets = () => {
      const offset = Math.max(window.scrollY, 0);
      state.targetScrollY = Math.max(offset * -0.055, -48);
      state.targetScrollScale = 1.018 + Math.min(offset * 0.00005, 0.03);
      requestUpdate();
    };

    const updateTransform = () => {
      frameId = 0;
      state.initialized = true;
      state.spotlightX = lerp(state.spotlightX, state.targetSpotlightX, 0.08);
      state.spotlightY = lerp(state.spotlightY, state.targetSpotlightY, 0.08);
      state.shadowX = lerp(state.shadowX, state.targetShadowX, 0.075);
      state.shadowY = lerp(state.shadowY, state.targetShadowY, 0.075);
      state.glowX = lerp(state.glowX, state.targetGlowX, 0.07);
      state.glowY = lerp(state.glowY, state.targetGlowY, 0.07);
      state.tiltX = lerp(state.tiltX, state.targetTiltX, 0.08);
      state.tiltY = lerp(state.tiltY, state.targetTiltY, 0.08);
      state.translateX = lerp(state.translateX, state.targetTranslateX, 0.075);
      state.translateY = lerp(state.translateY, state.targetTranslateY, 0.075);
      state.contentX = lerp(state.contentX, state.targetContentX, 0.065);
      state.contentY = lerp(state.contentY, state.targetContentY, 0.065);
      state.scrollY = lerp(state.scrollY, state.targetScrollY, 0.085);
      state.scrollScale = lerp(state.scrollScale, state.targetScrollScale, 0.085);
      state.rightOpacity = lerp(state.rightOpacity, state.targetRightOpacity, 0.08);
      state.topOpacity = lerp(state.topOpacity, state.targetTopOpacity, 0.08);
      syncTransforms();

      const isStillMoving =
        Math.abs(state.spotlightX - state.targetSpotlightX) > 0.24 ||
        Math.abs(state.spotlightY - state.targetSpotlightY) > 0.24 ||
        Math.abs(state.shadowX - state.targetShadowX) > 0.24 ||
        Math.abs(state.shadowY - state.targetShadowY) > 0.24 ||
        Math.abs(state.glowX - state.targetGlowX) > 0.08 ||
        Math.abs(state.glowY - state.targetGlowY) > 0.08 ||
        Math.abs(state.tiltX - state.targetTiltX) > 0.02 ||
        Math.abs(state.tiltY - state.targetTiltY) > 0.02 ||
        Math.abs(state.translateX - state.targetTranslateX) > 0.08 ||
        Math.abs(state.translateY - state.targetTranslateY) > 0.08 ||
        Math.abs(state.contentX - state.targetContentX) > 0.08 ||
        Math.abs(state.contentY - state.targetContentY) > 0.08 ||
        Math.abs(state.scrollY - state.targetScrollY) > 0.08 ||
        Math.abs(state.scrollScale - state.targetScrollScale) > 0.0008 ||
        Math.abs(state.rightOpacity - state.targetRightOpacity) > 0.002 ||
        Math.abs(state.topOpacity - state.targetTopOpacity) > 0.002;

      if (isStillMoving) {
        requestUpdate();
      }
    };

    const handleResize = () => {
      setDefaultAmbientTargets();
      updateScrollTargets();
    };

    setDefaultAmbientTargets(true);
    resetPointerTargets();

    if (prefersReducedMotion.matches) {
      syncTransforms();
      return undefined;
    }

    syncTransforms();
    updateScrollTargets();

    if (finePointer.matches) {
      heroNode.addEventListener('pointermove', handlePointerMove, { passive: true });
      heroNode.addEventListener('pointerleave', resetPointerTargets);
    }

    window.addEventListener('scroll', updateScrollTargets, { passive: true });
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(frameId);
      if (finePointer.matches) {
        heroNode.removeEventListener('pointermove', handlePointerMove);
        heroNode.removeEventListener('pointerleave', resetPointerTargets);
      }
      window.removeEventListener('scroll', updateScrollTargets);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <header className="hero" ref={heroRef}>
      <div className="hero__ambient" aria-hidden="true">
        <div className="hero__shadow" ref={shadowRef} />
        <div className="hero__spotlight" ref={spotlightRef} />
        <div className="hero__vignette" />
      </div>

      <nav className="site-nav" aria-label="Primary">
        <div className="site-nav__inner">
          <a className="site-nav__brand" href="#top">
            Health<span>Assist</span>
          </a>
          <a className="site-nav__link" href="#how-it-works">
            How it works
          </a>
          <a className="site-nav__button" href="#contact">
            Request a Demo
          </a>
        </div>
      </nav>

      <div className="hero__inner" id="top">
        <div className="hero__media-shell">
          <div className="hero__media-glow" aria-hidden="true" ref={glowRef} />
          <div className="hero__media-tilt" ref={tiltRef}>
            <figure className="hero__media-frame">
              <div className="hero__image-stack" ref={stackRef}>
                <img
                  className="hero__image-ghost"
                  src={doctorGhost}
                  alt=""
                  aria-hidden="true"
                  decoding="async"
                />
                {imageLayers.map((layer, index) => (
                  <img
                    key={layer.key}
                    ref={layer.key === 'base' ? null : registerLayer(layer.key)}
                    className={`hero__image-layer hero__image-layer--${layer.key}${
                      layer.key === 'base' ? ' hero__image-layer--base' : ' hero__image-layer--dynamic'
                    }`}
                    src={layer.src}
                    alt={layer.alt ?? ''}
                    aria-hidden={layer.key === 'base' ? undefined : 'true'}
                    fetchPriority={index === 0 ? 'high' : undefined}
                    loading={index === 0 ? 'eager' : undefined}
                    decoding="async"
                  />
                ))}
              </div>
            </figure>
          </div>
        </div>

        <div className="hero__content" ref={contentRef}>
          <h1 className="hero__headline">
            <span>AI-powered</span>
            <strong>healthcare</strong>
            <span>assistant</span>
          </h1>
          <p className="hero__subtitle">
            Intelligent diagnostics and clinical support through modern medical AI.
          </p>

          <ul className="hero__labels" aria-label="Platform categories">
            {labels.map((label) => (
              <li key={label}>{label}</li>
            ))}
          </ul>
        </div>

        <a className="hero__scroll" href="#how-it-works">
          <span className="hero__scroll-mouse" aria-hidden="true">
            <span className="hero__scroll-wheel" />
          </span>
          <span className="hero__scroll-label">Scroll</span>
        </a>
      </div>
    </header>
  );
}

export default Hero;
