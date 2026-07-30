import { ACTIVITIES, GROUPS } from './lib/activities.js';
import { TooltipProvider } from './components/ui/Tooltip.jsx';
import { Header } from './components/Header.jsx';
import { HeroBanner } from './components/HeroBanner.jsx';
import { Section } from './components/Section.jsx';

export default function App() {
  return (
    <TooltipProvider>
      <Header />
      <HeroBanner />
      {GROUPS.map((group) => (
        <Section key={group} title={group} activities={ACTIVITIES.filter((a) => a.group === group)} />
      ))}
      <footer className="px-4 pb-2.5 pt-[26px] text-center text-[11px] text-muted">
        Timers are stored in this browser only. Start a timer the moment you launch/finish an activity.
      </footer>
    </TooltipProvider>
  );
}
