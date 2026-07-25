import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Gamepad2, Play, RotateCcw, Volume2, VolumeX, ShieldAlert, Award, Star, Pause, ArrowUpRight, Cpu, Sparkles, Zap, Flame } from 'lucide-react';

interface Obstacle {
  id: string;
  x: number; // pixels
  y?: number; // Y position if flying
  type: 'deadlock' | 'tablescan' | 'syntax' | 'iospike' | 'flying_corruption';
  label: string;
  color: string;
  size: number; // width in pixels
  icon: string;
  passed: boolean;
}

interface Collectable {
  id: string;
  x: number;
  y: number;
  type: 'sga_booster' | 'shield_cache' | 'ammo_cache';
  label: string;
  color: string;
  icon: string;
  size: number;
}

interface Laser {
  id: string;
  x: number;
  y: number;
  vx: number;
  label: string;
  color: string;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  size: number;
  alpha: number;
  life: number;
}

export default function MiniGame() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [score, setScore] = useState(0);
  const [health, setHealth] = useState(100);
  const [difficulty, setDifficulty] = useState<'junior' | 'senior' | 'principal'>('junior');
  const [highScore, setHighScore] = useState(0);
  const [isMuted, setIsMuted] = useState(true);

  const [packetY, setPacketY] = useState(0); // 0 is ground level
  const [screenShake, setScreenShake] = useState(false);
  const [shieldTime, setShieldTime] = useState(0); // in frames
  const [ammo, setAmmo] = useState(10); // starting ammo count

  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Refs for animation loops, physics, and actions
  const isPlayingRef = useRef(isPlaying);
  const isPausedRef = useRef(isPaused);
  const packetYRef = useRef(packetY);
  const jumpCountRef = useRef(0);
  const velocityRef = useRef(0);
  const animationFrameId = useRef<number | null>(null);
  const lastSpawnTime = useRef<number>(0);
  const lastItemSpawnTime = useRef<number>(0);
  const scoreRef = useRef(score);
  const shieldTimeRef = useRef(shieldTime);
  const ammoRef = useRef(ammo);

  // Action states to pass to the game loop safely
  const triggerShootRef = useRef<boolean>(false);

  // Sync refs
  useEffect(() => { isPlayingRef.current = isPlaying; }, [isPlaying]);
  useEffect(() => { isPausedRef.current = isPaused; }, [isPaused]);
  useEffect(() => { packetYRef.current = packetY; }, [packetY]);
  useEffect(() => { scoreRef.current = score; }, [score]);
  useEffect(() => { shieldTimeRef.current = shieldTime; }, [shieldTime]);
  useEffect(() => { ammoRef.current = ammo; }, [ammo]);

  // Load High Score
  useEffect(() => {
    const saved = localStorage.getItem('imran_portfolio_high_score');
    if (saved) {
      setHighScore(parseInt(saved, 10));
    }
  }, []);

  // Sync High Score
  useEffect(() => {
    if (score > highScore) {
      setHighScore(score);
      localStorage.setItem('imran_portfolio_high_score', score.toString());
    }
  }, [score, highScore]);

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
        if (isPlayingRef.current) {
          e.preventDefault();
          triggerJump();
        }
      }
      if (e.code === 'KeyF' || e.code === 'Enter' || e.code === 'KeyE') {
        if (isPlayingRef.current) {
          e.preventDefault();
          triggerShoot();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Web Audio Synth
  const playSynthSound = (type: 'jump' | 'damage' | 'pass' | 'gameover' | 'start' | 'shoot' | 'explode' | 'heal' | 'shield') => {
    if (isMuted) return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      if (type === 'jump') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(150, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(750, ctx.currentTime + 0.15);
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
        osc.start();
        osc.stop(ctx.currentTime + 0.15);
      } else if (type === 'shoot') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(800, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(250, ctx.currentTime + 0.1);
        gain.gain.setValueAtTime(0.07, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);
        osc.start();
        osc.stop(ctx.currentTime + 0.1);
      } else if (type === 'explode') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(200, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(50, ctx.currentTime + 0.3);
        gain.gain.setValueAtTime(0.18, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
        osc.start();
        osc.stop(ctx.currentTime + 0.3);
      } else if (type === 'damage') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(120, ctx.currentTime);
        osc.frequency.linearRampToValueAtTime(40, ctx.currentTime + 0.2);
        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);
        osc.start();
        osc.stop(ctx.currentTime + 0.2);
      } else if (type === 'heal') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(330, ctx.currentTime); // E4
        osc.frequency.setValueAtTime(440, ctx.currentTime + 0.08); // A4
        osc.frequency.setValueAtTime(554, ctx.currentTime + 0.16); // C#5
        osc.frequency.setValueAtTime(660, ctx.currentTime + 0.24); // E5
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
        osc.start();
        osc.stop(ctx.currentTime + 0.4);
      } else if (type === 'shield') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(400, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1200, ctx.currentTime + 0.25);
        gain.gain.setValueAtTime(0.09, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
        osc.start();
        osc.stop(ctx.currentTime + 0.25);
      } else if (type === 'pass') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
        osc.frequency.exponentialRampToValueAtTime(1046.5, ctx.currentTime + 0.08); // C6
        gain.gain.setValueAtTime(0.04, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
        osc.start();
        osc.stop(ctx.currentTime + 0.08);
      } else if (type === 'gameover') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(300, ctx.currentTime);
        osc.frequency.linearRampToValueAtTime(70, ctx.currentTime + 0.5);
        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
        osc.start();
        osc.stop(ctx.currentTime + 0.5);
      } else if (type === 'start') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(261.63, ctx.currentTime); // C4
        osc.frequency.setValueAtTime(329.63, ctx.currentTime + 0.08); // E4
        osc.frequency.setValueAtTime(392.00, ctx.currentTime + 0.16); // G4
        osc.frequency.setValueAtTime(523.25, ctx.currentTime + 0.24); // C5
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
        osc.start();
        osc.stop(ctx.currentTime + 0.4);
      }
    } catch (e) {
      // Audio blocked or not supported
    }
  };

  const triggerJump = () => {
    if (!isPlayingRef.current || isPausedRef.current) return;
    if (jumpCountRef.current < 2) {
      jumpCountRef.current += 1;
      velocityRef.current = 13.0; // Jump strength
      playSynthSound('jump');
    }
  };

  const triggerShoot = () => {
    if (!isPlayingRef.current || isPausedRef.current) return;
    triggerShootRef.current = true;
  };

  const getDifficultySettings = () => {
    switch (difficulty) {
      case 'principal':
        return { spawnInterval: 950, itemInterval: 6000, baseSpeed: 1.0, damageAmount: 34 };
      case 'senior':
        return { spawnInterval: 1300, itemInterval: 5000, baseSpeed: 0.8, damageAmount: 25 };
      case 'junior':
      default:
        return { spawnInterval: 1700, itemInterval: 4000, baseSpeed: 0.6, damageAmount: 20 };
    }
  };

  // Main canvas-based game loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas dimensions
    const handleResize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = 220;
    };
    window.addEventListener('resize', handleResize);
    handleResize();

    const { spawnInterval, itemInterval, baseSpeed, damageAmount } = getDifficultySettings();
    const gravity = 0.60;
    
    let localObstacles: Obstacle[] = [];
    let localCollectables: Collectable[] = [];
    let localLasers: Laser[] = [];
    let localParticles: Particle[] = [];

    let localPacketY = 0;
    let localLastSpawnTime = 0;
    let localLastItemSpawnTime = 0;
    let localScore = 0;
    let localHealth = 100;
    let localShieldTime = 0;
    let localAmmo = ammoRef.current;

    // Reset initial states
    setScore(0);
    setHealth(100);
    setShieldTime(0);
    setAmmo(localAmmo);
    jumpCountRef.current = 0;

    let frameId: number | null = null;

    const gameLoop = (timestamp: number) => {
      if (!isPlayingRef.current || isPausedRef.current) {
        drawStaticScene();
        frameId = requestAnimationFrame(gameLoop);
        return;
      }

      const width = canvas.width;
      const height = canvas.height;
      const groundY = 180; // Ground line level
      const playerX = width * 0.15;
      const playerWidth = 38;
      const playerHeight = 38;

      // Decrement shield time
      if (localShieldTime > 0) {
        localShieldTime--;
        setShieldTime(localShieldTime);
      }

      // 1. UPDATE PACKET JUMP PHYSICS
      localPacketY += velocityRef.current;
      velocityRef.current -= gravity;
      if (localPacketY <= 0) {
        localPacketY = 0;
        jumpCountRef.current = 0;
        velocityRef.current = 0;
      }
      packetYRef.current = localPacketY;

      // 2. TRIGGER SHOOT
      if (triggerShootRef.current) {
        triggerShootRef.current = false;
        if (localAmmo > 0) {
          localAmmo--;
          setAmmo(localAmmo);
          playSynthSound('shoot');
          const commands = ['COMMIT;', 'INDEX;', 'VACUUM;', 'GRANT;', 'BACKUP;'];
          const chosenCmd = commands[Math.floor(Math.random() * commands.length)];
          localLasers.push({
            id: `laser-${Date.now()}-${Math.random()}`,
            x: playerX + playerWidth,
            y: groundY - localPacketY - playerHeight / 2,
            vx: 14,
            label: chosenCmd,
            color: '#22c55e' // Vibrant green
          });
        } else {
          // Play a small warning sound
          playSynthSound('damage');
        }
      }

      // 3. SPAWN OBSTACLES
      if (!localLastSpawnTime) localLastSpawnTime = timestamp;
      const elapsedObstacle = timestamp - localLastSpawnTime;
      if (elapsedObstacle > spawnInterval) {
        const templates = [
          { type: 'deadlock', label: 'DEADLOCK', color: '#ef4444', icon: '🔒' },
          { type: 'tablescan', label: 'TABLE SCAN', color: '#f59e0b', icon: '🔍' },
          { type: 'syntax', label: 'SYNTAX ERROR', color: '#f43f5e', icon: '❌' },
          { type: 'iospike', label: 'I/O SPIKE', color: '#a855f7', icon: '⚡' },
          { type: 'flying_corruption', label: 'FLYING CORRUPTION', color: '#ec4899', icon: '🛸' },
        ];
        const chosen = templates[Math.floor(Math.random() * templates.length)];
        const isFlying = chosen.type === 'flying_corruption';
        localObstacles.push({
          id: `obs-${Date.now()}-${Math.random()}`,
          x: width + 60,
          y: isFlying ? groundY - 100 - Math.random() * 30 : undefined,
          type: chosen.type as any,
          label: chosen.label,
          color: chosen.color,
          size: chosen.label.length * 7 + 30,
          icon: chosen.icon,
          passed: false,
        });
        localLastSpawnTime = timestamp;
      }

      // 4. SPAWN COLLECTABLE ITEMS (Heal & Invincibility Shield & Ammo)
      if (!localLastItemSpawnTime) localLastItemSpawnTime = timestamp;
      const elapsedItem = timestamp - localLastItemSpawnTime;
      if (elapsedItem > itemInterval) {
        const rand = Math.random();
        if (rand < 0.4) {
          // Heal Booster
          localCollectables.push({
            id: `item-${Date.now()}`,
            x: width + 50,
            y: groundY - 50 - Math.random() * 80,
            type: 'sga_booster',
            label: 'SGA_BUFF',
            color: '#3b82f6', // blue
            icon: '💾',
            size: 24
          });
        } else if (rand < 0.7) {
          // Shield Invincibility Cache
          localCollectables.push({
            id: `item-${Date.now()}`,
            x: width + 50,
            y: groundY - 70 - Math.random() * 60,
            type: 'shield_cache',
            label: 'DBMS_GUARD',
            color: '#a855f7', // purple
            icon: '🛡️',
            size: 24
          });
        } else {
          // Ammo Pack Cache
          localCollectables.push({
            id: `item-${Date.now()}`,
            x: width + 50,
            y: groundY - 60 - Math.random() * 70,
            type: 'ammo_cache',
            label: 'AMMO_REALLOC',
            color: '#10b981', // emerald green
            icon: '🔋',
            size: 24
          });
        }
        localLastItemSpawnTime = timestamp;
      }

      // Current game horizontal scrolling speed (scales with score)
      const currentSpeed = baseSpeed * (1 + localScore * 0.002) * 6.5;

      // 5. UPDATE LASERS
      const activeLasers: Laser[] = [];
      for (let laser of localLasers) {
        laser.x += laser.vx;
        if (laser.x < width + 100) {
          activeLasers.push(laser);
        }
      }
      localLasers = activeLasers;

      // 6. UPDATE COLLECTABLES & CHECK COLLISIONS
      const activeCollectables: Collectable[] = [];
      for (let item of localCollectables) {
        item.x -= currentSpeed * 0.9; // drifts slightly slower

        const px = playerX;
        const py = groundY - localPacketY - playerHeight;
        const dist = Math.hypot((item.x) - (px + playerWidth/2), (item.y) - (py + playerHeight/2));
        
        if (dist < 35) {
          // Collected!
          if (item.type === 'sga_booster') {
            playSynthSound('heal');
            localHealth = Math.min(100, localHealth + 20);
            setHealth(localHealth);
            localScore += 50;
          } else if (item.type === 'shield_cache') {
            playSynthSound('shield');
            localShieldTime = 240; // ~4 seconds
            setShieldTime(localShieldTime);
            localScore += 50;
          } else {
            // ammo_cache
            playSynthSound('heal'); // reload sound
            localAmmo = Math.min(30, localAmmo + 6); // Add 6 ammo, max 30
            setAmmo(localAmmo);
            localScore += 50;
          }
          setScore(localScore);

          // Add sparkling particles
          for (let i = 0; i < 10; i++) {
            localParticles.push({
              x: item.x,
              y: item.y,
              vx: (Math.random() - 0.5) * 6,
              vy: (Math.random() - 0.5) * 6 - 2,
              color: item.color,
              size: Math.random() * 5 + 2,
              alpha: 1,
              life: 25 + Math.random() * 15
            });
          }
          continue; // omit from active list
        }

        if (item.x > -item.size * 2) {
          activeCollectables.push(item);
        }
      }
      localCollectables = activeCollectables;

      // 7. UPDATE OBSTACLES, DETECT HITS, & LASER INTERSECTIONS
      const activeObstacles: Obstacle[] = [];
      for (let obs of localObstacles) {
        obs.x -= currentSpeed;

        // Bob flying enemies up and down slightly
        if (obs.type === 'flying_corruption' && obs.y !== undefined) {
          obs.y += Math.sin(obs.x * 0.04) * 1.5;
        }

        // Check if hit by any active laser
        let hitByLaser = false;
        for (let j = 0; j < localLasers.length; j++) {
          const l = localLasers[j];
          const obsLeft = obs.x - obs.size / 2;
          const obsRight = obs.x + obs.size / 2;
          const obsTop = obs.y !== undefined ? obs.y : groundY - 32;
          const obsBottom = obs.y !== undefined ? obs.y + 32 : groundY;

          // Check intersection
          if (l.x >= obsLeft && l.x <= obsRight && l.y >= obsTop && l.y <= obsBottom) {
            hitByLaser = true;
            localLasers.splice(j, 1); // delete laser
            break;
          }
        }

        if (hitByLaser) {
          playSynthSound('explode');
          localScore += 100; // HUGE boost for vaporizing threats!
          setScore(localScore);

          // Spawn gorgeous explosion particles at obstacle height
          for (let i = 0; i < 20; i++) {
            localParticles.push({
              x: obs.x,
              y: obs.y !== undefined ? obs.y + 16 : groundY - 16,
              vx: (Math.random() - 0.5) * 12,
              vy: (Math.random() - 0.5) * 10 - 3,
              color: obs.color,
              size: Math.random() * 6 + 2,
              alpha: 1,
              life: 40 + Math.random() * 20
            });
          }
          continue; // remove obstacle
        }

        // Check if player passed obstacle successfully
        if (obs.x < playerX && !obs.passed) {
          obs.passed = true;
          localScore += 25;
          setScore(localScore);
          playSynthSound('pass');
        }

        if (obs.x > -obs.size) {
          const playerLeft = playerX;
          const playerRight = playerX + playerWidth;
          const playerTop = groundY - localPacketY - playerHeight;
          const playerBottom = groundY - localPacketY;

          const obsLeft = obs.x - obs.size / 2;
          const obsRight = obs.x + obs.size / 2;
          const obsTop = obs.y !== undefined ? obs.y : groundY - 32;
          const obsBottom = obs.y !== undefined ? obs.y + 32 : groundY;

          const overlapsX = playerRight > obsLeft && playerLeft < obsRight;
          const overlapsY = playerBottom > obsTop && playerTop < obsBottom;

          if (overlapsX && overlapsY) {
            if (localShieldTime > 0) {
              // Shield absorbed!
              playSynthSound('pass');
              localShieldTime = Math.max(0, localShieldTime - 45); // deplete some shield
              setShieldTime(localShieldTime);
              // vaporize obstacle to prevent stuck
              for (let i = 0; i < 8; i++) {
                localParticles.push({
                  x: obs.x,
                  y: obs.y !== undefined ? obs.y + 16 : groundY - 16,
                  vx: (Math.random() - 0.5) * 8,
                  vy: (Math.random() - 0.5) * 8 - 1,
                  color: '#a855f7',
                  size: Math.random() * 4 + 1,
                  alpha: 1,
                  life: 20
                });
              }
              continue; 
            } else {
              // Standard hit
              playSynthSound('damage');
              setScreenShake(true);
              setTimeout(() => setScreenShake(false), 200);

              localHealth = Math.max(0, localHealth - damageAmount);
              setHealth(localHealth);

              // Collision particles
              for (let i = 0; i < 15; i++) {
                localParticles.push({
                  x: playerX + 20,
                  y: groundY - localPacketY - 20,
                  vx: (Math.random() - 0.5) * 8,
                  vy: (Math.random() - 0.5) * 8 - 2,
                  color: obs.color,
                  size: Math.random() * 4 + 2,
                  alpha: 1,
                  life: 30 + Math.random() * 20
                });
              }

              if (localHealth <= 0) {
                setIsPlaying(false);
                playSynthSound('gameover');
                return;
              }
              continue;
            }
          }

          activeObstacles.push(obs);
        }
      }
      localObstacles = activeObstacles;

      // 8. UPDATE PARTICLES
      for (let p of localParticles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.12; // weak particle gravity
        p.alpha -= 1 / p.life;
      }
      localParticles = localParticles.filter(p => p.alpha > 0);

      // 9. DRAW EVERYTHING ON CANVAS
      ctx.clearRect(0, 0, width, height);

      // Background Space
      ctx.fillStyle = '#020617';
      ctx.fillRect(0, 0, width, height);

      // Scrolling background circuit wire grid
      ctx.strokeStyle = 'rgba(99, 102, 241, 0.04)';
      ctx.lineWidth = 1;
      const gridSize = 25;
      const xOffset = -(timestamp * 0.05) % gridSize;
      for (let x = xOffset; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Live Code database telemetry lines
      ctx.fillStyle = 'rgba(99, 102, 241, 0.035)';
      ctx.font = '8px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('SELECT * FROM dba_segments WHERE extents > 20', 20, 30);
      ctx.fillText('ALTER SYSTEM SWITCH LOGFILE;', width - 200, 50);
      ctx.fillText('BUFFER_POOL_KEEP_PERCENT: 99.9%', 50, height - 70);
      ctx.fillText('DBMS_STATS.GATHER_SCHEMA_STATS(\'ORACLE_DBA\')', width - 280, height - 90);

      // Draw ground trace
      ctx.strokeStyle = 'rgba(99, 102, 241, 0.55)';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(0, groundY);
      ctx.lineTo(width, groundY);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(99, 102, 241, 0.09)';
      ctx.lineWidth = 1;
      for (let x = 0; x < width; x += 15) {
        ctx.beginPath();
        ctx.moveTo(x, groundY);
        ctx.lineTo(x - 5, height);
        ctx.stroke();
      }

      // Draw Collectables
      for (let item of localCollectables) {
        ctx.shadowColor = item.color;
        ctx.shadowBlur = 10;
        ctx.fillStyle = item.color;
        ctx.beginPath();
        ctx.arc(item.x, item.y, 11, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.shadowBlur = 0;
        ctx.fillStyle = '#ffffff';
        ctx.font = '9px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(item.icon, item.x, item.y);

        // draw database badge above item
        ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
        ctx.font = '6.5px "JetBrains Mono", monospace';
        ctx.fillText(item.label, item.x, item.y - 15);
      }

      // Draw active SQL lasers
      for (let l of localLasers) {
        ctx.shadowColor = l.color;
        ctx.shadowBlur = 12;
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(l.x - 15, l.y);
        ctx.lineTo(l.x, l.y);
        ctx.stroke();

        ctx.fillStyle = l.color;
        ctx.font = 'bold 7.5px "JetBrains Mono", monospace';
        ctx.textAlign = 'right';
        ctx.fillText(l.label, l.x - 18, l.y + 2.5);
      }
      ctx.shadowBlur = 0;

      // Draw SQL Player block
      const py = groundY - localPacketY - playerHeight;
      if (localShieldTime > 0) {
        ctx.shadowColor = '#a855f7';
        ctx.shadowBlur = 20;
        ctx.strokeStyle = '#a855f7';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(playerX + playerWidth/2, py + playerHeight/2, 28, 0, Math.PI * 2);
        ctx.stroke();
      } else {
        ctx.shadowColor = '#6366f1';
        ctx.shadowBlur = 12;
      }

      ctx.fillStyle = 'rgba(99, 102, 241, 0.2)';
      ctx.fillRect(playerX, py, playerWidth, playerHeight);
      ctx.strokeStyle = '#818cf8';
      ctx.lineWidth = 2.5;
      ctx.strokeRect(playerX, py, playerWidth, playerHeight);

      ctx.shadowBlur = 0;
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('SQL', playerX + playerWidth / 2, py + playerHeight / 2 - 2);

      ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
      ctx.font = '8px Arial';
      ctx.fillText(localShieldTime > 0 ? '🛡️' : '⚡', playerX + playerWidth / 2, py + playerHeight / 2 + 11);

      // Draw jump instructions
      if (localPacketY === 0 && localScore === 0) {
        ctx.fillStyle = 'rgba(148, 163, 184, 0.45)';
        ctx.font = 'bold 8px "JetBrains Mono", monospace';
        ctx.fillText('[ UP/SPACE = JUMP | F/ENTER = SHOOT OPTIMIZER ]', width / 2, groundY - 30);
      }

      // Draw Obstacles
      for (let obs of localObstacles) {
        const ox = obs.x - obs.size / 2;
        const oy = obs.y !== undefined ? obs.y : groundY - 32;

        ctx.shadowColor = obs.color;
        ctx.shadowBlur = 8;
        ctx.fillStyle = 'rgba(2, 6, 23, 0.9)';
        ctx.fillRect(ox, oy, obs.size, 32);
        
        ctx.strokeStyle = obs.color;
        ctx.lineWidth = 1.5;
        ctx.strokeRect(ox, oy, obs.size, 32);

        ctx.shadowBlur = 0;
        ctx.fillStyle = obs.color;
        ctx.font = 'bold 9px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`${obs.icon} ${obs.label}`, obs.x, oy + 16);
      }

      // Draw Particles
      for (let p of localParticles) {
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1.0;

      frameId = requestAnimationFrame(gameLoop);
    };

    const drawStaticScene = () => {
      const width = canvas.width;
      const height = canvas.height;
      const groundY = 180;
      
      ctx.clearRect(0, 0, width, height);

      // Background
      ctx.fillStyle = '#020617';
      ctx.fillRect(0, 0, width, height);

      // Background Grid
      ctx.strokeStyle = 'rgba(99, 102, 241, 0.04)';
      ctx.lineWidth = 1;
      const gridSize = 25;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw ground
      ctx.strokeStyle = 'rgba(99, 102, 241, 0.4)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, groundY);
      ctx.lineTo(width, groundY);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(99, 102, 241, 0.08)';
      ctx.lineWidth = 1;
      for (let x = 0; x < width; x += 15) {
        ctx.beginPath();
        ctx.moveTo(x, groundY);
        ctx.lineTo(x - 5, height);
        ctx.stroke();
      }
    };

    frameId = requestAnimationFrame(gameLoop);

    return () => {
      if (frameId) cancelAnimationFrame(frameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [isPlaying, isPaused, difficulty]);

  const handleStartGame = () => {
    setScore(0);
    setHealth(100);
    setShieldTime(0);
    setAmmo(10);
    jumpCountRef.current = 0;
    velocityRef.current = 0;
    lastSpawnTime.current = 0;
    lastItemSpawnTime.current = 0;
    setIsPaused(false);
    setIsPlaying(true);
    playSynthSound('start');
  };

  const getRank = () => {
    if (score >= 1200) return 'Oracle Certified Master (OCM) DBA';
    if (score >= 800) return 'Principal DBA Cluster Architect';
    if (score >= 500) return 'Senior Staff Database Administrator';
    if (score >= 300) return 'Senior DBA Optimization Specialist';
    if (score >= 150) return 'Associate Database Administrator';
    if (score >= 50) return 'Junior DBA Support Analyst';
    return 'Sandbox Query Operator';
  };

  const getRankBadgeColor = () => {
    if (score >= 1200) return 'text-rose-500 border-rose-500/20 bg-rose-500/10 font-bold';
    if (score >= 800) return 'text-purple-500 border-purple-500/20 bg-purple-500/10';
    if (score >= 500) return 'text-cyan-500 border-cyan-500/20 bg-cyan-500/10';
    if (score >= 300) return 'text-violet-500 border-violet-500/20 bg-violet-500/10';
    if (score >= 150) return 'text-indigo-500 border-indigo-500/20 bg-indigo-500/10';
    if (score >= 50) return 'text-amber-500 border-amber-500/20 bg-amber-500/10';
    return 'text-slate-500 border-slate-500/20 bg-slate-500/10';
  };

  return (
    <section id="game" className="py-24 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-950 scroll-mt-20 border-b border-slate-200 dark:border-slate-900">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl font-display font-black text-slate-900 dark:text-white uppercase tracking-widest flex items-center justify-center gap-2.5">
            <Gamepad2 className="text-black dark:text-white animate-pulse" size={24} />
            <span>Interactive SQL Defender</span>
          </h2>
          <p className="text-xs font-mono uppercase tracking-widest text-slate-400 dark:text-slate-500 mt-1.5">
            [ DBA QUERY OPTIMIZER CLASH v2.0 ]
          </p>
          <div className="w-16 h-[1px] bg-black dark:bg-white mx-auto mt-4" />
          <p className="mt-4 text-sm text-slate-600 dark:text-slate-400 font-sans leading-relaxed">
            Overhauled with high intensity! Jump over exceptions or **shoot optimizer lasers** directly at oncoming locks, syntax crashes, and high I/O spikes! Grab SGA Memory Buffers for database health and DBA guard shields.
          </p>
        </div>

        {/* Dashboard Card */}
        <div className={`bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-xs relative transition-all ${screenShake ? 'animate-bounce' : ''}`}>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800 mb-6">
            <div className="flex items-center gap-3">
              <span className={`px-2.5 py-1 text-[10px] font-mono font-bold uppercase rounded-none border ${getRankBadgeColor()}`}>
                SLA STATUS: {getRank()}
              </span>
            </div>
            
            <div className="flex items-center gap-3 self-end sm:self-center">
              {/* Audio Toggle */}
              <button
                onClick={() => {
                  setIsMuted(!isMuted);
                  if (isMuted) {
                    try {
                      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
                      const osc = audioCtx.createOscillator();
                      osc.frequency.setValueAtTime(440, audioCtx.currentTime);
                      osc.connect(audioCtx.destination);
                      osc.start();
                      osc.stop(audioCtx.currentTime + 0.01);
                    } catch (e) {}
                  }
                }}
                className="p-2 rounded-none bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-700 transition-colors"
                title={isMuted ? 'Unmute' : 'Mute'}
              >
                {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
              </button>

              {/* Difficulty selector */}
              {!isPlaying && (
                <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-none border border-slate-200 dark:border-slate-700 text-[10px] font-bold tracking-wider uppercase">
                  {(['junior', 'senior', 'principal'] as const).map((diff) => (
                    <button
                      key={diff}
                      onClick={() => setDifficulty(diff)}
                      className={`px-2.5 py-1 transition-colors rounded-none ${
                        difficulty === diff
                          ? 'bg-black dark:bg-slate-600 text-white shadow-xs'
                          : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white'
                      }`}
                    >
                      {diff}
                    </button>
                  ))}
                </div>
              )}

              {isPlaying && (
                <button
                  onClick={() => setIsPaused(!isPaused)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-none bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white text-[10px] font-bold uppercase tracking-wider border border-slate-200 dark:border-slate-700 transition-colors"
                >
                  <Pause size={10} />
                  <span>{isPaused ? 'Pause' : 'Pause'}</span>
                </button>
              )}
            </div>
          </div>

          {/* Core Side-Scrolling Track */}
          <div
            onClick={triggerJump}
            className="relative h-[220px] w-full rounded-none bg-slate-950 border border-slate-900 overflow-hidden select-none cursor-pointer flex flex-col justify-end"
          >
            {/* High Performance Canvas */}
            <canvas
              ref={canvasRef}
              className="absolute inset-0 w-full h-full block"
            />

            {/* HUD overlay */}
            {isPlaying && (
              <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between pointer-events-none">
                {/* Health Bar (SGA Cache Uptime) */}
                <div className="flex items-center gap-2.5 bg-slate-900/95 border border-slate-800 px-3 py-2 rounded-none">
                  <ShieldAlert className="text-emerald-500 animate-pulse" size={14} />
                  <span className="text-[9px] font-mono font-semibold text-slate-400">SGA SLA:</span>
                  <div className="w-24 bg-slate-800 h-1.5 overflow-hidden border border-slate-700/50">
                    <div
                      className={`h-full transition-all duration-150 ${health > 50 ? 'bg-emerald-500' : health > 25 ? 'bg-amber-500' : 'bg-rose-500 animate-pulse'}`}
                      style={{ width: `${health}%` }}
                    />
                  </div>
                  <span className="text-[10px] font-mono font-bold text-white">{health}%</span>
                  
                  {/* Shield Time Indicator */}
                  {shieldTime > 0 && (
                    <span className="text-[9px] font-mono font-bold text-purple-400 animate-pulse ml-2 bg-purple-950/40 px-1 border border-purple-500/20">
                      [SHIELD: {Math.ceil(shieldTime / 60)}s]
                    </span>
                  )}
                </div>

                {/* Score & Ammo HUD */}
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1.5 bg-slate-900/95 border border-slate-800 px-3 py-2 rounded-none">
                    <Zap className={`${ammo > 0 ? 'text-amber-400 animate-pulse' : 'text-rose-500'}`} size={12} />
                    <span className="text-[10px] font-mono font-bold text-white">OPTIMIZERS: {ammo}</span>
                  </div>

                  <div className="flex items-center gap-1.5 bg-slate-900/95 border border-slate-800 px-3 py-2 rounded-none">
                    <Star className="text-amber-400 fill-amber-400" size={12} />
                    <span className="text-[10px] font-mono font-bold text-white">QUERY COMMIT: {score}</span>
                  </div>
                </div>
              </div>
            )}

            {/* Paused Screen */}
            {isPlaying && isPaused && (
              <div className="absolute inset-0 bg-slate-950/90 flex flex-col items-center justify-center z-20">
                <h4 className="text-md font-display font-black text-white uppercase tracking-widest">
                  TRANSACTION QUEUE PAUSED
                </h4>
                <p className="text-slate-400 font-sans text-xs mt-1 max-w-xs text-center leading-normal">
                  Query pipeline suspended. Tap resume or click below to process queued data.
                </p>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsPaused(false);
                  }}
                  className="mt-4 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-[10px] uppercase tracking-widest rounded-none border border-indigo-500 transition-all cursor-pointer"
                >
                  Resume Processing
                </button>
              </div>
            )}

            {/* Not Playing Splash / Game Over */}
            {!isPlaying && (
              <div className="absolute inset-0 bg-slate-950/95 flex flex-col items-center justify-center p-6 text-center z-20 select-none">
                {health === 0 ? (
                  <>
                    <div className="h-10 w-10 rounded-none bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-500 mb-3 animate-pulse">
                      <ShieldAlert size={18} />
                    </div>
                    <h4 className="text-md font-display font-black text-white uppercase tracking-widest leading-none">
                      BUFFER RE-BALANCING FAILED
                    </h4>
                    <p className="text-slate-400 font-sans text-xs mt-2 max-w-sm leading-relaxed">
                      Lock contentions breached SLA! Final processed queries: <strong className="text-white font-mono">{score} ROWS</strong>.
                    </p>
                  </>
                ) : (
                  <>
                    <div className="h-10 w-10 rounded-none bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-3">
                      <Gamepad2 size={18} />
                    </div>
                    <h4 className="text-md font-display font-black text-white uppercase tracking-widest leading-none">
                      SQL DEFENDER & OPTIMIZER
                    </h4>
                    <p className="text-slate-400 font-sans text-xs mt-2 max-w-sm leading-relaxed">
                      Save database tables! Jump over blockages, **shoot lasers to vaporize bugs**, and collect SGA database caches!
                    </p>
                  </>
                )}

                {/* HUD Highscore and Selection */}
                <div className="flex items-center gap-4 mt-5 text-[9px] text-slate-500 font-mono border-t border-slate-900 pt-3 w-full justify-center uppercase tracking-widest">
                  <span className="flex items-center gap-1 text-amber-400">
                    <Star size={10} className="fill-amber-400" />
                    <span>BEST SLA STATUS: {highScore} POINTS</span>
                  </span>
                  <span>|</span>
                  <span>MODE: {difficulty}</span>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleStartGame();
                  }}
                  className="mt-5 px-6 py-3 bg-white hover:bg-slate-200 text-black font-bold text-[10px] uppercase tracking-widest rounded-none border border-white transition-all text-center cursor-pointer"
                >
                  {health === 0 ? 'RE-ALLOCATE SGA & RETRY' : 'INITIALIZE SGA STREAM'}
                </button>
              </div>
            )}
          </div>

          {/* Mobile Friendly Action Controls on Overlay Screen */}
          {isPlaying && (
            <div className="grid grid-cols-2 gap-4 mt-4 select-none">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  triggerJump();
                }}
                className="py-3.5 bg-indigo-600 hover:bg-indigo-500 active:scale-[0.98] transition-all text-white font-mono text-xs font-bold uppercase tracking-wider rounded-none border border-indigo-700 flex items-center justify-center gap-2 cursor-pointer shadow-sm"
              >
                <Zap size={14} />
                <span>DOUBLE JUMP [SPACE]</span>
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  triggerShoot();
                }}
                className="py-3.5 bg-emerald-600 hover:bg-emerald-500 active:scale-[0.98] transition-all text-white font-mono text-xs font-bold uppercase tracking-wider rounded-none border border-emerald-700 flex items-center justify-center gap-2 cursor-pointer shadow-sm"
              >
                <Flame size={14} className="animate-pulse" />
                <span>SHOOT SQL OPTIMIZER [F]</span>
              </button>
            </div>
          )}

          {/* Instructions Panel */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6 text-xs text-slate-500 dark:text-slate-400 leading-normal">
            <div className="p-4 bg-slate-50 dark:bg-slate-900/60 rounded-none border border-slate-200 dark:border-slate-800">
              <strong className="text-slate-700 dark:text-slate-300 font-bold uppercase tracking-wider text-[10px] font-mono block mb-2">
                // ACTIVE DEFENSE INVENTORY
              </strong>
              <ul className="space-y-1.5 font-mono text-[9px] uppercase">
                <li className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-emerald-500" />
                  <span className="text-emerald-500">🟢 GREEN LASER (F key)</span>
                  <span>: Vaporizes incoming exceptions (+100 PTS)</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-blue-500" />
                  <span className="text-blue-500">💾 SGA BOOST (Booster item)</span>
                  <span>: Restores +20% DB Health SLA</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-purple-500" />
                  <span className="text-purple-400">🛡️ DBMS_GUARD (Shield item)</span>
                  <span>: Invincible temporary SLA barrier</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-emerald-500" />
                  <span className="text-emerald-400">🔋 AMMO_REALLOC (Battery item)</span>
                  <span>: Restores +6 Optimizer Lasers</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-pink-500" />
                  <span className="text-pink-400">🛸 FLYING CORRUPTION (Air threat)</span>
                  <span>: Floating hazard, requires jump-shoot to vaporize</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-indigo-500" />
                  <span className="text-indigo-400">⚡ DOUBLE COMMIT JUMP</span>
                  <span>: Press jump again in mid-air to clear objects</span>
                </li>
              </ul>
            </div>

            <div className="p-4 bg-slate-50 dark:bg-slate-900/60 rounded-none border border-slate-200 dark:border-slate-800 flex flex-col justify-between">
              <div>
                <strong className="text-slate-700 dark:text-slate-300 font-bold uppercase tracking-wider text-[10px] font-mono block mb-2">
                  // BOTTLENECK DIAGNOSTICS
                </strong>
                <p className="text-[11px] leading-relaxed">
                  Clear incoming blocks (Deadlocks 🔒, Table Scans 🔍, Syntax Errors ❌, I/O Spikes ⚡) by jump evasion or laser combustion. Laser strikes reward **+100 points** instead of standard evasion points.
                </p>
              </div>
              <div className="text-[9px] text-slate-400 dark:text-slate-500 mt-3 flex items-center gap-1 font-mono uppercase tracking-widest">
                <span>SQL Defender action engine fully active</span>
                <ArrowUpRight size={10} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
