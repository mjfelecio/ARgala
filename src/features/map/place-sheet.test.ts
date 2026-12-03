import { nativeUi, withHeroUI } from '@/test/native-ui';
import * as React from 'react';
import { act, create, type ReactTestRenderer } from 'react-test-renderer';
import { createInstance, type i18n } from 'i18next';
import { I18nextProvider, initReactI18next } from 'react-i18next';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { localizationOptions } from '@/i18n/options';
import { HomePlaceSheet, type HomePlaceSheetProps } from './place-sheet';
Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true, __DEV__: false });
let tree: ReactTestRenderer; let translations: i18n;
const place = { id: 'google:one', provider: 'google' as const, providerId: 'one', name: 'A very long returned destination name 日本語 한국어 '.repeat(4), coordinates: { latitude: 10, longitude: 20 }, attributions: [] };
let props: HomePlaceSheetProps;
beforeEach(async () => {
 translations = createInstance(); await translations.use(initReactI18next).init({ ...localizationOptions, lng: 'en', react: { useSuspense: false } });
 props = { state: 'unsearched', selectedPlace: null, hasSelection: false, canRequest: true, resultCount: 0, attributions: null, onRetrySearch: vi.fn(), onClosePlace: vi.fn(), onDetails: vi.fn(), onDirections: vi.fn(), onMeasuredHeight: vi.fn() };
});
afterEach(async () => { await act(async () => tree?.unmount()); nativeUi.fontScale=1; nativeUi.sheetReady=true; });
async function render() { await act(async () => { tree = create(React.createElement(I18nextProvider, { i18n: translations }, withHeroUI(React.createElement(HomePlaceSheet, props)))); }); }
function content() { return JSON.stringify(tree.toJSON()); }
it('opens an empty sheet after late native layout without a location message or geometry change', async () => {
 props.containerHeight=720; props.maxHeight=540; props.state='empty'; nativeUi.sheetReady=false;
 await render();
 const sheet=tree.root.findByType('dialog');
 expect(sheet.findAllByType('header')).toHaveLength(0);
 nativeUi.sheetReady=true;
 await act(async()=>tree.update(React.createElement(I18nextProvider,{i18n:translations},withHeroUI(React.createElement(HomePlaceSheet,props)))));
 expect(tree.root.findByType('dialog')).toBe(sheet);
 expect(sheet.findAllByType('header')).toHaveLength(1);
 expect(sheet.findAllByType('text').some(node=>node.props.children===translations.t('map.title'))).toBe(true);
 expect(content()).toContain(translations.t('map.empty'));
 expect(vi.mocked(props.onMeasuredHeight).mock.calls.every(([height])=>Number.isFinite(height))).toBe(true);
 expect(props.onRetrySearch).not.toHaveBeenCalled();
});
async function press(key: string) { const button=tree.root.findAllByType('button').find(b=>b.props.accessibilityLabel===translations.t(key)); expect(button).toBeDefined(); await act(async()=>button!.props.onPress()); }
it('satisfies the installed bottom-sheet prop contract and updates layout without losing native offsets', async () => {
 props.containerHeight=720; await render();
 const nativeSheet=tree.root.findByType('dialog');
 expect(nativeSheet.props.containerHeight).toBeUndefined();
 expect(nativeSheet.props.containerOffset).toBeUndefined();
 const layout=nativeSheet.props.containerLayoutState;
 expect(layout.get().height).toBe(720);
 // Native measurement supplies offsets; changing height must preserve them.
 await act(async()=>layout.set({height:720,offset:{top:32,bottom:16,left:0,right:0}}));
 props.containerHeight=480;
 await act(async()=>tree.update(React.createElement(I18nextProvider,{i18n:translations},withHeroUI(React.createElement(HomePlaceSheet,props)))));
 expect(tree.root.findByType('dialog').props.containerLayoutState).toBe(layout);
 expect(layout.get()).toEqual({height:480,offset:{top:32,bottom:16,left:0,right:0}});
});
it.each(['unsearched','loading','empty','results'] as const)('renders truthful %s state', async (state) => {
 props.state=state; props.resultCount=2; await render();
 const keys={unsearched:'map.start',loading:'map.searching',empty:'map.empty',results:'map.results'};
 expect(content()).toContain(translations.t(keys[state], {count:2}));
});
it.each([
 ['en', 'Search for a place above, or tap the search icon to explore nearby.'],
 ['ja', '上の検索欄で場所を検索するか、検索アイコンをタップして周辺の場所を探しましょう。'],
 ['ko', '위 검색창에서 장소를 검색하거나 검색 아이콘을 눌러 주변 장소를 둘러보세요.'],
])('updates unsearched guidance to the compact search field/icon in %s', async (language, guidance) => {
 await render();
 await act(async () => { await translations.changeLanguage(language); });
 expect(tree.root.findAllByType('text').some(node => node.props.children === guidance)).toBe(true);
 expect(props.onRetrySearch).not.toHaveBeenCalled();
});
it('preserves long names, hides absent fields and expands only by an actual action', async () => {
 props.state='selected'; props.selectedPlace=place; props.hasSelection=true; await render();
 expect(content()).toContain(place.name); expect(content()).not.toContain('4.8');
 expect(tree.root.findAllByType('text').find(n=>n.props.children===place.name)!.props.numberOfLines).toBeUndefined();
 await press('map.expand'); expect(content()).toContain(translations.t('map.collapse'));
 await press('placeDetails.directions'); expect(props.onDirections).toHaveBeenCalledOnce();
 await press('map.closePlace'); expect(props.onClosePlace).toHaveBeenCalledOnce();
 expect(props.onDetails).not.toHaveBeenCalled();
});
it.each(['en', 'ja', 'ko'])('includes the address in the measured compact header in %s', async language => {
 await translations.changeLanguage(language);
 nativeUi.fontScale = 1.5;
 const address = 'A long address 日本語 한국어 '.repeat(5);
 props.state = 'selected'; props.hasSelection = true; props.selectedPlace = { ...place, address };
 props.onCompactHeight = vi.fn();
 await render();
 const header = tree.root.findByProps({ testID: 'home-place-header' });
 expect(header.findAllByType('text').find(node => node.props.children === address)?.props.numberOfLines).toBeUndefined();
 expect(header.findAllByType('text').filter(node => node.props.children === address)).toHaveLength(1);
 await act(async () => { header.props.onLayout({ nativeEvent: { layout: { height: 140 } } });
   tree.root.findByProps({ testID: 'home-place-actions' }).props.onLayout({ nativeEvent: { layout: { height: 120 } } }); });
 expect(props.onCompactHeight).toHaveBeenLastCalledWith(320);
 await press('map.expand');
 expect(tree.root.findAllByType('text').filter(node => node.props.children === address)).toHaveLength(1);
 expect(props.onDetails).not.toHaveBeenCalled();
});
it.each(['en', 'ja', 'ko'])('keeps Guest directions concise and stacks the actions at larger text sizes in %s', async language => {
 await translations.changeLanguage(language);
 props.state = 'selected'; props.hasSelection = true; props.selectedPlace = place;
 props.onSignIn = vi.fn();
 props.saveAction = React.createElement('text', null, 'Save');
 await render();
 const actions = () => tree.root.findByProps({ testID: 'home-place-secondary-actions' });
 expect(actions().props.className).toContain('flex-row');
 const directions = actions().findAllByType('button').find(node => node.props.accessibilityLabel === translations.t('service.signInDirections'))!;
 expect(directions.findAllByType('text').some(node => node.props.children === translations.t('auth.signIn'))).toBe(true);
 nativeUi.fontScale = 1.5;
 await act(async () => tree.update(React.createElement(I18nextProvider, { i18n: translations }, withHeroUI(React.createElement(HomePlaceSheet, props)))));
 expect(actions().props.className).not.toContain('flex-row');
 await press('service.signInDirections');
 expect(props.onSignIn).toHaveBeenCalledOnce();
 expect(props.onDirections).not.toHaveBeenCalled();
});
it('translates an error key at render time, supports retry and reports measured height', async () => {
 props.state='failed'; props.errorKey='service.rateLimited'; await render();
 expect(content()).toContain(translations.t('service.rateLimited'));
 await act(async()=>{ await translations.changeLanguage('ko'); }); expect(content()).toContain(translations.t('service.rateLimited'));
 await press('common.retry'); expect(props.onRetrySearch).toHaveBeenCalledOnce();
 const measured=tree.root.findByType('dialog');
 await act(async()=>measured.props.onChange(0, measured.props.containerLayoutState.get().height - 234));
 expect(props.onMeasuredHeight).toHaveBeenCalledWith(234);
});
it('shows expired selection without inventing data', async () => {
 props.state='selected'; props.hasSelection=true; props.errorKey='service.routeUnavailable'; await render();
 expect(content()).toContain(translations.t('service.routeUnavailable'));
 expect(content()).toContain(translations.t('exploreCleanup.selectedPlace'));
 expect(content()).not.toContain(translations.t('map.selectionUnavailable'));
 expect(tree.root.findAllByType('button').some(button=>button.props.accessibilityLabel===translations.t('exploreCleanup.loadDetails'))).toBe(true);
 await press('exploreCleanup.loadDetails'); expect(props.onDetails).toHaveBeenCalledOnce();
 expect(content()).not.toContain(translations.t('map.routeSummary',{meters:250,minutes:3}));
});
it('keeps the heading and expansion action scrollable when a short viewport caps the panel at 104 units', async () => {
 props.maxHeight=104; props.hasSelection=true; props.selectedPlace=place; props.state='selected'; await render();
 const scroll=tree.root.findByType('section');
 expect(scroll.findAllByType('button').some(b=>b.props.accessibilityLabel===translations.t('map.expand'))).toBe(true);
 expect(tree.root.findByType('dialog').props.snapPoints).toEqual([104]);
 expect(scroll.findAllByType('text').some(n=>n.props.children===place.name)).toBe(true);
});
it.each(['ko','ja'])('keeps the native drag handle out of TalkBack and exposes localized expansion in %s', async language=>{
 await translations.changeLanguage(language); await render();
 expect(tree.root.findByType('header').props.accessible).toBe(false);
 const expand=tree.root.findAllByType('button').find(b=>b.props.accessibilityLabel===translations.t('map.expand'));
 expect(expand).toBeDefined();
 await press('map.expand');
 expect(tree.root.findAllByType('button').find(b=>b.props.accessibilityLabel===translations.t('map.collapse'))!.props.accessibilityState.expanded).toBe(true);
});

