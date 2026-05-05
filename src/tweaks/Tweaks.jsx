import { useEffect } from 'react';
import { TweaksPanel, TweakSection, TweakRadio, useTweaks } from './TweaksPanel.jsx';

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "mood": "glwerse",
  "motion": "reactive",
  "album": "polaroid"
}/*EDITMODE-END*/;

export default function Tweaks() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  useEffect(() => {
    document.body.dataset.mood = t.mood;
    document.body.dataset.motion = t.motion;
    document.body.dataset.album = t.album;
  }, [t.mood, t.motion, t.album]);

  return (
    <TweaksPanel title="Tweaks · gl.werse">
      <TweakSection label="Mood" />
      <TweakRadio
        label="Accent palette"
        value={t.mood}
        options={[
          { value: 'glwerse', label: 'glwerse' },
          { value: 'neon',    label: 'neon' },
          { value: 'muted',   label: 'muted' },
        ]}
        onChange={(v) => setTweak('mood', v)}
      />

      <TweakSection label="Motion temperament" />
      <TweakRadio
        label="Pace"
        value={t.motion}
        options={[
          { value: 'reactive',  label: 'reactive' },
          { value: 'cinematic', label: 'cinematic' },
          { value: 'static',    label: 'static' },
        ]}
        onChange={(v) => setTweak('motion', v)}
      />

      <TweakSection label="Origin section" />
      <TweakRadio
        label="Album style"
        value={t.album}
        options={[
          { value: 'polaroid',  label: 'polaroid' },
          { value: 'detective', label: 'detective' },
          { value: 'film',      label: 'film' },
        ]}
        onChange={(v) => setTweak('album', v)}
      />
    </TweaksPanel>
  );
}
