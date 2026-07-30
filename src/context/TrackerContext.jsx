import React, { createContext, useContext, useEffect, useReducer, useRef, useState } from 'react';
import { ACTIVITIES } from '../lib/activities.js';
import { loadState, saveState, loadSound, saveSound } from '../lib/storage.js';
import { beep, notify, requestNotificationPermission } from '../lib/alerts.js';
import { nextDailyResetUTC } from '../lib/time.js';

const TrackerContext = createContext(null);

function emptyEntry() {
  return { readyAt: null };
}
function emptyDealerEntry() {
  return { dealers: [false, false, false], lockedUntil: null };
}

function reducer(state, action) {
  switch (action.type) {
    case 'LOAD':
      return action.payload;

    case 'START': {
      const { id, mins } = action;
      const prev = state[id] || emptyEntry();
      return { ...state, [id]: { ...prev, readyAt: Date.now() + mins * 60 * 1000 } };
    }

    case 'SNOOZE': {
      const { id, minutes } = action;
      const prev = state[id] || emptyEntry();
      return { ...state, [id]: { ...prev, readyAt: Date.now() + minutes * 60 * 1000 } };
    }

    case 'RESET_TIMER': {
      const { id } = action;
      const prev = state[id] || emptyEntry();
      return { ...state, [id]: { ...prev, readyAt: null } };
    }

    case 'TOGGLE_BOOST': {
      const { id } = action;
      const prev = state[id] || emptyEntry();
      return { ...state, [id]: { ...prev, boost: !prev.boost } };
    }

    case 'SET_READY_AT': {
      // internal: used when boost toggling needs to rescale remaining time
      const { id, readyAt } = action;
      const prev = state[id] || emptyEntry();
      return { ...state, [id]: { ...prev, readyAt } };
    }

    case 'TOGGLE_DEALER': {
      const { id, index, checked } = action;
      const prev = state[id] || emptyDealerEntry();
      const dealers = [...(prev.dealers || [false, false, false])];
      dealers[index] = checked;
      const allChecked = dealers.every(Boolean);
      const lockedUntil = allChecked && !prev.lockedUntil ? nextDailyResetUTC() : prev.lockedUntil || null;
      return { ...state, [id]: { ...prev, dealers, lockedUntil } };
    }

    case 'AUTO_RESET_DEALER': {
      const { id } = action;
      const prev = state[id] || emptyDealerEntry();
      if (!prev.lockedUntil || Date.now() < prev.lockedUntil) return state;
      return { ...state, [id]: { ...prev, dealers: [false, false, false], lockedUntil: null } };
    }

    default:
      return state;
  }
}

export function TrackerProvider({ children }) {
  const [entries, dispatch] = useReducer(reducer, {});
  const [soundOn, setSoundOn] = useState(false);
  const [now, setNow] = useState(Date.now());
  const lastReadyIds = useRef(new Set());
  const loadedRef = useRef(false);

  // initial load
  useEffect(() => {
    dispatch({ type: 'LOAD', payload: loadState() });
    setSoundOn(loadSound());
    loadedRef.current = true;
  }, []);

  // persist on every change (after initial load)
  useEffect(() => {
    if (loadedRef.current) saveState(entries);
  }, [entries]);

  useEffect(() => {
    saveSound(soundOn);
  }, [soundOn]);

  // 1s tick — drives countdown re-renders, alert firing, and daily auto-reset
  useEffect(() => {
    const id = setInterval(() => {
      const t = Date.now();
      setNow(t);

      ACTIVITIES.forEach((a) => {
        if (a.disabled) return;

        if (a.checklist) {
          const e = entries[a.id];
          if (e && e.lockedUntil && t >= e.lockedUntil) {
            dispatch({ type: 'AUTO_RESET_DEALER', id: a.id });
          }
          return;
        }

        const e = entries[a.id];
        if (e && e.readyAt !== null && e.readyAt - t <= 0) {
          if (!lastReadyIds.current.has(a.id)) {
            lastReadyIds.current.add(a.id);
            beep(soundOn);
            notify(soundOn, a.name, a.payout);
          }
        } else if (e && e.readyAt === null) {
          lastReadyIds.current.delete(a.id);
        }
      });
    }, 1000);
    return () => clearInterval(id);
  }, [entries, soundOn]);

  function effectiveMins(a) {
    const e = entries[a.id];
    if (a.boostable && e && e.boost) return a.boostMins;
    return a.mins;
  }

  function startTimer(a) {
    dispatch({ type: 'START', id: a.id, mins: effectiveMins(a) });
  }
  function snoozeTimer(a, minutes) {
    lastReadyIds.current.delete(a.id);
    dispatch({ type: 'SNOOZE', id: a.id, minutes });
  }
  function resetTimer(a) {
    lastReadyIds.current.delete(a.id);
    dispatch({ type: 'RESET_TIMER', id: a.id });
  }
  function toggleBoost(a) {
    const e = entries[a.id] || emptyEntry();
    const oldMins = effectiveMins(a);
    const newMins = e.boost ? a.mins : a.boostMins;
    dispatch({ type: 'TOGGLE_BOOST', id: a.id });
    if (e.readyAt !== null && e.readyAt !== undefined) {
      const remaining = e.readyAt - Date.now();
      if (remaining > 0) {
        const scaled = remaining * (newMins / oldMins);
        dispatch({ type: 'SET_READY_AT', id: a.id, readyAt: Date.now() + scaled });
      }
    }
  }
  function toggleDealer(a, index, checked) {
    dispatch({ type: 'TOGGLE_DEALER', id: a.id, index, checked });
  }
  async function toggleSound() {
    const next = !soundOn;
    setSoundOn(next);
    if (next) {
      await requestNotificationPermission();
      beep(true);
    }
  }

  const value = {
    entries,
    now,
    soundOn,
    effectiveMins,
    startTimer,
    snoozeTimer,
    resetTimer,
    toggleBoost,
    toggleDealer,
    toggleSound,
  };

  return <TrackerContext.Provider value={value}>{children}</TrackerContext.Provider>;
}

export function useTracker() {
  const ctx = useContext(TrackerContext);
  if (!ctx) throw new Error('useTracker must be used within a TrackerProvider');
  return ctx;
}
