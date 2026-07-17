import { useState, useEffect, useRef } from "react";

// localStorage permanent storage hook
export function useLocalStorage(key, initialValue) {
  const [data, setData] = useState(() => {
    try {
      const stored = localStorage.getItem(key);
      return stored ? JSON.parse(stored) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const save = (value) => {
    const next = typeof value === "function" ? value(data) : value;
    setData(next);
    localStorage.setItem(key, JSON.stringify(next));
  };

  return [data, save];
}

// Animated counter hook
export function useCounter(target, duration = 700) {
  const [count, setCount] = useState(target);
  const prev = useRef(target);

  useEffect(() => {
    if (prev.current === target) return;
    const start = prev.current;
    const diff = target - start;
    const steps = 30;
    const stepTime = duration / steps;
    let step = 0;
    const timer = setInterval(() => {
      step++;
      setCount(Math.round(start + (diff * step) / steps));
      if (step >= steps) {
        clearInterval(timer);
        setCount(target);
        prev.current = target;
      }
    }, stepTime);
    return () => clearInterval(timer);
  }, [target, duration]);

  return count;
}

// Stat card with counter animation
export function StatCard({ label, value, color, icon }) {
  const animated = useCounter(typeof value === "number" ? value : 0);
  return (
    <div className="card border-0 shadow-sm text-center p-3 h-100" style={{ borderRadius: 14 }}>
      <div style={{ fontSize: 26 }}>{icon}</div>
      <div className="fw-bold mt-1" style={{ color, fontSize: 28, transition: "all 0.3s" }}>
        {typeof value === "number" ? animated : value}
      </div>
      <div className="text-muted small mt-1">{label}</div>
    </div>
  );
}
