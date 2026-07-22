/**
 * 星星类 - 用于创建闪烁的星星背景效果
 */
class Star {
    constructor(canvas) {
        this.canvas = canvas;
        this.reset();
    }
    
    /**
     * 重置星星位置和属性
     */
    reset() {
        this.x = Math.random() * this.canvas.width;
        this.y = Math.random() * this.canvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.alpha = Math.random() * 0.5 + 0.3;
        this.speed = Math.random() * 0.5 + 0.2;
        this.twinkleSpeed = Math.random() * 0.02 + 0.01;
        this.twinkleDirection = Math.random() > 0.5 ? 1 : -1;
    }
    
    /**
     * 更新星星状态（移动和闪烁）
     */
    update() {
        this.y -= this.speed;
        this.alpha += this.twinkleSpeed * this.twinkleDirection;
        
        if (this.alpha <= 0.2 || this.alpha >= 0.9) {
            this.twinkleDirection *= -1;
        }
        
        if (this.y < -10) {
            this.reset();
            this.y = this.canvas.height + 10;
        }
    }
    
    /**
     * 绘制星星
     * @param {CanvasRenderingContext2D} ctx - 画布上下文
     */
    draw(ctx) {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${this.alpha})`;
        ctx.fill();
    }
}

/**
 * 漂浮爱心类 - 用于创建从底部漂浮上升的爱心效果
 */
class FloatingHeart {
    constructor(canvas) {
        this.canvas = canvas;
        this.reset();
    }
    
    /**
     * 重置爱心位置和属性
     */
    reset() {
        this.x = Math.random() * this.canvas.width;
        this.y = this.canvas.height + 20;
        this.size = Math.random() * 20 + 10;
        this.speed = Math.random() * 1 + 0.5;
        this.rotation = Math.random() * Math.PI * 2;
        this.rotationSpeed = (Math.random() - 0.5) * 0.05;
        this.alpha = Math.random() * 0.5 + 0.3;
        this.wobbleAmplitude = Math.random() * 30 + 10;
        this.wobbleSpeed = Math.random() * 0.03 + 0.02;
        this.wobbleOffset = Math.random() * Math.PI * 2;
    }
    
    /**
     * 更新爱心状态（移动、旋转、摆动）
     * @param {number} time - 当前时间
     */
    update(time) {
        this.y -= this.speed;
        this.rotation += this.rotationSpeed;
        this.x += Math.sin(time * this.wobbleSpeed + this.wobbleOffset) * 0.5;
        
        if (this.y < -50) {
            this.reset();
        }
    }
    
    /**
     * 绘制爱心
     * @param {CanvasRenderingContext2D} ctx - 画布上下文
     */
    draw(ctx) {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        ctx.scale(this.size / 20, this.size / 20);
        ctx.globalAlpha = this.alpha;
        
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(20, -20, 40, 0, 0, 40);
        ctx.bezierCurveTo(-40, 0, -20, -20, 0, 0);
        ctx.fillStyle = '#ff6b6b';
        ctx.fill();
        
        ctx.restore();
    }
}

/**
 * 粒子类 - 用于创建点击爱心时的爆炸粒子效果
 */
class Particle {
    /**
     * 构造函数
     * @param {number} x - 初始X坐标
     * @param {number} y - 初始Y坐标
     * @param {string} color - 粒子颜色
     */
    constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.color = color;
        this.size = Math.random() * 5 + 2;
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 8 + 4;
        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed;
        this.life = 1;
        this.decay = Math.random() * 0.02 + 0.01;
    }
    
    /**
     * 更新粒子状态（移动、衰减）
     */
    update() {
        this.x += this.vx;
        this.y += this.vy;
        this.vy += 0.2;
        this.life -= this.decay;
    }
    
    /**
     * 绘制粒子
     * @param {CanvasRenderingContext2D} ctx - 画布上下文
     */
    draw(ctx) {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size * this.life, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.globalAlpha = this.life;
        ctx.fill();
        ctx.globalAlpha = 1;
    }
}

/**
 * 表白页面主类 - 管理所有动画和交互
 */
class LovePage {
    constructor() {
        // 获取画布元素
        this.starsCanvas = document.getElementById('starsCanvas');
        this.heartsCanvas = document.getElementById('heartsCanvas');
        this.starsCtx = this.starsCanvas.getContext('2d');
        this.heartsCtx = this.heartsCanvas.getContext('2d');
        
        // 获取页面元素
        this.mainHeart = document.getElementById('mainHeart');
        this.hiddenMessage = document.getElementById('hiddenMessage');
        this.musicBtn = document.getElementById('musicBtn');
        this.musicIcon = document.getElementById('musicIcon');
        
        // 初始化数组
        this.stars = [];
        this.floatingHearts = [];
        this.particles = [];
        this.time = 0;
        
        // 音乐播放状态
        this.isMusicPlaying = false;
        this.audio = null;
        
        // 初始化页面
        this.init();
    }
    
    /**
     * 初始化页面
     */
    init() {
        this.resize();
        window.addEventListener('resize', () => this.resize());
        
        this.createStars();
        this.createFloatingHearts();
        
        this.mainHeart.addEventListener('click', (e) => this.handleHeartClick(e));
        this.musicBtn.addEventListener('click', () => this.toggleMusic());
        
        this.animate();
        
        setTimeout(() => {
            this.autoPlayMusic();
        }, 1000);
    }
    
    /**
     * 调整画布尺寸
     */
    resize() {
        this.starsCanvas.width = window.innerWidth;
        this.starsCanvas.height = window.innerHeight;
        this.heartsCanvas.width = window.innerWidth;
        this.heartsCanvas.height = window.innerHeight;
        
        this.createStars();
        this.createFloatingHearts();
    }
    
    /**
     * 创建星星背景
     */
    createStars() {
        this.stars = [];
        const starCount = Math.floor((this.starsCanvas.width * this.starsCanvas.height) / 15000);
        for (let i = 0; i < starCount; i++) {
            this.stars.push(new Star(this.starsCanvas));
        }
    }
    
    /**
     * 创建漂浮爱心
     */
    createFloatingHearts() {
        this.floatingHearts = [];
        const heartCount = Math.floor(window.innerWidth / 100);
        for (let i = 0; i < heartCount; i++) {
            const heart = new FloatingHeart(this.heartsCanvas);
            heart.y = Math.random() * this.heartsCanvas.height;
            this.floatingHearts.push(heart);
        }
    }
    
    /**
     * 处理爱心点击事件（toggle显示/隐藏消息）
     * @param {MouseEvent} e - 鼠标事件
     */
    handleHeartClick(e) {
        const rect = this.mainHeart.getBoundingClientRect();
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;
        
        this.createParticles(x, y);
        
        if (this.hiddenMessage.classList.contains('show')) {
            this.hiddenMessage.classList.remove('show');
        } else {
            this.hiddenMessage.classList.add('show');
        }
    }
    
    /**
     * 创建爆炸粒子效果
     * @param {number} x - 爆炸中心点X坐标
     * @param {number} y - 爆炸中心点Y坐标
     */
    createParticles(x, y) {
        const colors = ['#ff6b6b', '#ff8e53', '#ffc0cb', '#ffd700'];
        for (let i = 0; i < 30; i++) {
            const color = colors[Math.floor(Math.random() * colors.length)];
            this.particles.push(new Particle(x, y, color));
        }
    }
    
    /**
     * 动画循环
     */
    animate() {
        this.time += 0.016;
        
        // 清空画布
        this.starsCtx.clearRect(0, 0, this.starsCanvas.width, this.starsCanvas.height);
        this.heartsCtx.clearRect(0, 0, this.heartsCanvas.width, this.heartsCanvas.height);
        
        // 更新和绘制星星
        this.stars.forEach(star => {
            star.update();
            star.draw(this.starsCtx);
        });
        
        // 更新和绘制漂浮爱心
        this.floatingHearts.forEach(heart => {
            heart.update(this.time);
            heart.draw(this.heartsCtx);
        });
        
        // 更新和绘制粒子（过滤掉生命周期结束的粒子）
        this.particles = this.particles.filter(p => p.life > 0);
        this.particles.forEach(p => {
            p.update();
            p.draw(this.heartsCtx);
        });
        
        // 继续下一帧动画
        requestAnimationFrame(() => this.animate());
    }
    
    /**
     * 切换音乐播放状态
     */
    async toggleMusic() {
        if (this.isMusicPlaying) {
            this.stopMusic();
        } else {
            await this.playMusic();
        }
    }
    
    /**
     * 播放背景音乐
     */
    async playMusic() {
        try {
            if (!this.audio) {
                // 使用轻柔的钢琴曲作为背景音乐
                this.audio = new Audio('https://assets.mixkit.co/music/preview/mixkit-romantic-piano-melody-2025.mp3');
                this.audio.loop = true;
                this.audio.volume = 0.3;
            }
            
            await this.audio.play();
            this.isMusicPlaying = true;
            this.musicBtn.classList.add('play');
            this.musicBtn.querySelector('.music-text').textContent = '暂停音乐';
        } catch (error) {
            console.log('音乐播放失败:', error);
        }
    }
    
    /**
     * 停止背景音乐
     */
    stopMusic() {
        if (this.audio) {
            this.audio.pause();
        }
        this.isMusicPlaying = false;
        this.musicBtn.classList.remove('play');
        this.musicBtn.querySelector('.music-text').textContent = '播放音乐';
    }
    
    /**
     * 尝试自动播放音乐（页面加载后）
     */
    autoPlayMusic() {
        this.playMusic().catch(() => {
            console.log('自动播放被阻止，等待用户交互');
        });
    }
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', () => {
    new LovePage();
});