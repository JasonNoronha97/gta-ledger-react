import { Switch } from './ui/Switch.jsx';
import { useTracker } from '../context/TrackerContext.jsx';

export function BoostToggle({ activity }) {
  const { entries, toggleBoost } = useTracker();
  const on = !!entries[activity.id]?.boost;
  return (
    <Switch
      checked={on}
      onCheckedChange={() => toggleBoost(activity)}
      label={on ? '⚡ Boost: On' : 'Boost: Off'}
    />
  );
}
