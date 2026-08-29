import { useEffect, useState } from "react";

const buildStars = () => {
  const width = window.innerWidth;
  const height = window.innerHeight;
  const numberOfStars = Math.floor((width * height) / 10000);

  return Array.from({ length: numberOfStars }, (_, id) => ({
    id,
    top: Math.random() * 100,
    left: Math.random() * 100,
    size: Math.random() * 3 + 1,
    opacity: Math.random() * 0.5 + 0.5,
    animationDuration: Math.random() * 4 + 2,
  }));
};

const buildMeteors = () =>
  Array.from({ length: 6 }, (_, id) => ({
    id,
    top: Math.random() * 20,
    left: Math.random() * 100,
    size: Math.random() * 2 + 1,
    delay: Math.random() * 15,
    animationDuration: Math.random() * 3 + 3,
  }));

export const StarBackground = () => {
  const [stars, setStars] = useState([]);
  const [meteors, setMeteors] = useState([]);

  useEffect(() => {
    const updateBackground = () => {
      setStars(buildStars());
      setMeteors(buildMeteors());
    };

    updateBackground();
    window.addEventListener("resize", updateBackground);

    return () => window.removeEventListener("resize", updateBackground);
  }, []);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      {stars.map((star) => (
        <div
          key={star.id}
          className="star animate-pulse-subtle"
          style={{
            top: `${star.top}%`,
            left: `${star.left}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            opacity: star.opacity,
            animationDuration: `${star.animationDuration}s`,
          }}
        />
      ))}

      {meteors.map((meteor) => (
        <div
          key={meteor.id}
          className="meteor animate-meteor"
          style={{
            top: `${meteor.top}%`,
            left: `${meteor.left * 4}%`,
            width: `${meteor.size * 50}px`,
            height: `${meteor.size * 2}px`,
            animationDelay: `${meteor.delay}s`,
            animationDuration: `${meteor.animationDuration}s`,
          }}
        />
      ))}
    </div>
  );
};
