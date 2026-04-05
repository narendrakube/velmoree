import { useEffect, useRef, useState } from 'react';

const TOTAL_FRAMES = 192;
const BASE_PATH = '/images/ezgif-frame-';

function ChocolateCanvas() {
  const canvasRef = useRef(null);
  const imagesRef = useRef([]);
  const animationRef = useRef(null);
  const [loaded, setLoaded] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState(false);

  useEffect(() => {
    const images = [];
    let loadedCount = 0;

    const loadImage = (index) => {
      return new Promise((resolve) => {
        const img = new Image();
        img.src = `${BASE_PATH}${String(index).padStart(3, '0')}.jpg`;
        img.onload = () => {
          loadedCount++;
          setProgress(Math.round((loadedCount / TOTAL_FRAMES) * 100));
          resolve(img);
        };
        img.onerror = () => {
          loadedCount++;
          resolve(null);
        };
      });
    };

    const loadAllImages = async () => {
      try {
        for (let i = 1; i <= TOTAL_FRAMES; i++) {
          images.push(await loadImage(i));
        }
        const validImages = images.filter(Boolean);
        if (validImages.length === 0) {
          setError(true);
          return;
        }
        imagesRef.current = validImages;
        setLoaded(true);
      } catch (err) {
        console.error('Error loading images:', err);
        setError(true);
      }
    };

    loadAllImages();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!loaded || error) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let frameIndex = 0;
    let lastTime = 0;
    const frameRate = 30;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resize();
    window.addEventListener('resize', resize);

    const animate = (timestamp) => {
      if (timestamp - lastTime >= 1000 / frameRate) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const img = imagesRef.current[frameIndex];
        if (img) {
          const scale = Math.min(
            canvas.width / img.width,
            canvas.height / img.height
          );
          const x = (canvas.width - img.width * scale) / 2;
          const y = (canvas.height - img.height * scale) / 2;
          ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
        }

        frameIndex = (frameIndex + 1) % imagesRef.current.length;
        lastTime = timestamp;
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', resize);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [loaded, error]);

  if (error) {
    return (
      <div className="canvas-error">
        <p className="canvas-error__text">Unable to load chocolate animation</p>
      </div>
    );
  }

  if (!loaded) {
    return (
      <div className="canvas-loader">
        <div className="canvas-loader__text">Loading experience... {progress}%</div>
        <div className="canvas-loader__bar">
          <div className="canvas-loader__progress" style={{ width: `${progress}%` }} />
        </div>
      </div>
    );
  }

  return <canvas ref={canvasRef} className="chocolate-canvas" />;
}

export default ChocolateCanvas;
