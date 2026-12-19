const $ = id => document.getElementById(id);

const reduced = matchMedia(
    '(prefers-reduced-motion: reduce)'
).matches;

// ==========================
// GALAXY BACKGROUND
// ==========================

const sky = $('sky');
const s = sky.getContext('2d');

let W, H;
let stars = [];
let meteors = [];
let clouds = [];

function resizeSky() {
    W = innerWidth;
    H = innerHeight;

    const d = Math.min(devicePixelRatio || 1, 2);

    sky.width = W * d;
    sky.height = H * d;

    s.setTransform(d, 0, 0, d, 0, 0);

    stars = Array.from({ length: 220 }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 1.7 + 0.3,
        speed: Math.random() * 0.3 + 0.05,
        phase: Math.random() * Math.PI * 2,
        color: [
            '#ffffff',
            '#ffb8df',
            '#c8b5ff',
            '#a9d8ff'
        ][Math.floor(Math.random() * 4)]
    }));

    clouds = Array.from({ length: 18 }, (_, i) => ({
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 180 + 100,
        phase: i * 0.7,
        color: [
            '130,45,200',
            '230,45,120',
            '45,70,180'
        ][i % 3]
    }));

    meteors = [];
}

function drawGalaxy(t) {
    s.clearRect(0, 0, W, H);

    // Langit galaksi
    const bg = s.createLinearGradient(0, 0, W, H);

    bg.addColorStop(0, '#080515');
    bg.addColorStop(0.35, '#180d32');
    bg.addColorStop(0.65, '#261039');
    bg.addColorStop(1, '#08091e');

    s.fillStyle = bg;
    s.fillRect(0, 0, W, H);

    // Nebula berwarna
    for (const cloud of clouds) {
        const x = cloud.x +
            Math.sin(t * 0.00015 + cloud.phase) * 35;

        const y = cloud.y +
            Math.cos(t * 0.0002 + cloud.phase) * 25;

        const glow = s.createRadialGradient(
            x, y, 0,
            x, y, cloud.r
        );

        glow.addColorStop(
            0, `rgba(${cloud.color},0.17)`
        );

        glow.addColorStop(
            0.5, `rgba(${cloud.color},0.07)`
        );

        glow.addColorStop(
            1, `rgba(${cloud.color},0)`
        );

        s.fillStyle = glow;

        s.fillRect(
            x - cloud.r,
            y - cloud.r,
            cloud.r * 2,
            cloud.r * 2
        );
    }

    // Bintang bergerak
    for (const star of stars) {
        if (!reduced) {
            star.y -= star.speed * 0.25;

            if (star.y < -5) {
                star.y = H + 5;
            }
        }

        const alpha = 0.55 +
            Math.sin(t * 0.0015 + star.phase) * 0.4;

        s.globalAlpha = alpha;
        s.fillStyle = star.color;

        s.beginPath();
        s.arc(
            star.x,
            star.y,
            star.r,
            0,
            Math.PI * 2
        );

        s.fill();

        // Kilauan bintang besar
        if (star.r > 1.5) {
            s.strokeStyle = star.color;
            s.lineWidth = 0.6;

            s.beginPath();

            s.moveTo(
                star.x - star.r * 3,
                star.y
            );

            s.lineTo(
                star.x + star.r * 3,
                star.y
            );

            s.moveTo(
                star.x,
                star.y - star.r * 3
            );

            s.lineTo(
                star.x,
                star.y + star.r * 3
            );

            s.stroke();
        }
    }

    s.globalAlpha = 1;

    // Bintang jatuh
    if (!reduced && Math.random() < 0.009) {
        meteors.push({
            x: Math.random() * W,
            y: Math.random() * H * 0.5,
            life: 1
        });
    }

    for (const m of meteors) {
        const tail = s.createLinearGradient(
            m.x - 100,
            m.y - 45,
            m.x,
            m.y
        );

        tail.addColorStop(0, 'transparent');
        tail.addColorStop(
            1,
            `rgba(255,220,250,${m.life})`
        );

        s.strokeStyle = tail;
        s.lineWidth = 2;

        s.beginPath();
        s.moveTo(m.x - 100, m.y - 45);
        s.lineTo(m.x, m.y);
        s.stroke();

        m.x += 7;
        m.y += 3;
        m.life -= 0.018;
    }

    meteors = meteors.filter(m => m.life > 0);

    requestAnimationFrame(drawGalaxy);
}

resizeSky();

addEventListener('resize', resizeSky);

requestAnimationFrame(drawGalaxy);

// ==========================
// BOUQUET ART
// ==========================

const art = document.createElement('canvas');

