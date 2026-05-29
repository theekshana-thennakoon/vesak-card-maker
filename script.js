const designOptions = [
    {
        id: 'theme-1',
        name: 'Design 1',
        label: 'ප්‍රීති වෙසක්',
        image: 'card-01.jpg',
        accent: '#7b4a2b',
    },
    {
        id: 'theme-2',
        name: 'Design 2',
        label: 'ප්‍රීති වෙසක්',
        image: 'card-02.jpg',
        accent: '#a64d5a',
    },
    {
        id: 'theme-3',
        name: 'Design 3',
        label: 'ප්‍රීති වෙසක්',
        image: 'card-03.jpg',
        accent: '#8b6a49',
    },
    {
        id: 'theme-4',
        name: 'Design 4',
        label: 'ප්‍රීති වෙසක්',
        image: 'card-04.jpg',
        accent: '#c06a18',
    },
];

const poemOptions = [
    {
        title: 'කලකිනි බුදු කෙනෙකුන්...',
        text: 'කලෙකිනි බුදු කෙනෙකුන් උපදින්නේ,දුකකිනි මිනිසත් බව ලැබ ගන්නේ,මෙදෙකිනි මෙසසර දුක් දුරලන්නේ,සුදනෙනි කිම වීරිය නොකරන්නේ.',
    },
    {
        title: 'සෙත් සිරි දෙන මහ ගුණ...',
        text: 'සත් සිරි දෙන මහ ගුණ මුහුදා නන්,සත් හට වන බව දුකට ෙවදා නන්,තිත් ඝනදුර දුරෑ ලන දිනි දා නන්,සිත් සෙතාසින් නමදිමි මුනිද නන්',
    },
    {
        title: 'ඈම පමනින් පෑවසූ මුනි දෑන තතු...',
        text: 'ඈම පමනින් පෑවසූ මුනි දෑන තතු,මෙම හෑම ෙදන බලවයි දෑක්විය යුතු,තම තම නෑණ පමනින් දෑන ගත යුතු,මම නමදිමි සදහමි පහදා සිතු',
    },
    {
        title: 'සිරිමත් බඹ පියසෙහි...',
        text: 'සිරිමත් බඹ සිරසෙහි පා සිඹිනා,සෑරියුත් මුගලන් පිලිවෙලිනා,පිළිවෙත් මහ සඝගන සොබනා,මුදුනත් බෑද නමදිමි බෑති පෙමිනා',
    },
    {
        title: 'වැනුවා නම් බුදු ගුණ...',
        text: 'වැනුවා නම් බුදුගුණ වැනුවාම ය,තැනුවා නම් තම සිත තැනුවාම ය,දෙනුවා නම් දන් පිං දෙනුවාම ය,දිනුවා නම් පර්ලොව දිනුවාම ය',
    },
];

const designOptionsContainer = document.getElementById('designOptions');
const poemOptionsContainer = document.getElementById('poemOptions');
const previewCard = document.getElementById('previewCard');
const previewBackground = document.getElementById('previewBackground');
const previewDesignLabel = document.getElementById('previewDesignLabel');
const previewTitle = document.getElementById('previewTitle');
const previewPoem = document.getElementById('previewPoem');
const previewFrom = document.getElementById('previewFrom');
const previewTo = document.getElementById('previewTo');
const fromInput = document.getElementById('fromInput');
const toInput = document.getElementById('toInput');
const downloadBtn = document.getElementById('downloadBtn');
const randomizeBtn = document.getElementById('randomizeBtn');
const resetBtn = document.getElementById('resetBtn');
const uploadInput = document.getElementById('uploadInput');

const state = {
    designIndex: 0,
    poemIndex: 0,
    from: '',
    to: '',
};

