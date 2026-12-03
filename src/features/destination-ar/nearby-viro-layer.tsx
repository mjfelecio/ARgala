import { useCallback, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { ViroAnimations, ViroNode } from '@reactvision/react-viro';
import { useReducedMotion } from 'react-native-reanimated';
import { useTranslation } from 'react-i18next';
import type { Coordinate } from '@/features/location/geo';
import { ArText } from './ar-text';
import { cameraHeadingModule } from './camera-heading';
import { HolographicFrame } from './holographic-frame';
import { nearbyCardDefaults } from './nearby-card-layout';
import { CameraNorthAlignment, matchCameraHeading, type NearbyCard, type NearbyHeadingStatus } from './nearby-mode';
import type { ArNativeStyle } from './native-styles';
import { validPose } from './scene-geometry';
import type { PoseSample, Vector3 } from './types';

export type NearbySceneContent = Readonly<{
  enabled: boolean;
  result: { id: number; origin: Coordinate; receivedAt: number } | null;
  cards: readonly NearbyCard[];
  onHeading(status: NearbyHeadingStatus): void;
  onSelectPlace(resultId: number, providerId: string): void;
}>;

const pairingMs = 250;
const headingMaxAgeMs = 180;
const transformIntervalMs = 100;
const minimumTranslationMeters = 0.02;
let nextHeadingOwner = 0;
const origin: Vector3 = [0, 0, 0];

export function NearbyViroLayer({ content, tracking, interactive, animateArrival, registerPose, style }: {
  content: NearbySceneContent; tracking: boolean; interactive: boolean; animateArrival: boolean; registerPose(listener: (pose: PoseSample) => void): () => void; style: ArNativeStyle;
}) {
  const { t } = useTranslation();
  const root = useRef<ViroNode>(null);
  const latestPose = useRef<{ sample: PoseSample; at: number } | null>(null);
  const lastTransform = useRef<{ position: Vector3; at: number } | null>(null);
  const offset = useRef<number | null>(null);
  const [module] = useState(cameraHeadingModule);
  const { onHeading, result, cards } = content;
  const running = content.enabled && tracking && result !== null && cards.length > 0;
  const epoch = useMemo(() => running ? Symbol() : null, [running]);
  const [placedEpoch, setPlacedEpoch] = useState<symbol | null>(null);
  const committedTap = useRef<{ epoch: symbol; resultId: number } | null>(null);

  const place = useCallback((position: Vector3, headingOffset: number, now: number) => {
    root.current?.setNativeProps({ position, rotation: [0, -headingOffset, 0] });
    lastTransform.current = { position, at: now };
    setPlacedEpoch(epoch);
    onHeading('ready');
  }, [epoch, onHeading]);

  useLayoutEffect(() => {
    if (!running) return;
    const unregister = registerPose(sample => {
      if (!validPose(sample)) return;
      const now = performance.now();
      if (offset.current === null) {
        latestPose.current = { sample, at: now };
        return;
      }
      const previous = lastTransform.current;
      if (!previous) {
        place(sample.position, offset.current, now);
        return;
      }
      const [x, y, z] = sample.position;
      const [previousX, previousY, previousZ] = previous.position;
      if (now - previous.at < transformIntervalMs ||
          Math.hypot(x - previousX, y - previousY, z - previousZ) < minimumTranslationMeters) return;
      root.current?.setNativeProps({ position: sample.position });
      lastTransform.current = { position: sample.position, at: now };
    });
    return () => {
      unregister();
      latestPose.current = null;
      lastTransform.current = null;
    };
  }, [running, registerPose, place]);

  useLayoutEffect(() => {
    if (!running || !result || offset.current !== null) return;
    if (!module) { onHeading('unavailable'); return; }
    onHeading('weak');
    const nativeOwner = ++nextHeadingOwner;
    const alignment = new CameraNorthAlignment();
    let listening = true;
    let latestHeadingAt = -Infinity;
    const startupTimeout = setTimeout(() => onHeading('no-reading'), 2500);
    const subscription = module.addListener('onHeading', ({ owner, degrees, measuredAt }) => {
      if (owner !== nativeOwner || !listening) return;
      const age = Date.now() - measuredAt;
      if (!Number.isFinite(age) || age < -50 || age > headingMaxAgeMs || measuredAt <= latestHeadingAt) return;
      if (latestHeadingAt === -Infinity) {
        clearTimeout(startupTimeout);
        onHeading('weak');
      }
      latestHeadingAt = measuredAt;
      if (degrees === null) { alignment.reset(); return; }
      const now = performance.now();
      const pose = latestPose.current;
      if (!pose || now - pose.at > pairingMs) return;
      const pair = matchCameraHeading(pose.sample, degrees);
      if (pair === null) { alignment.reset(); return; }
      const aligned = alignment.observe(pair, degrees, now);
      if (aligned === null) return;

      offset.current = aligned;
      latestPose.current = null;
      stop();
      place(pose.sample.position, aligned, now);
    });
    function stop() {
      if (!listening) return;
      listening = false;
      clearTimeout(startupTimeout);
      subscription.remove();
      module?.stop(nativeOwner);
    }
    module.start(nativeOwner);
    module.setLocation(nativeOwner, result.origin.latitude, result.origin.longitude, result.receivedAt);
    return stop;
  }, [module, onHeading, place, result, running]);

  const visible = running && placedEpoch === epoch;
  const canSelect = visible && interactive;
  useLayoutEffect(() => {
    committedTap.current = canSelect && result && epoch ? { epoch, resultId: result.id } : null;
    return () => { committedTap.current = null; };
  }, [canSelect, result, epoch]);
  return <ViroNode ref={root} testID="ar-nearby-bearing-frame" position={origin} visible={visible} ignoreEventHandling={!canSelect}>
    {visible && result && <NearbyCardArrival key={result.id} animate={animateArrival}>{cards.map(card => <ViroNode key={card.place.providerId} position={card.position} rotation={card.rotation} ignoreEventHandling={!canSelect}
      onClick={canSelect ? () => {
        const current = committedTap.current;
        if (current?.epoch === epoch && current.resultId === result.id) content.onSelectPlace(result.id, card.place.providerId);
      } : undefined}>
      <HolographicFrame width={nearbyCardDefaults.width} height={nearbyCardDefaults.height} decorations={false} interactiveSurface={canSelect} />
      <ArText text={card.place.name} maxLines={2} textLineBreakMode="WordWrap" textClipMode="ClipToBounds"
        width={0.69} height={0.22} position={[0, 0.045, 0.006]} style={style.text(4.3, 'center', '600')} />
      <ArText text={t('arNearby.approximateDistance', { meters: Math.round(card.distance) })} width={0.67} height={0.08}
        position={[0, -0.1, 0.006]} style={style.text(3.2)} />
    </ViroNode>)}</NearbyCardArrival>}
  </ViroNode>;
}

function NearbyCardArrival({ animate, children }: { animate: boolean; children: ReactNode }) {
  const reduced = useReducedMotion();
  const [enabled] = useState(() => animate && !reduced);
  const [registered, setRegistered] = useState(false);
  const [settled, setSettled] = useState(false);
  const finish = useCallback(() => setSettled(true), []);
  useLayoutEffect(() => {
    if (!enabled) return;
    ViroAnimations.registerAnimations({ argalaNearbyCardsEnter: {
      duration: 240, easing: 'EaseOut', properties: { opacity: 1, positionY: 0 },
    } });
    let current = true;
    void Promise.resolve().then(() => { if (current) setRegistered(true); });
    const timer = setTimeout(finish, 440);
    return () => { current = false; clearTimeout(timer); };
  }, [enabled, finish]);
  const moving = enabled && !settled;
  return <ViroNode position={[0, moving ? -0.14 : 0, 0]} opacity={moving ? 0 : 1}
    animation={moving ? { name: 'argalaNearbyCardsEnter', run: registered, onFinish: finish } : undefined}>{children}</ViroNode>;
}
