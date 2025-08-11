import { useEffect, useRef } from 'react';


const SpaceBackground = () => {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const c = canvas.getContext('2d');

    let numMotas = 400; // cantidad de puntos para textura
    let focalLength = canvas.width * 2;
    let centerX, centerY;
    let motas = [];

    const initializeMotas = () => {
      centerX = canvas.width / 2;
      centerY = canvas.height / 2;
      motas = [];
      for (let i = 0; i < numMotas; i++) {
        motas.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          z: Math.random() * canvas.width,
          o: 0.05 + Math.random() * 0.1 // opacidad sutil
        });
      }
    };

    const moveMotas = () => {
      for (let i = 0; i < numMotas; i++) {
        motas[i].z -= 0.2; // movimiento muy lento
        if (motas[i].z <= 0) {
          motas[i].z = canvas.width;
        }
      }
    };

    const drawMotas = () => {
      if (canvas.width !== window.innerWidth || canvas.height !== window.innerHeight) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        initializeMotas();
      }

      // Fondo claro tipo papel
      const grad = c.createLinearGradient(0, 0, canvas.width, canvas.height);
      grad.addColorStop(0, "#fdfcf9"); 
      grad.addColorStop(1, "#f7f4ee");
      c.fillStyle = grad;
      c.fillRect(0, 0, canvas.width, canvas.height);

      // Motas sutiles (textura)
      c.fillStyle = "rgba(160, 140, 120, 0.15)";
      for (let i = 0; i < numMotas; i++) {
        const mota = motas[i];
        const pixelX = (mota.x - centerX) * (focalLength / mota.z) + centerX;
        const pixelY = (mota.y - centerY) * (focalLength / mota.z) + centerY;
        const pixelRadius = Math.random() * 1.3;
        c.beginPath();
        c.arc(pixelX, pixelY, pixelRadius, 0, Math.PI * 2);
        c.fill();
      }
    };

    const executeFrame = () => {
      moveMotas();
      drawMotas();
      animationRef.current = requestAnimationFrame(executeFrame);
    };

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    initializeMotas();
    executeFrame();

    return () => {
      cancelAnimationFrame(animationRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: -1
      }}
    />
  );
};

export default SpaceBackground;
