import type React from 'react';

/**
 * Returns true if the event originated inside a nested interactive element
 * (link, button, form control) so clickable table rows do not double-fire.
 */
export function isInteractiveTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  return Boolean(target.closest('a, button, input, select, textarea, label'));
}

export function handleRowClick(
  e: React.MouseEvent,
  action: () => void
): void {
  if (isInteractiveTarget(e.target)) return;
  action();
}

export function handleRowKeyDown(
  e: React.KeyboardEvent,
  action: () => void
): void {
  if (e.key !== 'Enter' && e.key !== ' ') return;
  if (isInteractiveTarget(e.target)) return;
  e.preventDefault();
  action();
}

export function openExternal(url: string): void {
  window.open(url, '_blank', 'noopener,noreferrer');
}
