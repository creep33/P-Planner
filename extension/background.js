// Keeps the toolbar badge in sync with how many timers are running (on any device).
import { cleanupOrphans, loadAll, onChange } from './store.js';

async function updateBadge() {
  const running = (await loadAll()).projects.filter((p) => p.runningSince);
  await chrome.action.setBadgeBackgroundColor({ color: '#16a34a' });
  if (chrome.action.setBadgeTextColor) await chrome.action.setBadgeTextColor({ color: '#ffffff' });
  await chrome.action.setBadgeText({ text: running.length ? String(running.length) : '' });
  await chrome.action.setTitle({
    title: running.length ? `P-Planner · running: ${running.map((p) => p.name).join(', ')}` : 'P-Planner',
  });
}

// Runs once per browser start (and on install/update), never on every change.
function onBoot() {
  updateBadge();
  cleanupOrphans().catch((err) => console.warn('Orphan cleanup failed', err));
}

chrome.runtime.onInstalled.addListener(onBoot);
chrome.runtime.onStartup.addListener(onBoot);
onChange(updateBadge);
