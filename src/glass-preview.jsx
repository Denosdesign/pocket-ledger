import React, { useLayoutEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { GlassLayer } from './components/liquid-glass/glass-layer';
import { GlassButton } from './components/liquid-glass/glass-button';
import './glass.css';

// Progressive enhancement only. The existing DOM owns all actions and ledger state.
// Do not replace the bottom navigation or the add button: its gesture listeners are direct.
const selector = [
  'a.utility-settings',
  'button.metric-toggle',
  'button.forecast-info-trigger',
  '#sheet-root button.btn[data-sact="save"]',
  '#sheet-root button.btn[data-sact="smart-save"]',
  '#sheet-root button.btn[data-sact="receipt-read"]',
  '#sheet-root button.btn[data-sact="smart-parse"]'
].join(',');
const mounts = new Map();
let navigation = null;
const transparency = matchMedia('(prefers-reduced-transparency: reduce)');
function syncNavigation() {
  const tabs = document.querySelector('.tabs');
  if (!tabs || transparency.matches) {
    if (navigation) { navigation.root.unmount(); navigation.host.remove(); navigation = null; }
    return;
  }
  if (navigation?.host.isConnected) return;
  if (navigation) navigation.root.unmount();
  const host = document.createElement('div');
  host.className = 'ledger-glass-dock';
  host.setAttribute('data-glass-host','');
  host.setAttribute('aria-hidden','true');
  tabs.prepend(host);
  const root = createRoot(host, {onUncaughtError(error) {
    console.warn('Liquid Glass dock fallback', error);
    host.dataset.glassError = 'true';
    host.removeAttribute('data-glass-ready');
  }});
  navigation = {host, root};
  root.render(<GlassLayer material="clear" tint={0.35} blur={1.5} swell={false} pull={false} except=".tabs" />);
}
function reportGlassStatus() {
  const status = document.getElementById('glass-render-status');
  if (!status) return;
  const text = transparency.matches ? 'Reduced transparency · system fallback' : navigation?.host.hasAttribute('data-glass-ready') ? 'WebGL glass active' : navigation?.host.hasAttribute('data-glass-error') ? 'Glass renderer error · standard appearance' : 'Standard appearance · glass not active';
  if (status.textContent !== text) status.textContent = text;
}
const failed = new WeakSet();

function modeFor(native) {
  return native.matches('.forecast-info-trigger') ? 'forecast' :
    native.matches('.btn') ? 'primary' : 'icon';
}
function attributeProps(native) {
  const props = {};
  for (const attr of native.attributes) {
    if (attr.name.startsWith('aria-') || attr.name === 'title' ||
        attr.name === 'href' || attr.name === 'data-act' || attr.name === 'data-sact') {
      props[attr.name] = attr.value;
    }
  }
  if (native.tagName === 'BUTTON') {
    props.type = 'button';
    props.disabled = native.disabled;
  }
  return props;
}
// Only selected, app-authored controls are converted; no transaction HTML is read or injected.
function ButtonIsland({native, slot, mode}) {
  const props = attributeProps(native);
  const label = native.textContent.trim();
  const svg = mode !== 'primary' ? native.querySelector('svg') : null;
  const id = native.id;
  useLayoutEffect(() => {
    if (!native.isConnected || !slot.isConnected) return;
    const enhanced = slot.querySelector('button, a');
    if (!enhanced) return;
    const focused = document.activeElement === native;
    if (id) { native.removeAttribute('id'); enhanced.id = id; }
    native.hidden = true;
    slot.hidden = false;
    if (focused) enhanced.focus({preventScroll:true});
    return () => {
      if (native.isConnected) {
        if (id) native.id = id;
        native.hidden = false;
      }
    };
  }, [native, slot, id]);
  const body = svg
    ? <span aria-hidden="true" className="inline-flex" dangerouslySetInnerHTML={{__html:svg.outerHTML}} />
    : label;
  const Tag = native.tagName === 'A' ? 'a' : 'button';
  return <GlassButton asChild size={mode === 'primary' ? 'lg' : 'md'}
    material={mode === 'primary' ? 'tinted' : 'clear'} tint={0.45} pull={false}
    className={mode === 'primary' ? 'ledger-glass-primary' : 'ledger-glass-icon w-10 !px-0'}>
    <Tag {...props}>{body}</Tag>
  </GlassButton>;
}
function enhance(native) {
  if (mounts.has(native) || failed.has(native) || native.hidden || native.closest('.ledger-glass-slot')) return;
  const mode = modeFor(native);
  const slot = document.createElement('span');
  slot.className = 'ledger-glass-slot ledger-glass-slot--' + mode;
  slot.hidden = true;
  native.dataset.ledgerGlassFallback = '';
  native.after(slot);
  const root = createRoot(slot, {onUncaughtError(error) {
    console.warn('Liquid Glass preview fell back to the native control', error);
    failed.add(native);
    native.hidden = false;
    slot.hidden = true;
    queueMicrotask(() => {
      if (mounts.get(native)?.root === root) { mounts.delete(native); root.unmount(); slot.remove(); }
    });
  }});
  mounts.set(native,{root,slot});
  root.render(<ButtonIsland native={native} slot={slot} mode={mode}/>);
}
function syncTheme() {
  const mode = document.documentElement.dataset.mode;
  document.documentElement.dataset.glassTheme = mode === 'dark' ||
    (mode === 'system' && matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
}
function reconcile() {
  for (const [native,{root,slot}] of mounts) {
    if (!native.isConnected || !slot.isConnected || matchMedia('(prefers-reduced-transparency: reduce)').matches) { mounts.delete(native); root.unmount(); slot.remove(); }
  }
  syncTheme();
  syncNavigation();
  reportGlassStatus();
  if (matchMedia('(prefers-reduced-transparency: reduce)').matches) return;
  document.querySelectorAll(selector).forEach(enhance);
}
let scheduled = false;
function schedule() {
  if (scheduled) return;
  scheduled = true;
  queueMicrotask(() => { scheduled = false; reconcile(); });
}
const observer = new MutationObserver(records => {
  if (records.some(record => record.type === 'attributes' || !record.target.closest?.('.ledger-glass-slot'))) schedule();
});
observer.observe(document.body, {childList:true, subtree:true, attributes:true, attributeFilter:['data-glass-ready','data-glass-error']});
observer.observe(document.documentElement, {attributes:true,attributeFilter:['data-mode']});
matchMedia('(prefers-color-scheme: dark)').addEventListener('change',syncTheme);
matchMedia('(prefers-reduced-transparency: reduce)').addEventListener('change',schedule);
reconcile();
