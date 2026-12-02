import {Check, Moon, Monitor, RotateCcw, Sun, Palette} from 'lucide-react'
import type {AppearancePreferences} from './appearance'
import {ACCENT_PRESETS, isHexColor, onAccent} from './appearance'

type Props = {
  appearance: AppearancePreferences
  updateAppearance: (patch: Partial<AppearancePreferences>) => void
  resetAppearance: () => void
}

export default function AppearanceSettings({ appearance, updateAppearance, resetAppearance }: Props) {
  const modes = [
    {id:'light' as const, label:'Light', Icon:Sun, caption:'CleanOS original'},
    {id:'dark' as const, label:'Dark', Icon:Moon, caption:'Evening workspace'},
    {id:'system' as const, label:'System', Icon:Monitor, caption:'Match your device'},
  ]
  return <section className="appearance-workspace panel" aria-label="Appearance and theme">
    <div className="appearance-intro">
      <div className="appearance-header-icon"><Palette size={19}/></div>
      <div><span className="appearance-eyebrow">YOUR SPACE, YOUR STYLE</span><h2>Appearance</h2><p>Make Strategy Scale feel right for you. Changes apply instantly and stay saved in this browser.</p></div>
    </div>
    <div className="appearance-layout">
      <div className="appearance-controls">
        <div className="appearance-field-heading"><strong>Color mode</strong><span>Choose your workspace atmosphere</span></div>
        <div className="appearance-modes" role="group" aria-label="Choose color mode">
          {modes.map(({id,label,Icon,caption}) => <button key={id} type="button" className={`appearance-mode ${appearance.mode===id?'is-selected':''}`} aria-pressed={appearance.mode===id} onClick={()=>updateAppearance({mode:id})}>
            <Icon size={17}/><strong>{label}</strong><small>{caption}</small>{appearance.mode===id&&<Check className="appearance-check" size={14}/>}</button>)}
        </div>
        <div className="appearance-field-heading appearance-color-heading"><strong>Accent color</strong><span>The color for primary actions and selected elements</span></div>
        <div className="appearance-presets" role="group" aria-label="Accent color presets">
          {ACCENT_PRESETS.map(preset => <button key={preset.name} type="button" className={`appearance-preset ${appearance.accent===preset.value?'is-selected':''}`} aria-label={`${preset.name} accent`} title={preset.name} aria-pressed={appearance.accent===preset.value} onClick={()=>updateAppearance({accent:preset.value})}>
            <span className="appearance-preset-color" style={{background:preset.value,color:onAccent(preset.value)}}>{appearance.accent===preset.value&&<Check size={17} strokeWidth={2.5}/>}</span><span>{preset.name}</span>
          </button>)}
        </div>
        <div className="appearance-custom-row">
          <label htmlFor="appearance-custom-color"><span>Custom color</span><small>Pick any color you like</small></label>
          <div className="appearance-custom-input"><input id="appearance-custom-color" type="color" aria-label="Pick a custom accent color" value={isHexColor(appearance.accent)?appearance.accent:'#262626'} onChange={e=>updateAppearance({accent:e.target.value})}/><code>{appearance.accent.toUpperCase()}</code></div>
        </div>
        <button type="button" className="btn btn-subtle appearance-reset" onClick={resetAppearance}><RotateCcw size={14}/>Reset appearance</button>
      </div>
      <div className="appearance-preview-wrap">
        <span className="appearance-preview-label">LIVE PREVIEW</span>
        <div className="appearance-preview" role="img" aria-label="Preview of cards, navigation, and buttons with the selected accent">
          <div className="appearance-preview-bar"><span className="preview-dot"/><span className="preview-dot"/><span className="preview-dot"/><span className="preview-window-title">Strategy Scale</span></div>
          <div className="appearance-preview-body"><div className="appearance-preview-nav"><div className="preview-brand-mini">S</div><div className="preview-nav-line selected"/><div className="preview-nav-line"/><div className="preview-nav-line short"/></div>
            <div className="appearance-preview-content"><span className="preview-overline">YOUR WORKSPACE</span><strong>Good morning.</strong><span className="preview-description">Everything you need, nothing you don’t.</span><div className="preview-cards"><div/><div/></div><div className="preview-actions"><span>View projects</span><span>Learn more</span></div></div>
          </div>
        </div>
        <small>Visual preferences are saved on this device. Your clients, projects, and Supabase settings aren't affected.</small>
      </div>
    </div>
  </section>
}
