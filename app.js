const CONSTELLATION_COLORS = [
    '#ff6b6b', '#4ecdc4', '#ffe66d', '#95e1d3', '#f38181',
    '#aa96da', '#fcbad3', '#a8d8ea', '#ffd93d', '#6bcb77',
    '#4d96ff', '#ff9e6b'
];

const CONSTELLATIONS = [
    {
        id: 'aries',
        name: '白羊座',
        latinName: 'Aries',
        description: '黄道第一宫，象征勇敢和新的开始。主要亮星构成羊头形状。',
        stars: [
            { name: 'α Ari', ra: 2.017, dec: 23.45, magnitude: 2.01, chineseName: '娄宿三' },
            { name: 'β Ari', ra: 1.875, dec: 20.69, magnitude: 2.64, chineseName: '娄宿一' },
            { name: 'γ Ari', ra: 1.933, dec: 19.52, magnitude: 3.86, chineseName: '娄宿二' },
            { name: 'δ Ari', ra: 3.010, dec: 19.78, magnitude: 4.35, chineseName: '昴宿增十二' }
        ],
        lines: [[0, 1], [1, 2], [0, 3]]
    },
    {
        id: 'taurus',
        name: '金牛座',
        latinName: 'Taurus',
        description: '黄道第二宫，包含红巨星毕宿五，是冬季星空中最醒目的星座之一。',
        stars: [
            { name: 'α Tau', ra: 4.422, dec: 16.51, magnitude: 0.85, chineseName: '毕宿五' },
            { name: 'β Tau', ra: 5.425, dec: 28.60, magnitude: 1.65, chineseName: '五车五' },
            { name: 'γ Tau', ra: 4.249, dec: 15.61, magnitude: 3.65, chineseName: '毕宿四' },
            { name: 'δ Tau', ra: 4.283, dec: 17.69, magnitude: 3.77, chineseName: '毕宿三' },
            { name: 'ε Tau', ra: 4.462, dec: 19.17, magnitude: 3.53, chineseName: '毕宿一' },
            { name: 'ζ Tau', ra: 5.604, dec: 21.13, magnitude: 3.00, chineseName: '天关' }
        ],
        lines: [[0, 2], [2, 3], [3, 0], [0, 4], [4, 5], [1, 5]]
    },
    {
        id: 'gemini',
        name: '双子座',
        latinName: 'Gemini',
        description: '黄道第三宫，以两颗亮星北河二和北河三代表孪生兄弟。',
        stars: [
            { name: 'α Gem', ra: 7.656, dec: 31.89, magnitude: 1.98, chineseName: '北河二' },
            { name: 'β Gem', ra: 7.756, dec: 28.03, magnitude: 1.14, chineseName: '北河三' },
            { name: 'γ Gem', ra: 6.566, dec: 16.40, magnitude: 1.93, chineseName: '井宿三' },
            { name: 'δ Gem', ra: 7.330, dec: 21.97, magnitude: 3.53, chineseName: '井宿一' },
            { name: 'ε Gem', ra: 6.842, dec: 25.13, magnitude: 3.06, chineseName: '井宿五' },
            { name: 'ζ Gem', ra: 7.178, dec: 20.57, magnitude: 4.01, chineseName: '井宿七' }
        ],
        lines: [[0, 1], [0, 4], [1, 3], [4, 2], [3, 5], [2, 5]]
    },
    {
        id: 'cancer',
        name: '巨蟹座',
        latinName: 'Cancer',
        description: '黄道第四宫，是黄道十二星座中最暗的一个，包含著名的蜂巢星团。',
        stars: [
            { name: 'β Cnc', ra: 8.329, dec: 9.18, magnitude: 3.53, chineseName: '鬼宿三' },
            { name: 'δ Cnc', ra: 8.658, dec: 18.13, magnitude: 3.94, chineseName: '鬼宿四' },
            { name: 'α Cnc', ra: 8.990, dec: 11.87, magnitude: 4.26, chineseName: '柳宿增三' },
            { name: 'ι Cnc', ra: 8.764, dec: 28.72, magnitude: 4.03, chineseName: '水位四' }
        ],
        lines: [[0, 1], [1, 2], [0, 2], [1, 3]]
    },
    {
        id: 'leo',
        name: '狮子座',
        latinName: 'Leo',
        description: '黄道第五宫，春季星空中最壮观的星座，蓝白色亮星轩辕十四是其代表。',
        stars: [
            { name: 'α Leo', ra: 10.140, dec: 11.97, magnitude: 1.35, chineseName: '轩辕十四' },
            { name: 'β Leo', ra: 11.942, dec: 14.57, magnitude: 2.14, chineseName: '五帝座一' },
            { name: 'γ Leo', ra: 10.643, dec: 19.83, magnitude: 2.47, chineseName: '轩辕十二' },
            { name: 'δ Leo', ra: 11.336, dec: 20.52, magnitude: 2.56, chineseName: '轩辕十三' },
            { name: 'ε Leo', ra: 9.791, dec: 23.77, magnitude: 2.98, chineseName: '轩辕九' },
            { name: 'ζ Leo', ra: 10.385, dec: 23.46, magnitude: 3.43, chineseName: '轩辕十一' }
        ],
        lines: [[0, 5], [5, 4], [4, 2], [2, 5], [2, 3], [3, 0], [0, 1], [3, 1]]
    },
    {
        id: 'virgo',
        name: '室女座',
        latinName: 'Virgo',
        description: '黄道第六宫，是全天面积第二大的星座，角宿一是其最亮星。',
        stars: [
            { name: 'α Vir', ra: 13.420, dec: -11.16, magnitude: 0.98, chineseName: '角宿一' },
            { name: 'β Vir', ra: 12.129, dec: 1.46, magnitude: 3.59, chineseName: '角宿二' },
            { name: 'γ Vir', ra: 12.433, dec: -0.68, magnitude: 3.48, chineseName: '东上相' },
            { name: 'δ Vir', ra: 12.752, dec: 3.40, magnitude: 3.39, chineseName: '太微左垣三' },
            { name: 'ε Vir', ra: 13.149, dec: 10.43, magnitude: 2.85, chineseName: '东次将' }
        ],
        lines: [[0, 2], [2, 1], [2, 3], [3, 4], [4, 0]]
    },
    {
        id: 'libra',
        name: '天秤座',
        latinName: 'Libra',
        description: '黄道第七宫，象征平衡与公正，是唯一代表非生命物体的黄道星座。',
        stars: [
            { name: 'α Lib', ra: 14.731, dec: -16.04, magnitude: 2.75, chineseName: '氐宿一' },
            { name: 'β Lib', ra: 15.299, dec: -9.39, magnitude: 2.61, chineseName: '氐宿四' },
            { name: 'γ Lib', ra: 15.129, dec: -14.86, magnitude: 3.91, chineseName: '氐宿三' },
            { name: 'δ Lib', ra: 15.026, dec: -8.64, magnitude: 4.92, chineseName: '氐宿二' }
        ],
        lines: [[0, 2], [2, 1], [1, 3], [3, 0]]
    },
    {
        id: 'scorpius',
        name: '天蝎座',
        latinName: 'Scorpius',
        description: '黄道第八宫，夏季星空中最壮观的星座之一，红超巨星心宿二是其心脏。',
        stars: [
            { name: 'α Sco', ra: 16.490, dec: -26.43, magnitude: 0.96, chineseName: '心宿二' },
            { name: 'β Sco', ra: 16.055, dec: -19.52, magnitude: 2.56, chineseName: '尾宿一' },
            { name: 'δ Sco', ra: 16.003, dec: -22.62, magnitude: 2.32, chineseName: '房宿三' },
            { name: 'ε Sco', ra: 16.705, dec: -34.20, magnitude: 2.29, chineseName: '尾宿八' },
            { name: 'κ Sco', ra: 17.634, dec: -39.03, magnitude: 2.41, chineseName: '尾宿七' },
            { name: 'λ Sco', ra: 17.567, dec: -37.11, magnitude: 1.63, chineseName: '尾宿八' },
            { name: 'θ Sco', ra: 17.304, dec: -42.99, magnitude: 1.87, chineseName: '尾宿五' }
        ],
        lines: [[2, 0], [0, 3], [3, 5], [5, 4], [4, 6], [1, 2]]
    },
    {
        id: 'sagittarius',
        name: '人马座',
        latinName: 'Sagittarius',
        description: '黄道第九宫，位于银河最亮的区域，银河系中心就在这个方向。',
        stars: [
            { name: 'ε Sgr', ra: 18.365, dec: -34.39, magnitude: 1.85, chineseName: '箕宿三' },
            { name: 'σ Sgr', ra: 18.557, dec: -26.30, magnitude: 2.05, chineseName: '斗宿四' },
            { name: 'ζ Sgr', ra: 19.128, dec: -29.83, magnitude: 2.63, chineseName: '斗宿六' },
            { name: 'φ Sgr', ra: 18.581, dec: -26.90, magnitude: 3.17, chineseName: '斗宿二' },
            { name: 'τ Sgr', ra: 19.071, dec: -27.42, magnitude: 3.32, chineseName: '斗宿五' },
            { name: 'λ Sgr', ra: 18.331, dec: -25.42, magnitude: 2.81, chineseName: '斗宿一' },
            { name: 'μ Sgr', ra: 18.636, dec: -21.05, magnitude: 3.86, chineseName: '建宿一' }
        ],
        lines: [[5, 1], [1, 3], [3, 4], [4, 2], [1, 0], [0, 6], [0, 2]]
    },
    {
        id: 'capricornus',
        name: '摩羯座',
        latinName: 'Capricornus',
        description: '黄道第十宫，象征山羊，是秋季星空中的代表星座之一。',
        stars: [
            { name: 'α Cap', ra: 20.481, dec: -12.76, magnitude: 3.58, chineseName: '牛宿二' },
            { name: 'β Cap', ra: 20.747, dec: -14.75, magnitude: 3.05, chineseName: '牛宿一' },
            { name: 'γ Cap', ra: 21.081, dec: -16.73, magnitude: 3.69, chineseName: '女宿一' },
            { name: 'δ Cap', ra: 21.787, dec: -16.01, magnitude: 2.85, chineseName: '垒壁阵四' },
            { name: 'ε Cap', ra: 20.978, dec: -19.10, magnitude: 4.52, chineseName: '牛宿六' }
        ],
        lines: [[0, 1], [1, 2], [2, 4], [2, 3], [4, 3]]
    },
    {
        id: 'aquarius',
        name: '水瓶座',
        latinName: 'Aquarius',
        description: '黄道第十一宫，象征持瓶倒水的人，是秋季星空的重要星座。',
        stars: [
            { name: 'α Aqr', ra: 22.521, dec: -0.02, magnitude: 2.95, chineseName: '危宿一' },
            { name: 'β Aqr', ra: 21.953, dec: -5.57, magnitude: 2.89, chineseName: '虚宿一' },
            { name: 'γ Aqr', ra: 22.849, dec: -13.04, magnitude: 3.84, chineseName: '坟墓一' },
            { name: 'δ Aqr', ra: 22.675, dec: -15.81, magnitude: 3.27, chineseName: '羽林军二十六' },
            { name: 'ε Aqr', ra: 21.764, dec: -9.30, magnitude: 3.78, chineseName: '女宿一' },
            { name: 'ζ Aqr', ra: 22.283, dec: -0.38, magnitude: 3.66, chineseName: '危宿二' }
        ],
        lines: [[5, 0], [0, 1], [1, 4], [4, 2], [2, 3], [1, 2]]
    },
    {
        id: 'pisces',
        name: '双鱼座',
        latinName: 'Pisces',
        description: '黄道第十二宫，象征两条鱼，是连接新旧年份的星座。',
        stars: [
            { name: 'α Psc', ra: 2.079, dec: 2.41, magnitude: 3.82, chineseName: '外屏七' },
            { name: 'β Psc', ra: 23.568, dec: 3.26, magnitude: 4.53, chineseName: '霹雳五' },
            { name: 'γ Psc', ra: 23.179, dec: 15.44, magnitude: 3.70, chineseName: '外屏一' },
            { name: 'δ Psc', ra: 23.492, dec: 7.53, magnitude: 4.44, chineseName: '外屏三' },
            { name: 'ε Psc', ra: 1.599, dec: 9.54, magnitude: 4.28, chineseName: '外屏五' },
            { name: 'η Psc', ra: 0.525, dec: 15.21, magnitude: 3.63, chineseName: '奎宿九' }
        ],
        lines: [[1, 2], [2, 3], [3, 0], [0, 4], [4, 5]]
    }
];

