export default function SoundToggle({ enabled, onToggle }) {
  return (
    <button
      type="button"
      className="sound-toggle"
      onClick={onToggle}
      aria-pressed={enabled}
      aria-label={enabled ? 'Mute UI sound effects' : 'Enable UI sound effects'}
    >
      <span className="sound-toggle__dot" data-active={enabled} aria-hidden="true" />
      <span>{enabled ? 'SFX ON' : 'SFX OFF'}</span>
    </button>
  );
}
