(() => {
  const canvas = document.getElementById('game');
  const ctx = canvas.getContext('2d');

  const W = canvas.width;
  const H = canvas.height;
  const GRAVITY = 0.35;
  const MOVE_SPEED = 4.2;
  const JUMP_VELOCITY = -10.5;
  const PLATFORM_W_MIN = 65;
  const PLATFORM_W_MAX = 105;
  const PLATFORM_H = 12;
  const PLATFORM_GAP_Y = 70;

  let keys = { left: false, right: false };
  let gameOver = false;
  let score = 0;
  let best = Number(localStorage.getItem('frog_jump_best') || 0);

  const frog = {
    x: W / 2 - 16,
    y: H - 80,
    w: 32,
    h: 32,
    vx: 0,
    vy: JUMP_VELOCITY
  };

  let platforms = [];

  function rand(min, max) {
    return Math.random() * (max - min) + min;
  }

  function makePlatform(y) {
    const w = rand(PLATFORM_W_MIN, PLATFORM_W_MAX);
    return {
      x: rand(0, W - w),
      y,
      w,
      h: PLATFORM_H
    };
  }

  function reset() {
    gameOver = false;
    score = 0;
    frog.x = W / 2 - 16;
    frog.y = H - 80;
    frog.vx = 0;
    frog.vy = JUMP_VELOCITY;

    platforms = [];
    for (let y = H - 30; y > -H; y -= PLATFORM_GAP_Y) {
      platforms.push(makePlatform(y));
    }
    platforms.push({ x: W / 2 - 45, y: H - 20, w: 90, h: PLATFORM_H });
  }

  function handleInput() {
    frog.vx = 0;
    if (keys.left) frog.vx = -MOVE_SPEED;
    if (keys.right) frog.vx = MOVE_SPEED;
  }

  function update() {
    if (gameOver) return;

    handleInput();

    frog.x += frog.vx;
    if (frog.x + frog.w < 0) frog.x = W;
    if (frog.x > W) frog.x = -frog.w;

    frog.vy += GRAVITY;
    const prevY = frog.y;
    frog.y += frog.vy;

    for (const p of platforms) {
      const landed =
        frog.vy > 0 &&
        prevY + frog.h <= p.y &&
        frog.y + frog.h >= p.y &&
        frog.x + frog.w > p.x &&
        frog.x < p.x + p.w;

      if (landed) {
        frog.y = p.y - frog.h;
        frog.vy = JUMP_VELOCITY;
      }
    }

    if (frog.y < H * 0.35 && frog.vy < 0) {
      const dy = -frog.vy;
      frog.y += dy;
      for (const p of platforms) p.y += dy;
      score += dy * 0.1;
    }

    while (platforms.some(p => p.y > H)) {
      const topY = Math.min(...platforms.map(p => p.y));
      const idx = platforms.findIndex(p => p.y > H);
      platforms[idx] = makePlatform(topY - PLATFORM_GAP_Y);
      score += 5;
    }

    if (frog.y > H + 10) {
      gameOver = true;
      best = Math.max(best, Math.floor(score));
      localStorage.setItem('frog_jump_best', String(best));
    }
  }

  function drawFrog() {
    ctx.fillStyle = '#22c55e';
    ctx.fillRect(frog.x, frog.y, frog.w, frog.h);

    ctx.fillStyle = '#0f172a';
    ctx.fillRect(frog.x + 7, frog.y + 10, 5, 5);
    ctx.fillRect(frog.x + 20, frog.y + 10, 5, 5);
  }

  function drawPlatforms() {
    ctx.fillStyle = '#94a3b8';
    for (const p of platforms) {
      ctx.fillRect(p.x, p.y, p.w, p.h);
    }
  }

  function drawHud() {
    ctx.fillStyle = '#e2e8f0';
    ctx.font = 'bold 20px system-ui';
    ctx.fillText(`Score: ${Math.floor(score)}`, 12, 28);
    ctx.font = '14px system-ui';
    ctx.fillText(`Best: ${best}`, 12, 50);

    if (gameOver) {
      ctx.fillStyle = 'rgba(0,0,0,.45)';
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#f8fafc';
      ctx.font = 'bold 34px system-ui';
      ctx.fillText('游戏结束', 125, 250);
      ctx.font = '18px system-ui';
      ctx.fillText('按 R 键重新开始', 125, 290);
    }
  }

  function render() {
    ctx.clearRect(0, 0, W, H);
    drawPlatforms();
    drawFrog();
    drawHud();
  }

  function loop() {
    update();
    render();
    requestAnimationFrame(loop);
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'a') keys.left = true;
    if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'd') keys.right = true;
    if (e.key.toLowerCase() === 'r' && gameOver) reset();
  });

  window.addEventListener('keyup', (e) => {
    if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'a') keys.left = false;
    if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'd') keys.right = false;
  });

  reset();
  loop();
})();