art.width = 500;
art.height = 500;

const c = art.getContext('2d', {
    willReadFrequently: true
});

function polygon(points, color) {
    c.fillStyle = color;
    c.beginPath();

    points.forEach(([x, y], i) => {
        i ? c.lineTo(x, y) : c.moveTo(x, y);
    });

    c.closePath();
    c.fill();
}

function line(x, y, xx, yy, color, width) {
    c.strokeStyle = color;
    c.lineWidth = width;
    c.lineCap = 'round';

    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(xx, yy);
    c.stroke();
}

function leaf(x, y, angle, size) {
    c.save();

    c.translate(x, y);
    c.rotate(angle);

    c.fillStyle = '#377b55';

    c.beginPath();
    c.moveTo(0, 0);

    c.quadraticCurveTo(
        size * 0.2, -size * 0.7,
        size, 0
    );

    c.quadraticCurveTo(
        size * 0.4, size * 0.3,
        0, 0
    );

    c.fill();
    c.restore();
}

// ==========================
// POSISI MAWAR
// ==========================

const flowers = [
    [145, 145, 47],
    [245, 105, 51],
    [345, 145, 48],
    [105, 215, 40],
    [205, 205, 50],
    [300, 200, 52],
    [390, 220, 38],
    [250, 270, 43]
];

// Batang dan daun
for (const [x, y] of flowers) {
    line(x, y, 250, 423, '#39734c', 6);

    leaf(x + 12, y + 65, -0.4, 42);
    leaf(x - 10, y + 85, 2.8, 38);
}

// Bungkus buket
polygon([
    [76,245], [222,301],
    [251,430], [153,348]
], '#a84768');

polygon([
    [425,240], [281,305],
    [251,430], [354,350]
], '#e57e99');

polygon([
    [116,277], [248,335],
    [251,430], [190,371]
], '#d45d80');

polygon([
    [390,275], [248,335],
    [251,430], [320,369]
], '#f4a4b9');

line(251, 421, 251, 463, '#418357', 9);

// Pita
line(226, 410, 274, 410, '#ffced9', 9);

polygon([
    [250,410], [212,392], [214,417]
], '#ffb0c4');

polygon([
    [250,410], [288,392], [286,417]
], '#ffb0c4');

line(246, 414, 232, 442, '#ff9bb5', 5);
line(255, 414, 271, 441, '#ff9bb5', 5);

// ==========================
// ASCII CONVERSION
// ==========================

const glyphs = '.:+*#%';

function getCells() {
    const pixels = c.getImageData(
        0, 0, 500, 500
    ).data;

    const result = [];

    for (let y = 4; y < 500; y += 6) {
        for (let x = 3; x < 500; x += 5) {
            const i = (y * 500 + x) * 4;

            if (pixels[i + 3] > 120) {
                result.push({
                    x,
                    y,
                    color: `rgb(
                        ${pixels[i]},
                        ${pixels[i + 1]},
                        ${pixels[i + 2]}
                    )`,
                    glyph: glyphs[
                        (x * 7 + y * 3) %
                        glyphs.length
                    ]
                });
            }
        }
    }

    return result;
}

const stemCells = getCells();

// ==========================
// MAWAR DAN KELOPAK
// ==========================

function roseLayer(r, layer, seed) {
    const shades = [
        '#62091f',
        '#8c0b2b',
        '#b90d36',
        '#e52249',
        '#ff4766'
    ];

    const count = 7 - layer;
    const rad = r * (1 - layer * 0.21);

    for (let j = 0; j < count; j++) {
        c.save();

        c.rotate(
            j * Math.PI * 2 / count
            + layer * 0.55 + seed
        );

        c.beginPath();
        c.moveTo(0, rad * 0.35);

        c.bezierCurveTo(
            -rad * 0.8, rad * 0.1,
            -rad * 0.8, -rad * 0.8,
            0, -rad
        );

        c.bezierCurveTo(
            rad * 0.7, -rad * 0.85,
            rad * 0.75, rad * 0.1,
            0, rad * 0.35
        );

        c.fillStyle = shades[layer + 1];
        c.fill();

        c.strokeStyle = shades[layer];
        c.lineWidth = 2;
        c.stroke();

        c.restore();
    }
}

// Simpan setiap lapisan kelopak
// supaya bisa dianimasikan terpisah
const roseSprites = flowers.map(([x, y, r]) => {
    const layers = [];

    for (let layer = 0; layer < 4; layer++) {
        c.clearRect(0, 0, 500, 500);

        c.save();
        c.translate(x, y);

        roseLayer(r, layer, x * 0.01);

        c.restore();

        layers.push(getCells());
    }

    return { x, y, r, layers };
});