function renderDesignOptions() {
    designOptionsContainer.innerHTML = '';

    designOptions.forEach((option, index) => {
        const template = document.getElementById('designTemplate');
        const card = template.content.firstElementChild.cloneNode(true);
        card.dataset.index = String(index);
        card.classList.toggle('active', index === state.designIndex);

        const swatch = card.querySelector('.design-swatch');
        // show full image when available, otherwise use generated background
        swatch.innerHTML = '';
        if (option.image) {
            const img = document.createElement('img');
            img.src = option.image;
            img.alt = option.label || option.name || '';
            img.loading = 'lazy';
            swatch.appendChild(img);
            swatch.style.backgroundImage = '';
        } else {
            swatch.style.backgroundImage = getDesignBackground(option);
            swatch.style.backgroundSize = 'cover';
            swatch.style.backgroundPosition = 'center';
        }

        // remove text labels so selector shows image only
        const designTextNode = card.querySelector('.design-text');
        if (designTextNode) designTextNode.remove();

        card.addEventListener('click', () => {
            setDesign(index);
        });

        designOptionsContainer.appendChild(card);
    });
}

function getDesignBackground(option) {
    if (option.image) {
        return `linear-gradient(180deg, rgba(255, 248, 238, 0.12), rgba(255, 248, 238, 0.04)), url('${option.image}')`;
    }

    if (option.id === 'theme-3') {
        return 'radial-gradient(circle at 24% 20%, rgba(255, 229, 167, 0.92), transparent 22%), radial-gradient(circle at 78% 74%, rgba(158, 200, 178, 0.75), transparent 18%), linear-gradient(135deg, #f7e5c7, #d9c09b 55%, #f3d8b8)';
    }

    return 'radial-gradient(circle at 20% 18%, rgba(255, 221, 132, 0.9), transparent 18%), radial-gradient(circle at 72% 28%, rgba(248, 138, 98, 0.75), transparent 16%), linear-gradient(135deg, #f5d7b1, #e8b88b 52%, #f2e0c2)';
}

function renderPoemOptions() {
    poemOptionsContainer.innerHTML = '';

    poemOptions.forEach((option, index) => {
        const template = document.getElementById('poemTemplate');
        const card = template.content.firstElementChild.cloneNode(true);
        card.dataset.index = String(index);
        card.classList.toggle('active', index === state.poemIndex);

        card.querySelector('strong').textContent = option.title;
        // show poem text with line breaks at commas
        card.querySelector('p').innerHTML = option.text.replace(/,\s*/g, '<br>');

        card.addEventListener('click', () => {
            setPoem(index);
        });

        poemOptionsContainer.appendChild(card);
    });
}

function getThemeGradient(themeId) {
    switch (themeId) {
        case 'theme-2':
            return ['#ff7fa3', '#7d8cff'];
        case 'theme-3':
            return ['#73e3d9', '#f4c96b'];
        case 'theme-4':
            return ['#ffb35a', '#ff7fa3'];
        case 'theme-5':
            return ['#d89bb6', '#f4c96b'];
        default:
            return ['#f4c96b', '#7d8cff'];
    }
}

function setDesign(index) {
    state.designIndex = index;
    const option = designOptions[index];
    previewCard.className = `preview-card ${option.id}`;
    previewDesignLabel.textContent = designOptions[index].label;
    previewBackground.src = option.image || '';
    previewBackground.hidden = !option.image;
    previewCard.style.setProperty('--card-bg', getPreviewBackground(option));
    previewCard.style.setProperty('--card-accent', option.accent);
    updateActiveStates();
}

