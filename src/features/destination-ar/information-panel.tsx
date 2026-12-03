import { HolographicGlint } from './holographic-glint';
import { PageTransition } from './page-transition';
import { HolographicFrame } from './holographic-frame';
import { paginateEditorial, type EditorialPage } from './editorial-layout';
import { EditorialReaderPage } from './editorial-reader-page';
import { chapterPresentation } from './chapter-presentation';
import { ArText } from './ar-text';
import { useCallback, useLayoutEffect, useMemo, useRef, useState, type ComponentProps } from 'react';
import { ViroImage, ViroNode, ViroQuad } from '@reactvision/react-viro';
import { formatImageSource } from './image-source';
import { useReducedMotion } from 'react-native-reanimated';
import { useTranslation } from 'react-i18next';
import { paginate, readingMetrics, type ContentPage, type ReadingCursor } from './content-layout';
import { exhibitVisitorLocale } from '@/i18n/locales/ar-exhibit-visitor';
import { EXHIBIT_HISTORY_ID, isExhibitGuide, type ReaderBlock, type RingContent } from './ring-content';
import type { FocusSelection } from './ring-controller';
import { ringMetrics } from './scene-geometry';
import { readingSizes, type ReadingSize } from './reading-preference';
import type { ArNativeStyle } from './native-styles';
import type { useReadingSize } from './use-reading-size';
import { galleryPages, galleryCursor, cursorAtPage, type GalleryPage } from './information-gallery';
import { NativePanelAction, nativePanelActionHeight } from './information-tile';
import { readingContentWidth } from './reading-widths';
import { readerLayout } from './reader-layout';
import { usePanelTransition } from './use-panel-transition';

const { height: bodyHeight, y: bodyY } = readerLayout.body;
const legacySizeY = readerLayout.toolbar.y - nativePanelActionHeight - 0.04;
export type ReadingCommand = (delta: -1 | 1) => void;

