// 工具数据
const tools = [
    {
        name: 'NeatChat',
        description: '智能AI对话助手，提供流畅的对话体验',
        url: 'https://neatchat-orpin.vercel.app/',
        icon: 'fa-comments',
        gradient: 'from-cyan-400 to-blue-500',
        tags: ['AI', '对话']
    },
    {
        name: 'Rename',
        description: '标准化文件重命名工具，批量处理更高效',
        url: 'https://rename.x-lj.net/',
        icon: 'fa-file-signature',
        gradient: 'from-blue-400 to-indigo-500',
        tags: ['文件', '工具']
    },
    {
        name: 'XID生成器',
        description: '生成六位数唯一标识符，简洁高效',
        url: 'https://xid.x-lj.net/',
        icon: 'fa-hashtag',
        gradient: 'from-indigo-400 to-purple-500',
        tags: ['生成器', '工具']
    },
    {
        name: '短链接',
        description: '快速生成短链接，便于分享和管理',
        url: 'https://x-lj.net/',
        icon: 'fa-link',
        gradient: 'from-purple-400 to-pink-500',
        tags: ['链接', '工具']
    },
    {
        name: '文字加密',
        description: '安全的文字加密解密工具，保护隐私',
        url: 'https://abracadabra.shawroger.com/',
        icon: 'fa-lock',
        gradient: 'from-pink-400 to-rose-500',
        tags: ['加密', '安全']
    },
    {
        name: 'AI提示词优化',
        description: '优化AI提示词，获得更好的AI响应',
        url: 'https://prompt.x-lj.net/',
        icon: 'fa-wand-magic-sparkles',
        gradient: 'from-rose-400 to-orange-500',
        tags: ['AI', '优化']
    },
    {
        name: 'Memo笔记',
        description: '轻量级笔记工具，随时记录灵感',
        url: 'https://m.x-lj.net/',
        icon: 'fa-note-sticky',
        gradient: 'from-orange-400 to-amber-500',
        tags: ['笔记', '效率']
    },
    {
        name: 'Blinko闪念',
        description: '快速捕捉闪念，永不遗失灵感',
        url: 'https://note.x-lj.net/',
        icon: 'fa-bolt',
        gradient: 'from-amber-400 to-yellow-500',
        tags: ['笔记', '灵感']
    },
    {
        name: '消息推送',
        description: '多渠道消息推送服务，及时通知',
        url: 'https://push.x-lj.net/',
        icon: 'fa-paper-plane',
        gradient: 'from-yellow-400 to-lime-500',
        tags: ['推送', '通知']
    },
    {
        name: 'n8n工作流',
        description: '自动化工作流平台，提升工作效率',
        url: 'https://n8n.x-lj.net/',
        icon: 'fa-diagram-project',
        gradient: 'from-lime-400 to-green-500',
        tags: ['自动化', '工作流']
    },
    {
        name: 'HTTPS部署',
        description: '自动化HTTPS证书部署工具',
        url: 'http://104.129.180.196:7001/#/login',
        icon: 'fa-shield-halved',
        gradient: 'from-green-400 to-emerald-500',
        tags: ['部署', '安全']
    },
    {
        name: '后台管理',
        description: '系统后台管理入口，统一管理平台',
        url: 'https://admin.shawroger.com:15194/5aa60aef71',
        icon: 'fa-gauge-high',
        gradient: 'from-emerald-400 to-teal-500',
        tags: ['管理', '系统']
    }
];

// 粒子动画
class ParticleAnimation {
    constructor() {
        this.canvas = document.getElementById('particleCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.particleCount = 80;
        this.connectionDistance = 150;
        this.mouse = { x: null, y: null, radius: 150 };
        
        this.init();
        this.animate();
        this.addEventListeners();
    }
    
    init() {
        this.resize();
        this.createParticles();
    }
    
    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }
    
    createParticles() {
        this.particles = [];
        for (let i = 0; i < this.particleCount; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                radius: Math.random() * 2 + 1
            });
        }
    }
    
    drawParticles() {
        this.particles.forEach(particle => {
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
            this.ctx.fillStyle = 'rgba(6, 182, 212, 0.5)';
            this.ctx.fill();
        });
    }
    
    updateParticles() {
        this.particles.forEach(particle => {
            particle.x += particle.vx;
            particle.y += particle.vy;
            
            // 边界检测
            if (particle.x < 0 || particle.x > this.canvas.width) particle.vx *= -1;
            if (particle.y < 0 || particle.y > this.canvas.height) particle.vy *= -1;
            
            // 鼠标交互
            if (this.mouse.x !== null && this.mouse.y !== null) {
                const dx = this.mouse.x - particle.x;
                const dy = this.mouse.y - particle.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < this.mouse.radius) {
                    const force = (this.mouse.radius - distance) / this.mouse.radius;
                    const angle = Math.atan2(dy, dx);
                    particle.vx -= Math.cos(angle) * force * 0.2;
                    particle.vy -= Math.sin(angle) * force * 0.2;
                }
            }
        });
    }
    
    connectParticles() {
        for (let i = 0; i < this.particles.length; i++) {
            for (let j = i + 1; j < this.particles.length; j++) {
                const dx = this.particles[i].x - this.particles[j].x;
                const dy = this.particles[i].y - this.particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < this.connectionDistance) {
                    const opacity = (1 - distance / this.connectionDistance) * 0.3;
                    this.ctx.beginPath();
                    this.ctx.strokeStyle = `rgba(6, 182, 212, ${opacity})`;
                    this.ctx.lineWidth = 1;
                    this.ctx.moveTo(this.particles[i].x, this.particles[i].y);
                    this.ctx.lineTo(this.particles[j].x, this.particles[j].y);
                    this.ctx.stroke();
                }
            }
        }
    }
    
    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.updateParticles();
        this.connectParticles();
        this.drawParticles();
        requestAnimationFrame(() => this.animate());
    }
    
    addEventListeners() {
        window.addEventListener('resize', () => {
            this.resize();
            this.createParticles();
        });
        
        window.addEventListener('mousemove', (e) => {
            this.mouse.x = e.x;
            this.mouse.y = e.y;
        });
        
        window.addEventListener('mouseleave', () => {
            this.mouse.x = null;
            this.mouse.y = null;
        });
    }
}

// 渲染工具卡片
function renderToolCards() {
    const grid = document.getElementById('toolsGrid');
    
    tools.forEach((tool, index) => {
        const card = document.createElement('div');
        card.className = 'tool-card';
        card.style.animationDelay = `${index * 0.1}s`;
        card.style.animation = 'fadeIn 0.6s ease-out both';
        
        card.innerHTML = `
            <div class="tool-icon bg-gradient-to-br ${tool.gradient} shadow-lg">
                <i class="fas ${tool.icon}"></i>
            </div>
            <h4 class="tool-title">${tool.name}</h4>
            <p class="tool-description">${tool.description}</p>
            <div class="flex flex-wrap">
                ${tool.tags.map(tag => `<span class="tool-tag">${tag}</span>`).join('')}
            </div>
        `;
        
        card.addEventListener('click', () => {
            window.open(tool.url, '_blank');
        });
        
        grid.appendChild(card);
    });
}

// 平滑滚动
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// 初始化
document.addEventListener('DOMContentLoaded', () => {
    new ParticleAnimation();
    renderToolCards();
    initSmoothScroll();
    
    // 添加滚动动画
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.stat-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.6s ease-out';
        observer.observe(card);
    });
});
