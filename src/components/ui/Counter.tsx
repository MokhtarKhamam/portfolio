import { useEffect, useState, useRef } from "react";
import { useInView } from "framer-motion";

interface CounterProps {
  target: number;
  suffix?: string;
  duration?: number;
}

const Counter = ({ target, suffix = "+", duration = 2 }: CounterProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    let frame: number;
    let startTime: number | null = null;

    const updateCount = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 800), 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) {
        frame = requestAnimationFrame(updateCount);
      }
    };

    if (isInView) {
      frame = requestAnimationFrame(updateCount);
    }

    return () => cancelAnimationFrame(frame);
  }, [isInView, target, duration]);

  return (
    <div ref={ref} className="text-3xl font-bold text-accent">
      {count}
      {suffix}
    </div>
  );
};

export default Counter;