export function InformationPanel({ selection, content, previous, reading, enabled, style, onCursor, onClose, onComplete, onPageChange, decorations = true, ordinal = 1, chapterCount = 1, openedCount = 0, externalReadingControls = false, onReadingControls, animationPrefix = 'argala', Frame = HolographicFrame, revealImages = false, pageMotion = true, focusGlint = true, canInteract }: {
  animationPrefix?: string; Frame?: typeof HolographicFrame; revealImages?: boolean;
  pageMotion?: boolean; focusGlint?: boolean;
  selection: FocusSelection; content: RingContent; previous?: ReadingCursor; reading: ReturnType<typeof useReadingSize>; enabled: boolean; style: ArNativeStyle; decorations?: boolean;
  onPageChange?(): void; onCursor(id: string, cursor: ReadingCursor): void; onClose(): void; onComplete(token: number): void;
  ordinal?: number; chapterCount?: number; openedCount?: number;
  externalReadingControls?: boolean; onReadingControls?(command: ReadingCommand | null): void;
  canInteract?(): boolean;
}) {
  const { t, i18n } = useTranslation();
  const { ref, reduced, moving, closing, animation, transform } = usePanelTransition(selection, enabled, onComplete, animationPrefix);
  const locale = i18n.resolvedLanguage ?? i18n.language;
  const visitorCopy = exhibitVisitorLocale(locale);
  const chapter = chapterPresentation(content, locale, key => t(key), key => i18n.exists(key));
  const isGuide = isExhibitGuide(content.id);
  const isSourcedHistory = content.hasHistorySources === true;
  const creditHint = isSourcedHistory && chapter.media.length ? visitorCopy.historySourcesHint : '';
  const body = creditHint ? `${chapter.body}\n\n${creditHint}` : chapter.body;
  const language = locale.startsWith('ja') ? 'ja' : locale.startsWith('ko') ? 'ko' : 'en';
  const blocks = content.readerBlocks?.[language];
  const layout = useCallback((size: ReadingSize) => {
    const titleFallback = language !== 'en' && !content.approved?.title[language];
    let pages: (ContentPage & Partial<Pick<EditorialPage, 'blocks'>>)[] | undefined;
    if (blocks?.length && !titleFallback) {
      const editorial: ReaderBlock[] = [];
      if (chapter.title !== chapter.coverTitle) editorial.push({ kind: 'heading', text: chapter.title });
      editorial.push(...blocks);
      if (creditHint) editorial.push({ kind: 'paragraph', text: creditHint });
      try { pages = paginateEditorial(editorial, size).pages; }
      catch { /* An oversized heading still has the plain reader. */ }
    }
    if (!pages?.length) {
      try { pages = paginate(body, size, chapter.title); }
      catch { pages = paginate(t('destinationRing.contentFailed'), size); }
    }
    return galleryPages(pages, chapter.media, locale, size, credit => formatImageSource(t, credit), t('destinations.englishFallback'), chapter.presentation, undefined, isSourcedHistory);
  }, [body, blocks, chapter.title, chapter.coverTitle, chapter.media, chapter.presentation, content.approved?.title, creditHint, language, locale, t, isSourcedHistory]);
  const pages = useMemo(() => layout(reading.size), [layout, reading.size]);
  const cursor = galleryCursor(pages, previous, locale, reading.size);
  const page = pages[cursor.page]; const interactive = enabled && !moving;
  function changePage(page: number) {
    if (!interactive || canInteract?.() === false) return;
    onCursor(content.id, cursorAtPage(pages, page, locale, reading.size)); onPageChange?.();
  }
  const changeSize = useCallback((delta: -1 | 1) => {
    if (!interactive || canInteract?.() === false) return;
    const next = readingSizes[Math.min(2, Math.max(0, readingSizes.indexOf(reading.size) + delta))];
    onCursor(content.id, galleryCursor(layout(next), cursor, locale, next)); reading.change(delta);
  }, [reading, onCursor, content.id, layout, cursor, locale, interactive, canInteract]);
  useLayoutEffect(() => {
    if (!interactive) { onReadingControls?.(null); return; }
    let current = true;
    onReadingControls?.(delta => { if (current) changeSize(delta); });
    return () => { current = false; onReadingControls?.(null); };
  }, [interactive, changeSize, onReadingControls]);
  const pageContent = page.kind === 'image'
    ? <BundledGalleryPage showCaption={content.id !== EXHIBIT_HISTORY_ID || selection.phase === 'focused'} animateImages={decorations} revealImages={revealImages && pageMotion} animationPrefix={animationPrefix} key={`${page.media!.id}:${page.media!.source}`} page={page} size={reading.size} style={style} enabled={interactive} />
    : page.blocks ? <EditorialReaderPage blocks={page.blocks} style={style} />
    : <ArText testID="ring-body" position={[0, bodyY, 0.006]} width={readingContentWidth} height={bodyHeight} text={(page.flowText ?? page.text) || t('destinationRing.empty')}
      textLineBreakMode="WordWrap" textClipMode="ClipToBounds" style={style.text(readingMetrics[reading.size].fontSize, 'left')} />;
  return <ViroNode ref={ref} key={selection.token} testID="ring-focused-panel" position={transform.position} rotation={transform.rotation}
    scale={[transform.scale, transform.scale, transform.scale]} opacity={enabled ? 1 : 0.35}
    animation={animation}>
    <Frame variant="reader" width={ringMetrics.panelWidth + 0.025} height={ringMetrics.panelHeight + 0.025} decorations={Frame !== HolographicFrame && decorations} />
    <ArText testID="ring-chapter-title" position={[0, closing ? 0 : page.kind === 'image' ? 0.49 : 0.44, 0.006]} width={1.12} height={!closing && page.kind === 'image' ? 0.07 : 0.14} text={chapter.coverTitle} style={style.text(!closing && page.kind === 'image' ? 4 : 6, closing ? 'center' : 'left', '600')} />
    {!closing && <>
      {decorations && focusGlint && <HolographicGlint animationPrefix={animationPrefix} id="ring-focus-glint" width={ringMetrics.panelWidth + 0.025} height={ringMetrics.panelHeight + 0.025} active={interactive} reduced={reduced} />}
      {!isGuide && <ArText testID="ring-chapter-position" position={[-0.3, 0.555, 0.006]} width={0.52} height={0.06} text={content.id === EXHIBIT_HISTORY_ID ? visitorCopy.history : t('destinationStories.chapter', { current: ordinal, total: chapterCount })} style={style.text(3, 'left')} />}
      {!isGuide && <ArText testID="ring-sample-label" position={[0.28, 0.555, 0.006]} width={0.56} height={0.06} text={content.approved ? t('destinationStories.openedCount', { count: openedCount, total: chapterCount }) : t('destinationRing.sampleLabel')} style={style.text(3)} />}
      {pageMotion ? <PageTransition animationPrefix={animationPrefix} identity={`${content.id}:${cursor.page}:${locale}:${reading.size}`} enabled={interactive} reduced={reduced}>{pageContent}</PageTransition> : pageContent}
      {selection.phase === 'focused' && <ViroNode testID="ring-reader-toolbar" position={[0, readerLayout.toolbar.y, 0.012]}>
      <Frame variant="toolbar" width={readerLayout.toolbar.width} height={readerLayout.toolbar.height} decorations={false} />
      <NativePanelAction id="previous" label={t('destinationRing.previous')} width={0.34} position={[-0.555, 0, 0.004]} enabled={interactive && cursor.page > 0} style={style}
        onPress={() => changePage(cursor.page - 1)} />
      <ArText testID="ring-page-indicator" position={[-0.25, 0, 0.004]} width={0.2} height={0.1} text={t('destinationRing.page', { current: cursor.page + 1, total: pages.length })} style={style.text(3)} />
      <NativePanelAction id="next" label={t('destinationRing.next')} width={0.34} position={[0.055, 0, 0.004]} enabled={interactive && cursor.page < pages.length - 1} style={style}
        onPress={() => changePage(cursor.page + 1)} />
      <NativePanelAction id="close" primary label={t('destinationRing.close')} width={0.46} position={[0.485, 0, 0.004]} enabled={interactive} style={style} onPress={onClose} />
      </ViroNode>}
      {!externalReadingControls && <>
        <NativePanelAction id="smaller" label={t('destinationRing.smaller')} width={0.2} position={[-0.15, legacySizeY, 0.012]} enabled={interactive && reading.size !== 'small'} style={style} onPress={() => changeSize(-1)} />
        <NativePanelAction id="larger" label={t('destinationRing.larger')} width={0.2} position={[0.15, legacySizeY, 0.012]} enabled={interactive && reading.size !== 'large'} style={style} onPress={() => changeSize(1)} />
      </>}
      {reading.error && !externalReadingControls && <ViroNode position={[0, 0, 0.025]}>
        <ViroQuad renderingOrder={4} ignoreEventHandling width={1.12} height={0.5} materials="argalaRingSurface" />
        <ArText renderingOrder={5} testID="ring-reading-error" position={[0, 0.06, 0.004]} width={1.02} height={0.23} text={t(`destinationRing.${reading.error}`)} style={style.text(4)} />
        <NativePanelAction renderingOrder={5} id="preference-retry" label={t('common.retry')} width={0.45} position={[0, -0.155, 0.006]} enabled={interactive && !reading.pending} style={style} onPress={() => void reading.retry()} />
      </ViroNode>}
    </>}
  </ViroNode>;
}



