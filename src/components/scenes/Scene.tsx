import { ContactScene } from './ContactScene'
import { ExportedScene, type ExportedSceneName } from './ExportedScene'
import './scene.css'

export type SceneName = ExportedSceneName | 'contact'

export function Scene({ name, active }: { name: SceneName; active: boolean }) {
  return name === 'contact'
    ? <ContactScene active={active} />
    : <ExportedScene name={name} active={active} />
}