function getPreviewBackground(option) {
    if (option.image) {
        return 'linear-gradient(90deg, rgba(250, 236, 217, 0.88) 0%, rgba(250, 236, 217, 0.76) 48%, rgba(250, 236, 217, 0.14) 100%)';
    }

    if (option.id === 'theme-3') {
        return 'linear-gradient(90deg, rgba(252, 240, 220, 0.96) 0%, rgba(247, 228, 198, 0.84) 46%, rgba(247, 228, 198, 0.16) 100%), radial-gradient(circle at 16% 68%, rgba(255, 209, 120, 0.4), transparent 18%), linear-gradient(135deg, #f7ebd7, #e7d2b2)';
    }

    return 'linear-gradient(90deg, rgba(252, 240, 220, 0.96) 0%, rgba(247, 228, 198, 0.84) 46%, rgba(247, 228, 198, 0.16) 100%), radial-gradient(circle at 18% 34%, rgba(255, 209, 120, 0.44), transparent 16%), linear-gradient(135deg, #f6dfc1, #ead0ad)';
}

function setPoem(index) {
    state.poemIndex = index;
    previewTitle.textContent = poemOptions[index].title;
    // render poem with line breaks where commas were
    previewPoem.innerHTML = poemOptions[index].text.replace(/,\s*/g, '<br>');
    updateActiveStates();
}

function updateActiveStates() {
    [...designOptionsContainer.children].forEach((card, index) => {
        card.classList.toggle('active', index === state.designIndex);
    });

    [...poemOptionsContainer.children].forEach((card, index) => {
        card.classList.toggle('active', index === state.poemIndex);
    });
}

function updateNames() {
    const fromValue = fromInput.value.trim();
    const toValue = toInput.value.trim();

    state.from = fromValue;
    state.to = toValue;
    previewFrom.textContent = fromValue || 'ඔබේ නම';
    previewTo.textContent = toValue || 'ලබන්නාගේ නම';
}

function randomizeDesign() {
    const nextIndex = (state.designIndex + 1) % designOptions.length;
    setDesign(nextIndex);
}

function setDownloadState(isLoading) {
    downloadBtn.disabled = isLoading;
    downloadBtn.textContent = isLoading ? 'බාගනිමින්...' : 'කාඩ්පත බාගන්න';
}

function handleUploadFile(e) {
    const file = e && e.target && e.target.files && e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
        const dataUrl = reader.result;
        const existing = designOptions.findIndex((o) => o.id === 'custom');
        if (existing > -1) {
            designOptions[existing].image = dataUrl;
            setDesign(existing);
        } else {
            const customOption = {
                id: 'custom',
                name: 'Custom',
                label: 'ප්‍රීති වෙසක්',
                image: dataUrl,
                accent: '#7b4a2b',
            };
            designOptions.unshift(customOption);
            setDesign(0);
        }

        renderDesignOptions();
    };

    reader.readAsDataURL(file);
}

if (uploadInput) uploadInput.addEventListener('change', handleUploadFile);

function buildDownloadName() {
    const suffix = new Date()
        .toISOString()
        .replace(/[:.]/g, '-')
        .replace('T', '_')
        .slice(0, 19);

    return `vesak-card-${suffix}.png`;
}

function loadImage(url) {
    return new Promise((resolve, reject) => {
        const image = new Image();
        image.onload = () => resolve(image);
        image.onerror = reject;
        image.src = url;
    });
}

function roundRect(ctx, x, y, width, height, radius) {
    const safeRadius = Math.min(radius, width / 2, height / 2);
    ctx.beginPath();
    ctx.moveTo(x + safeRadius, y);
    ctx.arcTo(x + width, y, x + width, y + height, safeRadius);
    ctx.arcTo(x + width, y + height, x, y + height, safeRadius);
    ctx.arcTo(x, y + height, x, y, safeRadius);
    ctx.arcTo(x, y, x + width, y, safeRadius);
    ctx.closePath();
}

function wrapText(ctx, text, maxWidth) {
    const words = text.split(/\s+/);
    const lines = [];
    let currentLine = '';

    words.forEach((word) => {
        const testLine = currentLine ? `${currentLine} ${word}` : word;
        if (ctx.measureText(testLine).width <= maxWidth || !currentLine) {
            currentLine = testLine;
        } else {
            lines.push(currentLine);
            currentLine = word;
        }
    });

    if (currentLine) {
        lines.push(currentLine);
    }

    return lines;
}