/** Keep the native image mounted through caption pages, but replace an attempt
 * on explicit Retry. A bundled source replacement starts clean under its key.
 */
export type GalleryPageLayout = { image: { y: number; height: number }; caption: { y: number; height: number } };
export function BundledGalleryPage(props: { page: GalleryPage; size: ReadingSize; style: ArNativeStyle; enabled: boolean; showCaption?: boolean; revealImages?: boolean; animateImages?: boolean; animationPrefix?: string; layout?: GalleryPageLayout }) {
  const [attempt, setAttempt] = useState(0);
  return <GalleryImageAttempt key={attempt} {...props} onRetry={() => setAttempt(previous => previous + 1)} />;
}
function GalleryImageAttempt({ page, size, style, enabled, onRetry, revealImages, animateImages, animationPrefix = 'argala', layout, showCaption = true }: { page: GalleryPage; size: ReadingSize; style: ArNativeStyle; enabled: boolean; showCaption?: boolean; onRetry(): void; revealImages?: boolean; animateImages?: boolean; animationPrefix?: string; layout?: GalleryPageLayout }) {
  const imageY = layout?.image.y ?? readerLayout.image.y; const imageHeight = layout?.image.height ?? readerLayout.image.height;
  const captionY = layout?.caption.y ?? readerLayout.caption.y; const captionHeight = layout?.caption.height ?? readerLayout.caption.height;
  const { t } = useTranslation(); const [status, setStatus] = useState<'loading' | 'ready' | 'failed'>('loading');
  const alive = useRef(false); const settled = useRef(false);
  const reduced = useReducedMotion();
  useLayoutEffect(() => { alive.current = true; return () => { alive.current = false; }; }, []);
  function finish(success: boolean) {
    if (!alive.current || settled.current) return;
    settled.current = true; setStatus(success ? 'ready' : 'failed');
  }
  function fail() { if (alive.current) { settled.current = true; setStatus('failed'); } }
  return <>
    {status === 'failed' ? <>
      <ArText testID="ring-gallery-error" position={[0, imageY + 0.095, 0.008]} width={readingContentWidth} height={0.18}
        text={t('destinationRing.imageFailed')} style={style.text(4)} />
      <NativePanelAction id="image-retry" label={t('common.retry')} position={[0, imageY - 0.11, 0.012]} width={0.46}
        enabled={enabled} style={style} onPress={onRetry} />
    </> : <>
      <PhotoReveal reveal={!!revealImages} animationPrefix={`${animationPrefix}Photo`} identity={status} enabled={!!animateImages && enabled && status === 'ready'} reduced={reduced}>
      <ViroImage testID="ring-gallery-image" source={page.media!.source} position={[0, imageY, 0.006]} width={readingContentWidth} height={imageHeight}
        renderingOrder={2} ignoreEventHandling resizeMode="ScaleToFit" imageClipMode="ClipToBounds"
        onError={fail} onLoadEnd={event => {
          // Pinned Android VRTImage emits completion only after setting the
          // bitmap, with no success field. Explicit false and onError still fail.
          finish(event.nativeEvent?.success !== false);
        }} />
      </PhotoReveal>
      {status === 'loading' && <ArText testID="ring-gallery-loading" position={[0, imageY, 0.008]} width={readingContentWidth} height={imageHeight}
        text={t('common.loading')} style={style.text(4)} />}
    </>}
    {showCaption && <ArText testID="ring-gallery-caption" position={[0, captionY, 0.006]} width={readingContentWidth} height={captionHeight} text={page.flowText ?? page.text}
      textLineBreakMode="WordWrap" textClipMode="ClipToBounds" style={style.text(readingMetrics[size].fontSize, 'left')} />}
  </>;
}
function PhotoReveal({ reveal, children, ...props }: ComponentProps<typeof PageTransition> & { reveal: boolean }) {
  return reveal ? <PageTransition {...props}>{children}</PageTransition> : children;
}
