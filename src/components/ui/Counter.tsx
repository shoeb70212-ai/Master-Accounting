import { useEffect, useRef, useState } from 'react';
import { animate, useInView } from 'motion/react';

export function Counter({ from = 0, to, duration = 2 }: { from?: number, to: number, duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [count, setCount] = useState(from);

  useEffect(() => {
    if (inView) {
      const controls = animate(from, to, {
        duration,
        ease: "easeOut",
        onUpdate(value) {
          setCount(Math.round(value));
        }
      });
      return controls.stop;
    }
  }, [inView, from, to, duration]);

  return <span ref={ref}>{count}</span>;
}