// ==========================
// CANVAS BUKET
// ==========================

const canvas = $('bouquet');
const ctx = canvas.getContext('2d');

canvas.width = 1000;
canvas.height = 1000;

ctx.scale(2, 2);

ctx.font = 'bold 7px monospace';
ctx.textAlign = 'center';
ctx.textBaseline = 'middle';

function paintCell(a, x = a.x, y = a.y) {
    ctx.fillStyle = a.color;
    ctx.fillText(a.glyph, x, y);
}

function clamp(v) {
    return Math.max(0, Math.min(1, v));
}

function smooth(v) {
    v = clamp(v);
    return v * v * (3 - 2 * v);
}

// ==========================
// ANIMASI MAWAR MEKAR
// ==========================

function drawBouquet(progress, time = 0) {
    ctx.clearRect(0, 0, 500, 500);

    const sway = reduced ? 0 :
        Math.sin(time * 0.0015) * 0.025;

    const floating = reduced ? 0 :
        Math.sin(time * 0.002) * 3;

    ctx.save();

    ctx.translate(250, 430 + floating);
    ctx.rotate(sway);
    ctx.translate(-250, -430);

    // Batang dan bungkus muncul dahulu
    const stemProgress = smooth(progress / 0.35);

    for (const a of stemCells) {
        if (a.y < 470 - stemProgress * 470) {
            continue;
        }

        paintCell(a);
    }

    // Mawar mekar satu per satu
    roseSprites.forEach((flower, index) => {
        const delay = 0.20 + index * 0.055;

        const bloom = reduced ? 1 : smooth(
            (progress - delay) / 0.40
        );

        if (bloom <= 0) return;

        const { x, y, r, layers } = flower;

        // Glow merah muda
        const glow = ctx.createRadialGradient(
            x, y, 0,
            x, y, r * 1.6
        );

        glow.addColorStop(
            0, `rgba(255,45,100,${0.15 * bloom})`
        );

        glow.addColorStop(
            1, 'rgba(255,45,100,0)'
        );

        ctx.fillStyle = glow;

        ctx.fillRect(
            x - r * 1.6,
            y - r * 1.6,
            r * 3.2,
            r * 3.2
        );

        // Kelopak terbuka bertahap
        for (let layer = 0; layer < 4; layer++) {
            const opening = smooth(
                (bloom - layer * 0.07) / 0.79
            );

            const scale = 0.20 + opening * 0.80;

            for (const a of layers[layer]) {
                const xx = x + (a.x - x) * scale;
                const yy = y + (a.y - y) * scale;

                paintCell(a, xx, yy);
            }
        }
    });

    ctx.restore();
}

// ==========================
// PESAN ROMANTIS
// ==========================

const messages = [
    'In a world full of flowers, I would still choose you, every single time.',

    'If I had a flower for every time I thought of you, I could walk through a garden forever.',

    'Among a million stars in the universe, you will always be my favorite.',

    'Thank you for being here, and for making my days a little warmer.',

    'I hope you always remember how special you are to me. I love you.'
];

let index = 0;
let typingTimer;

function typeMessage() {
    clearInterval(typingTimer);

    const text = messages[index];

    $('message').textContent = '';
    $('next').hidden = true;

    if (reduced) {
        $('message').textContent = text;
        $('next').hidden = false;
        return;
    }

    let i = 0;

    typingTimer = setInterval(() => {
        $('message').textContent = text.slice(0, ++i);

        if (i >= text.length) {
            clearInterval(typingTimer);
            $('next').hidden = false;
        }
    }, 40);
}

// ==========================
// OPEN SURPRISE
// ==========================

let animationId = null;

$('open').addEventListener('click', () => {
    $('opening').hidden = true;
    $('surprise').hidden = false;

    if (animationId !== null) {
        cancelAnimationFrame(animationId);
    }

    if (reduced) {
        drawBouquet(1);
        typeMessage();
        return;
    }

    let start = null;
    let messageStarted = false;

    function animate(t) {
        if (start === null) start = t;

        // Durasi mawar mekar 9 detik
        const progress = Math.min(
            1,
            (t - start) / 9000
        );

        drawBouquet(progress, t);

        if (progress >= 1 && !messageStarted) {
            messageStarted = true;
            typeMessage();
        }

        animationId = requestAnimationFrame(animate);
    }

    animationId = requestAnimationFrame(animate);
});

// ==========================
// NEXT MESSAGE
// ==========================

$('next').addEventListener('click', () => {
    index = (index + 1) % messages.length;
    typeMessage();
});