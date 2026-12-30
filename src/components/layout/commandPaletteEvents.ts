/**
 * Event helper to open the global ⌘K Command Palette from any component.
 */
export function openCommandPalette(): void {
  window.dispatchEvent(new CustomEvent('open-command-palette'));
}