const canvas = document.getElementById('skyCanvas');
const ctx = canvas.getContext('2d');
const tooltip = document.getElementById('tooltip');
const constellationList = document.getElementById('constellationList');
const selectedInfo = document.getElementById('selectedInfo');
const showAllLinesCheckbox = document.getElementById('showAllLines');
const showStarNamesCheckbox = document.getElementById('showStarNames');

let selectedConstellation = null;
let showAllLines = false;
let showStarNames = true;
let hoveredStar = null;
let starsWithPositions = [];
let animationFrame = 0;

function initCanvas() {
    const container = canvas.parentElement;
    canvas.width = container.clientWidth;
    canvas.height = container.clientHeight;
    calculateStarPositions();
}

function raDecToXY(ra, dec) {
    const padding = 60;
    const width = canvas.width - padding * 2;
    const height = canvas.height - padding * 2;
    
    const x = padding + (ra / 24) * width;
    const y = padding + ((90 - dec) / 180) * height;
    
    return { x, y };
}

function calculateStarPositions() {
    starsWithPositions = [];
    CONSTELLATIONS.forEach(constellation => {
        constellation.stars.forEach(star => {
            const pos = raDecToXY(star.ra, star.dec);
            starsWithPositions.push({
                ...star,
                x: pos.x,
                y: pos.y,
                constellationId: constellation.id,
                constellationName: constellation.name
            });
        });
    });
}

