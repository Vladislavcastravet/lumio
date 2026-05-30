import { useMemo } from 'react';

interface Star {
  id: number;
  top: string;
  left: string;
  size: number;
  delay: string;
  duration: string;
}

export const StarryBackground = () => {
  const stars = useMemo(() => {
    const starArray: Star[] = [];
    for (let i = 0; i < 60; i++) {
      const top = Math.random() * 100;
      const left = Math.random() * 100;
      // Stars will have sizes 1px, 2px, or 3px
      const size = Math.random() < 0.15 ? 3 : Math.random() < 0.4 ? 2 : 1;
      const delay = (Math.random() * 5).toFixed(1) + 's';
      const duration = (3 + Math.random() * 4).toFixed(1) + 's';
      starArray.push({
        id: i,
        top: `${top}%`,
        left: `${left}%`,
        size,
        delay,
        duration
      });
    }
    return starArray;
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden bg-midnight-blue select-none pointer-events-none -z-10">
      {/* Subtle Twilight Blue nebula glows for premium depth */}
      <div className="absolute top-[-20%] left-[-10%] w-[80%] h-[80%] rounded-full bg-twilight-blue/20 blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[70%] h-[70%] rounded-full bg-twilight-blue/15 blur-[100px]" />
      <div className="absolute top-[40%] left-[60%] w-[50%] h-[50%] rounded-full bg-twilight-blue/10 blur-[90px]" />

      {/* Starry Sky */}
      {stars.map((star) => (
        <div
          key={star.id}
          className="absolute bg-ivory/90 rounded-full animate-twinkle"
          style={{
            top: star.top,
            left: star.left,
            width: `${star.size}px`,
            height: `${star.size}px`,
            animationDelay: star.delay,
            animationDuration: star.duration,
            boxShadow: star.size > 1 ? `0 0 ${star.size * 2}px rgba(248, 244, 237, 0.8)` : 'none',
          }}
        />
      ))}
    </div>
  );
};
