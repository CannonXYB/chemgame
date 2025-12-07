(function() {
    const canvas = document.getElementById('canvas');
    const ctx = canvas.getContext('2d');
    //获取画布上下文
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    //画布大小为视窗大小

    const particleNum = 100;    //粒子数
    const lineDistance = 120;   //粒子线条数
    const colorRGB = '254, 250, 224';
    let particles = [];
    let interactionParticle = null;     //鼠标粒子
    class Particle {
        constructor(x, y, velocityX, velocityY, size, color) { //创建粒子大小
            this.x = x;
            this.y = y;
            this.velocityX = velocityX;
            this.velocityY = velocityY;
            this.size = size;
            this.color = color;
        }
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.fill();
        }
        update() {  //粒子到边缘反弹
            if (this.x > canvas.width || this.x < 0) {
                this.velocityX *= -1;
            }
            if (this.y > canvas.height || this.y < 0) {
                this.velocityY *= -1;
            }
            this.x += this.velocityX;
            this.y += this.velocityY;
            this.draw();
        }
    }
    
    function getRandomArbitrary(min, max) {
        return Math.random() * (max - min) + min;
    }

    function createParticles() {
        for (let i = 0; i < particleNum; i++) {
            let size = getRandomArbitrary(1, 3);
            let x = Math.random() * canvas.width;
            let y = Math.random() * canvas.height;
            let velocityX = getRandomArbitrary(-2, 2);
            let velocityY = getRandomArbitrary(-2, 2);
            let color = `rgba(${colorRGB}, ${1 - size / 3})`;
            particles.push(new Particle(x, y, velocityX, velocityX, size, color));
        }
    }
    
    function animate() {
        requestAnimationFrame(animate);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(particle => particle.update());
        connect();
    }

    function connect() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const p1 = particles[i];
                const p2 = particles[j]
                let distance = Math.sqrt(Math.pow(p1.x - p2.x, 2) + Math.pow(p1.y - p2.y, 2));
                if (distance < lineDistance) {
                    ctx.strokeStyle = `rgba(${colorRGB}, ${1 - distance / lineDistance})`;
                    ctx.beginPath();
                    ctx.lineWidth = .8;
                    ctx.moveTo(p1.x, p1.y);
                    ctx.lineTo(p2.x, p2.y);
                    ctx.stroke();
                }
            }
        }
    }
    
    function bindEvents() {
        canvas.addEventListener('mouseout', e => {
            interactionParticle.x = null;
            interactionParticle.y = null;
        });
        canvas.addEventListener('mouseover', e => {
            if (!interactionParticle) {
                interactionParticle = new Particle(e.x, e.y, 0, 0, 2, `rgba(${colorRGB}, 1)`);
                particles.push(interactionParticle);
            }
        });
        canvas.addEventListener('mousemove', e => {
            interactionParticle.x = e.x ;
            interactionParticle.y = e.y ;
        });
    }

    // bindEvents();
    createParticles();
    animate();
}());