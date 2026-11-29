// Motif de vibration court et rythmé (en ms) synchronisé avec la fanfare de victoire
const VICTORY_VIBRATION_PATTERN = [60, 40, 60, 40, 160];

function isTouchDevice(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia?.('(pointer: coarse)').matches ||
    (typeof navigator !== 'undefined' && navigator.maxTouchPoints > 0)
  );
}

function triggerIosSwitchHaptic(): void {
  if (typeof document === 'undefined' || !document.body) return;

  const input = document.createElement('input');
  input.type = 'checkbox';
  input.id = 'haptic-switch-trigger';
  input.setAttribute('switch', '');
  input.setAttribute('aria-hidden', 'true');
  input.tabIndex = -1;
  input.style.display = 'none';

  const label = document.createElement('label');
  label.htmlFor = input.id;
  label.setAttribute('aria-hidden', 'true');
  label.style.cssText =
    'position:fixed;top:0;left:0;width:0;height:0;opacity:0;pointer-events:none;';

  document.body.append(input, label);
  try {
    label.click();
  } finally {
    label.remove();
    input.remove();
  }
}

export function triggerCompletionVibration(): void {
  try {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate(VICTORY_VIBRATION_PATTERN);
      return;
    }

    // Repli haptique pour iOS Safari (17.4+) qui ne supporte pas navigator.vibrate
    if (isTouchDevice()) {
      triggerIosSwitchHaptic();
    }
  } catch {
    // API de vibration indisponible ou bloquée par le navigateur
  }
}