function drawWrappedText(ctx, text, xRight, yTop, maxWidth, lineHeight, maxLines = 999) {
    const paragraphs = text.split('\n');
    let y = yTop;
    let linesCount = 0;

    for (const para of paragraphs) {
        const lines = wrapText(ctx, para, maxWidth);
        for (const line of lines) {
            if (linesCount >= maxLines) return y;
            ctx.fillText(line, xRight, y);
            y += lineHeight;
            linesCount++;
        }
    }

    return y;
}

async function renderCardToCanvas(useOverlay = true) {
    const option = designOptions[state.designIndex];
    const poem = poemOptions[state.poemIndex];
    const width = 1260;
    const height = 840;
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#f7e7c7';
    ctx.fillRect(0, 0, width, height);

    if (option.image) {
        const image = await loadImage(option.image);
        const scale = Math.max(width / image.width, height / image.height);
        const drawWidth = image.width * scale;
        const drawHeight = image.height * scale;
        const drawX = (width - drawWidth) / 2;
        const drawY = (height - drawHeight) / 2;
        ctx.drawImage(image, drawX, drawY, drawWidth, drawHeight);
    } else if (option.id === 'theme-3') {
        const gradient = ctx.createLinearGradient(0, 0, width, height);
        gradient.addColorStop(0, '#f7ebd7');
        gradient.addColorStop(0.5, '#e7d2b2');
        gradient.addColorStop(1, '#d9c09b');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, width, height);
    } else {
        const gradient = ctx.createLinearGradient(0, 0, width, height);
        gradient.addColorStop(0, '#f6dfc1');
        gradient.addColorStop(0.52, '#ead0ad');
        gradient.addColorStop(1, '#f2e0c2');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, width, height);
    }

    if (useOverlay) {
        const leftOverlay = ctx.createLinearGradient(0, 0, width, 0);
        leftOverlay.addColorStop(0, 'rgba(250, 236, 217, 0.90)');
        leftOverlay.addColorStop(0.46, 'rgba(250, 236, 217, 0.70)');
        leftOverlay.addColorStop(1, 'rgba(250, 236, 217, 0.12)');
        ctx.fillStyle = leftOverlay;
        ctx.fillRect(0, 0, width, height);

        const cornerGlow = ctx.createRadialGradient(width * 0.8, height * 0.15, 0, width * 0.8, height * 0.15, width * 0.46);
        cornerGlow.addColorStop(0, 'rgba(255, 248, 234, 0.32)');
        cornerGlow.addColorStop(1, 'rgba(255, 248, 234, 0)');
        ctx.fillStyle = cornerGlow;
        ctx.fillRect(0, 0, width, height);
    }

    ctx.save();
    ctx.font = '700 30px Nunito, sans-serif';
    ctx.textBaseline = 'middle';

    const badgeWidth = 154;
    const badgeHeight = 52;
    ctx.fillStyle = 'rgba(255, 248, 234, 0.82)';
    ctx.strokeStyle = 'rgba(112, 78, 28, 0.14)';
    ctx.lineWidth = 2;

    roundRect(ctx, 28, 24, badgeWidth, badgeHeight, 22);
    ctx.fill();
    ctx.stroke();
    // badge text removed per request

    const labelText = option.label;
    const labelWidth = Math.max(160, ctx.measureText(labelText).width + 42);
    roundRect(ctx, width - 28 - labelWidth, 24, labelWidth, badgeHeight, 22);
    ctx.fillStyle = 'rgba(255, 248, 234, 0.82)';
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#4f2f23';
    ctx.textAlign = 'center';
    ctx.fillText(labelText, width - 28 - labelWidth / 2, 24 + badgeHeight / 2 + 1);
    ctx.restore();

    const textBlockWidth = 430;
    const rightEdge = width - 42;
    const titleTop = 118;
    const poemTop = 255;

    ctx.fillStyle = '#4f2f23';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'top';

    ctx.font = '700 56px Maname, serif';
    const titleForCanvas = (poem.title || '').replace(/,\s*/g, '\n');
    drawWrappedText(ctx, titleForCanvas, rightEdge, titleTop, textBlockWidth, 66, 3);

    ctx.font = '600 30px Maname, serif';
    const poemForCanvas = (poem.text || '').replace(/,\s*/g, '\n');
    drawWrappedText(ctx, poemForCanvas, rightEdge, poemTop, textBlockWidth, 42, 6);

    const signoffTop = 590;
    ctx.font = '700 22px Nunito, sans-serif';
    ctx.fillStyle = 'rgba(79, 47, 35, 0.74)';
    ctx.textAlign = 'right';
    ctx.fillText('සිට', rightEdge - 260, signoffTop);
    ctx.fillText('වෙත', rightEdge, signoffTop);

    ctx.font = '700 30px Maname, serif';
    ctx.fillStyle = '#4f2f23';
    ctx.fillText(state.from || 'ඔබේ නම', rightEdge - 260, signoffTop + 34);
    ctx.fillText(state.to || 'ලබන්නාගේ නම', rightEdge, signoffTop + 34);

    ctx.strokeStyle = 'rgba(88, 61, 24, 0.16)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(width - 472, signoffTop - 16);
    ctx.lineTo(rightEdge, signoffTop - 16);
    ctx.stroke();

    // footer credit
    ctx.save();
    ctx.font = '400 18px Nunito, sans-serif';
    ctx.fillStyle = 'rgba(79,47,35,0.72)';
    ctx.textAlign = 'left';
    const footerText = 'Developed by තීක්ෂණ තෙන්නකෝන්';
    ctx.fillText(footerText, 34, height - 28);
    ctx.restore();

    return canvas;
}