it('starts with a shallow nearby peek and keeps request limits behind explicit expansion', async () => {
 props.containerHeight=720; props.maxHeight=540; await render();
 const sheet=tree.root.findByType('dialog');
 expect(sheet.props.snapPoints[0]).toBeLessThanOrEqual(176);
 expect(content()).toContain(translations.t('map.start'));
 expect(content()).not.toContain(translations.t('map.limit',{count:20,meters:1000}));
 await press('map.expand');
 expect(content()).toContain(translations.t('map.limit',{count:20,meters:1000}));
 expect(props.onRetrySearch).not.toHaveBeenCalled();
});

it('scales the compact peek for large text and caps it to a short viewport', async () => {
 nativeUi.fontScale=2; props.containerHeight=720; props.maxHeight=540; await render();
 expect(tree.root.findByType('dialog').props.snapPoints[0]).toBe(312);
 props.maxHeight=120;
 await act(async()=>tree.update(React.createElement(I18nextProvider,{i18n:translations},withHeroUI(React.createElement(HomePlaceSheet,props)))));
 expect(tree.root.findByType('dialog').props.snapPoints).toEqual([120]);
 expect(tree.root.findAllByType('button').some(b=>b.props.accessibilityLabel===translations.t('map.expand'))).toBe(true);
});

it('offers a credits-only disclosure when no additional place information is available', async () => {
 props.attributions = React.createElement('aside', {}, 'Provider credit');
 await render();
 expect(content()).not.toContain('Provider credit');
 await press('map.showCredits');
 expect(content()).toContain('Provider credit');
 await press('map.hideCredits');
 expect(content()).not.toContain('Provider credit');
});