function magnitudeToSize(magnitude) {
    const maxSize = 8;
    const minSize = 1.5;
    const normalizedMag = Math.min(Math.max(magnitude, 0), 6);
    return maxSize - (normalizedMag / 6) * (maxSize - minSize);
}

function drawBackground() {
    const gradient = ctx.createRadialGradient(
        canvas.width / 2, canvas.height / 2, 0,
        canvas.width / 2, canvas.height / 2, Math.max(canvas.width, canvas.height) / 1.5
    );
    gradient.addColorStop(0, '#0f0f3d');
    gradient.addColorStop(0.5, '#0a0a2e');
    gradient.addColorStop(1, '#05051a');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
    for (let i = 0; i < 200; i++) {
        const x = (Math.sin(i * 127.1) * 0.5 + 0.5) * canvas.width;
        const y = (Math.cos(i * 311.7) * 0.5 + 0.5) * canvas.height;
        const size = Math.random() * 1.5 + 0.5;
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function drawStars() {
    const time = Date.now() * 0.002;
    
    starsWithPositions.forEach(star => {
        const size = magnitudeToSize(star.magnitude);
        const isHighlighted = selectedConstellation && star.constellationId === selectedConstellation.id;
        const isHovered = hoveredStar && hoveredStar.name === star.name;
        
        const flicker = 0.9 + Math.sin(time + star.ra * 10) * 0.1;
        
        ctx.save();
        
        if (isHighlighted || isHovered) {
            const constellationColor = getConstellationColor(star.constellationId);
            const glowSize = size * 3;
            const glow = ctx.createRadialGradient(star.x, star.y, 0, star.x, star.y, glowSize);
            glow.addColorStop(0, hexToRgba(constellationColor, 0.4));
            glow.addColorStop(1, hexToRgba(constellationColor, 0));
            ctx.fillStyle = glow;
            ctx.beginPath();
            ctx.arc(star.x, star.y, glowSize, 0, Math.PI * 2);
            ctx.fill();
            
            ctx.fillStyle = constellationColor;
        } else {
            ctx.fillStyle = `rgba(255, 255, 255, ${flicker})`;
        }
        
        ctx.beginPath();
        ctx.arc(star.x, star.y, size * (isHovered ? 1.3 : 1), 0, Math.PI * 2);
        ctx.fill();
        
        ctx.restore();
    });
}

function getConstellationColor(constellationId) {
    const index = CONSTELLATIONS.findIndex(c => c.id === constellationId);
    return CONSTELLATION_COLORS[index % CONSTELLATION_COLORS.length];
}

function hexToRgba(hex, alpha) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function drawLineWithWrapping(pos1, pos2, color, lineWidth) {
    const padding = 60;
    const width = canvas.width - padding * 2;
    
    const ra1 = ((pos1.x - padding) / width) * 24;
    const ra2 = ((pos2.x - padding) / width) * 24;
    
    let raDiff = Math.abs(ra1 - ra2);
    if (raDiff > 12) {
        const xLeft = padding;
        const xRight = canvas.width - padding;
        
        ctx.beginPath();
        ctx.moveTo(pos1.x, pos1.y);
        if (pos1.x > pos2.x) {
            ctx.lineTo(xRight, pos1.y);
            ctx.moveTo(xLeft, pos2.y);
            ctx.lineTo(pos2.x, pos2.y);
        } else {
            ctx.lineTo(xLeft, pos1.y);
            ctx.moveTo(xRight, pos2.y);
            ctx.lineTo(pos2.x, pos2.y);
        }
        ctx.strokeStyle = color;
        ctx.lineWidth = lineWidth;
        ctx.stroke();
    } else {
        ctx.beginPath();
        ctx.moveTo(pos1.x, pos1.y);
        ctx.lineTo(pos2.x, pos2.y);
        ctx.strokeStyle = color;
        ctx.lineWidth = lineWidth;
        ctx.stroke();
    }
}

function drawConstellationLines() {
    const constellationsToDraw = showAllLines ? CONSTELLATIONS : (selectedConstellation ? [selectedConstellation] : []);
    
    constellationsToDraw.forEach(constellation => {
        const isSelected = selectedConstellation && selectedConstellation.id === constellation.id;
        const alpha = isSelected ? 1 : 0.3;
        const color = getConstellationColor(constellation.id);
        
        ctx.save();
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        const lineWidth = isSelected ? 2 : 1;
        
        constellation.lines.forEach(line => {
            const star1 = constellation.stars[line[0]];
            const star2 = constellation.stars[line[1]];
            
            if (star1 && star2) {
                const pos1 = starsWithPositions.find(s => s.name === star1.name);
                const pos2 = starsWithPositions.find(s => s.name === star2.name);
                
                if (pos1 && pos2) {
                    const strokeColor = hexToRgba(color, alpha);
                    drawLineWithWrapping(pos1, pos2, strokeColor, lineWidth);
                }
            }
        });
        
        ctx.restore();
    });
}

function drawConstellationLabels() {
    if (selectedConstellation) {
        const stars = starsWithPositions.filter(s => s.constellationId === selectedConstellation.id);
        if (stars.length > 0) {
            const centerX = stars.reduce((sum, s) => sum + s.x, 0) / stars.length;
            const centerY = stars.reduce((sum, s) => sum + s.y, 0) / stars.length;
            const constellationColor = getConstellationColor(selectedConstellation.id);
            
            ctx.save();
            ctx.font = 'bold 16px "Segoe UI", sans-serif';
            ctx.fillStyle = hexToRgba(constellationColor, 0.9);
            ctx.textAlign = 'center';
            ctx.fillText(selectedConstellation.name, centerX, centerY - 30);
            ctx.font = 'italic 12px "Segoe UI", sans-serif';
            ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
            ctx.fillText(selectedConstellation.latinName, centerX, centerY - 14);
            ctx.restore();
        }
    }
}

function render() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawBackground();
    drawConstellationLines();
    drawStars();
    drawConstellationLabels();
    animationFrame = requestAnimationFrame(render);
}

function buildConstellationList() {
    CONSTELLATIONS.forEach(constellation => {
        const item = document.createElement('div');
        item.className = 'constellation-item';
        item.dataset.id = constellation.id;
        item.innerHTML = `
            <div class="constellation-name">${constellation.name}</div>
            <div class="constellation-latin">${constellation.latinName}</div>
        `;
        item.addEventListener('click', () => selectConstellation(constellation));
        constellationList.appendChild(item);
    });
}

function selectConstellation(constellation) {
    document.querySelectorAll('.constellation-item').forEach(item => {
        item.classList.remove('active');
        item.style.background = '';
        item.style.borderColor = '';
        item.style.boxShadow = '';
    });
    
    if (selectedConstellation && selectedConstellation.id === constellation.id) {
        selectedConstellation = null;
        selectedInfo.innerHTML = '<p class="hint">点击左侧星座名称开始学习</p>';
    } else {
        selectedConstellation = constellation;
        const activeItem = document.querySelector(`[data-id="${constellation.id}"]`);
        const color = getConstellationColor(constellation.id);
        activeItem.classList.add('active');
        activeItem.style.background = `linear-gradient(135deg, ${hexToRgba(color, 0.2)}, ${hexToRgba('#7b68ee', 0.2)})`;
        activeItem.style.borderColor = hexToRgba(color, 0.6);
        activeItem.style.boxShadow = `0 0 20px ${hexToRgba(color, 0.2)}`;
        selectedInfo.innerHTML = `
            <div class="constellation-title" style="color: ${color}">${constellation.name}</div>
            <div class="constellation-desc">${constellation.description}</div>
        `;
    }
}

function updateTooltip() {
    if (hoveredStar && showStarNames) {
        const color = getConstellationColor(hoveredStar.constellationId);
        const rgbaColor = hexToRgba(color, 0.5);
        tooltip.innerHTML = `
            <div class="star-name" style="color: ${color}">${hoveredStar.name}</div>
            <div class="star-detail">${hoveredStar.chineseName || ''}</div>
            <div class="star-detail">视星等: ${hoveredStar.magnitude.toFixed(2)}</div>
            <div class="star-detail">所属: ${hoveredStar.constellationName}</div>
        `;
        tooltip.style.left = `${hoveredStar.x - tooltip.offsetWidth / 2}px`;
        tooltip.style.top = `${hoveredStar.y + 20}px`;
        tooltip.style.borderColor = rgbaColor;
        tooltip.style.setProperty('--tooltip-color', rgbaColor);
        tooltip.classList.add('visible');
    } else {
        tooltip.classList.remove('visible');
    }
}

canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    let foundStar = null;
    for (const star of starsWithPositions) {
        const dx = mouseX - star.x;
        if (Math.abs(dx) > 20) continue;
        const dy = mouseY - star.y;
        if (Math.abs(dy) > 20) continue;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const hitRadius = Math.max(magnitudeToSize(star.magnitude) + 5, 12);
        
        if (distance < hitRadius) {
            foundStar = star;
            break;
        }
    }
    
    hoveredStar = foundStar;
    updateTooltip();
});

canvas.addEventListener('mouseleave', () => {
    hoveredStar = null;
    tooltip.classList.remove('visible');
});

showAllLinesCheckbox.addEventListener('change', (e) => {
    showAllLines = e.target.checked;
});

showStarNamesCheckbox.addEventListener('change', (e) => {
    showStarNames = e.target.checked;
    if (!showStarNames) {
        tooltip.classList.remove('visible');
    }
});

window.addEventListener('resize', () => {
    initCanvas();
});

function init() {
    initCanvas();
    buildConstellationList();
    render();
}

init();