async function downloadCard() {
    if (typeof window.html2canvas !== 'function') {
        // continue with the manual renderer below
    }

    setDownloadState(true);

    try {
        await document.fonts.ready;
        const useOverlayForExport = (designOptions[state.designIndex] && designOptions[state.designIndex].id === 'theme-4');
        const canvas = await renderCardToCanvas(useOverlayForExport);

        const link = document.createElement('a');
        link.download = buildDownloadName();
        link.href = canvas.toDataURL('image/png');
        link.click();
    } catch (error) {
        console.error('Card download failed', error);
        alert('කාඩ්පත බාගැනීමට නොහැකි විය. වෙන්වූ සැලසුමක් තෝරා නැවත උත්සාහ කරන්න.');
    } finally {
        setDownloadState(false);
    }
}

function resetAll() {
    state.designIndex = 0;
    state.poemIndex = 0;
    fromInput.value = '';
    toInput.value = '';
    previewCard.className = 'preview-card theme-1';
    previewDesignLabel.textContent = designOptions[0].label;
    previewBackground.src = designOptions[0].image || '';
    previewBackground.hidden = !designOptions[0].image;
    previewCard.style.setProperty('--card-bg', getPreviewBackground(designOptions[0]));
    previewCard.style.setProperty('--card-accent', designOptions[0].accent);
    previewTitle.textContent = 'ඔබේ වෙසක් දිනය සාමයෙන් හා ආලෝකයෙන් පිරේවා.';
    previewPoem.textContent = 'කවියක් තෝරා එය මෙහි පෙන්වන්න.';
    previewFrom.textContent = 'ඔබේ නම';
    previewTo.textContent = 'ලබන්නාගේ නම';
    renderDesignOptions();
    renderPoemOptions();
}

fromInput.addEventListener('input', updateNames);
toInput.addEventListener('input', updateNames);
downloadBtn.addEventListener('click', downloadCard);
randomizeBtn.addEventListener('click', randomizeDesign);
resetBtn.addEventListener('click', resetAll);

renderDesignOptions();
renderPoemOptions();
setDesign(0);
setPoem(0);
