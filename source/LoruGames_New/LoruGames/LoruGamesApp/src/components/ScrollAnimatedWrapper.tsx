import React, { useEffect, useRef, useState } from 'react';

const ScrollAnimatedWrapper = ({ children, animationComponent }) => {
  const [shouldAnimate, setShouldAnimate] = useState(false);
  const componentRef = useRef(null);

  useEffect(() => {
    const options = {
      root: null,
      rootMargin: '0px',
      threshold: 0.5, // Adjust this threshold as needed
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setShouldAnimate(true);
          observer.unobserve(entry.target);
        }
      });
    }, options);

    if (componentRef.current) {
      observer.observe(componentRef.current);
    }

    return () => {
      if (componentRef.current) {
        observer.unobserve(componentRef.current);
      }
    };
  }, []);

  return (
    <div ref={componentRef}>
      {React.Children.map(children, (child) =>
        React.cloneElement(child, { shouldAnimate })
      )}
      {animationComponent && React.cloneElement(animationComponent, { shouldAnimate })}
    </div>
  );
};

export default ScrollAnimatedWrapper;
