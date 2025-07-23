import { useEffect, useRef } from 'react';

const SpaceBackground = () => {
  const canvasRef = useRef(null);
  const warpRef = useRef(0);
  const animationRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const c = canvas.getContext('2d');
    let numStars = 1900;
    let radius = '0.' + Math.floor(Math.random() * 9) + 1;
    let focalLength = canvas.width * 2;
    let centerX, centerY;
    let stars = [];

    const initializeStars = () => {
      centerX = canvas.width / 2;
      centerY = canvas.height / 2;
      
      stars = [];
      for(let i = 0; i < numStars; i++){
        stars.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          z: Math.random() * canvas.width,
          o: '0.'+Math.floor(Math.random() * 99) + 1
        });
      }
    };

    const moveStars = () => {
      for(let i = 0; i < numStars; i++){
        stars[i].z--;
        if(stars[i].z <= 0){
          stars[i].z = canvas.width;
        }
      }
    };

    const drawStars = () => {
      if(canvas.width !== window.innerWidth || canvas.height !== window.innerHeight){
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        initializeStars();
      }
      
      if(warpRef.current === 0) {
        c.fillStyle = "rgba(0,10,20,1)";
        c.fillRect(0,0, canvas.width, canvas.height);
      }
      
      c.fillStyle = "rgba(209, 255, 255, "+radius+")";
      for(let i = 0; i < numStars; i++){
        const star = stars[i];
        const pixelX = (star.x - centerX) * (focalLength / star.z) + centerX;
        const pixelY = (star.y - centerY) * (focalLength / star.z) + centerY;
        const pixelRadius = 1 * (focalLength / star.z);
        
        c.fillRect(pixelX, pixelY, pixelRadius, pixelRadius);
        c.fillStyle = "rgba(209, 255, 255, "+star.o+")";
      }
    };

    const executeFrame = () => {
      moveStars();
      drawStars();
      animationRef.current = requestAnimationFrame(executeFrame);
    };

    // Inicialización
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    initializeStars();
    executeFrame();

    // Limpieza
    return () => {
      cancelAnimationFrame(animationRef.current);
    };
  }, []);

  const toggleWarp = () => {
    warpRef.current = warpRef.current === 1 ? 0 : 1;
    const canvas = canvasRef.current;
    const c = canvas.getContext('2d');
    c.clearRect(0, 0, canvas.width, canvas.height);
  };

  return (
    <>
      <canvas 
        ref={canvasRef} 
        id="space" 
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: -1
        }}
      />
      <button
        onClick={toggleWarp}
        style={{
          position: 'fixed',
          zIndex: 9,
          bottom: '20px',
          left: 0,
          right: 0,
          margin: '0 auto',
          color: 'rgba(209, 255, 255,1)',
          border: '2px solid',
          padding: '1em',
          width: '10em',
          textAlign: 'center',
          fontWeight: '700',
          fontSize: '1.2em',
          display: 'inline-block',
          textDecoration: 'none',
          background: 'rgba(0,0,0,0.8)',
          transition: 'all 0.2s',
          cursor: 'pointer'
        }}
        onMouseEnter={(e) => {
          e.target.style.boxShadow = '0 0 10px #eef, 0 0 12px #a0cdff inset';
          e.target.style.textShadow = '0 0 12px #489cfa, 0 0 5px #fff';
        }}
        onMouseLeave={(e) => {
          e.target.style.boxShadow = '';
          e.target.style.textShadow = '';
        }}
      >
        WARP SPEED
      </button>
    </>
  );
};

export default SpaceBackground;