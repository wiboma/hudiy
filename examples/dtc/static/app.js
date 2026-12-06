hudiy = window.hudiy || {};

const switchInputScopeOnBoundary = false;

const cornerBtn = document.getElementById('cornerBtn');
const closeIcon = document.getElementById('closeIcon');
const backIcon = document.getElementById('backIcon');
const listView = document.getElementById('listView');
const detailView = document.getElementById('detailView');
const dtcList = document.getElementById('dtcList');
const dtcListContent = document.getElementById('dtcListContent');
const listScroll = document.getElementById('listScroll');
const listScrollUp = document.getElementById('listScrollUp');
const listScrollDown = document.getElementById('listScrollDown');
const refreshBtn = document.getElementById('refreshBtn');
const clearBtn = document.getElementById('clearBtn');
const clearLabel = document.getElementById('clearLabel');
const detailCode = document.getElementById('detailCode');
const detailName = document.getElementById('detailName');
const detailBody = document.getElementById('detailBody');
const detailDescription = document.getElementById('detailDescription');
const detailScroll = document.getElementById('detailScroll');
const detailScrollUp = document.getElementById('detailScrollUp');
const detailScrollDown = document.getElementById('detailScrollDown');
const confirmPopup = document.getElementById('confirmPopup');
const confirmYes = document.getElementById('confirmYes');
const confirmNo = document.getElementById('confirmNo');

let dtcs = [];
let connected = false;
let busy = false;
let view = 'list';
let confirmOpen = false;
let confirmChoice = 'no';

let inputScope = 'buttons';
let listIndex = 0;
let scrollIndex = 0;
let buttonIndex = 0;
let detailFocus = 'back';

const scrollAnims = new WeakMap();
const scrollOffsets = new WeakMap();
const textScrollTimers = new WeakMap();

function getScrollOffset(container) {
    return scrollOffsets.get(container) || 0;
}

function getMaxScroll(container) {
    const content = container.firstElementChild;
    if (!content) return 0;
    return Math.max(0, content.offsetHeight - container.clientHeight);
}

function setScrollOffset(container, value) {
    const content = container.firstElementChild;
    if (!content) return;
    const clamped = Math.max(0, Math.min(getMaxScroll(container), value));
    scrollOffsets.set(container, clamped);
    content.style.marginTop = `${-Math.round(clamped)}px`;
}

function animateScrollTo(container, targetTop, duration = 260) {
    const prev = scrollAnims.get(container);
    if (prev) cancelAnimationFrame(prev);

    const dest = Math.max(0, Math.min(getMaxScroll(container), targetTop));
    const start = getScrollOffset(container);
    const delta = dest - start;
    if (Math.abs(delta) < 1) return;

    const t0 = performance.now();
    function step(now) {
        const p = Math.min(1, (now - t0) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        setScrollOffset(container, start + delta * eased);
        if (p < 1) {
            scrollAnims.set(container, requestAnimationFrame(step));
        } else {
            scrollAnims.delete(container);
        }
    }
    scrollAnims.set(container, requestAnimationFrame(step));
}

function enableSwipeScroll(container) {
    let pointerId = null;
    let startY = 0;
    let startScroll = 0;
    let lastY = 0;
    let lastTime = 0;
    let velocity = 0;
    let dragged = false;

    container.addEventListener('pointerdown', (e) => {
        if (e.button !== 0) return;
        const prev = scrollAnims.get(container);
        if (prev) cancelAnimationFrame(prev);

        pointerId = e.pointerId;
        startY = lastY = e.clientY;
        startScroll = getScrollOffset(container);
        lastTime = performance.now();
        velocity = 0;
        dragged = false;
    });

    container.addEventListener('pointermove', (e) => {
        if (e.pointerId !== pointerId) return;
        const dy = e.clientY - startY;
        if (!dragged && Math.abs(dy) > 8) {
            dragged = true;
            container.querySelectorAll('.trigger-on, .trigger-off').forEach(n => {
                n.classList.remove('trigger-on', 'trigger-off');
            });
            container.setPointerCapture(pointerId);
        }
        if (!dragged) return;

        const now = performance.now();
        const dt = now - lastTime;
        if (dt > 0) {
            velocity = (lastY - e.clientY) / dt;
            lastY = e.clientY;
            lastTime = now;
        }
        setScrollOffset(container, startScroll - dy);
    });

    function finish(e) {
        if (e.pointerId !== pointerId) return;
        if (dragged) {
            if (container.hasPointerCapture(pointerId)) {
                container.releasePointerCapture(pointerId);
            }
            if (Math.abs(velocity) > 0.15) {
                animateScrollTo(container, getScrollOffset(container) + velocity * 280, 400);
            }
            container.addEventListener('click', (ev) => ev.stopPropagation(), { capture: true, once: true });
        }
        pointerId = null;
    }

    container.addEventListener('pointerup', finish);
    container.addEventListener('pointercancel', finish);
}

function updateColors() {
    const cs = hudiy.colorScheme;
    if (!cs) return;

    const s = document.documentElement.style;
    const vars = {
        '--surface': cs.surface,
        '--on-surface': cs.onSurface,
        '--on-surface-variant': cs.onSurfaceVariant,
        '--outline': cs.outline,
        '--primary': cs.primary,
        '--on-primary': cs.onPrimary,
        '--secondary': cs.secondary,
        '--tertiary': cs.tertiary,
        '--on-tertiary': cs.onTertiary,
        '--tertiary-container': cs.tertiaryContainer,
        '--on-tertiary-container': cs.onTertiaryContainer,
        '--shadow': cs.darkThemeEnabled ? cs.shadow : cs.outlineVariant,
    };

    for (const [k, v] of Object.entries(vars)) {
        if (v) s.setProperty(k, v);
    }
}

function showFocus() {
    return Boolean(hudiy.inputFocus && hudiy.activated);
}

function listOverflow() {
    return getMaxScroll(dtcList) > 4;
}

function detailOverflow() {
    return getMaxScroll(detailBody) > 4;
}

function startScrollingText(container) {
    const prev = textScrollTimers.get(container);
    if (prev) cancelAnimationFrame(prev);
    const inner = container.firstElementChild;
    if (!inner) return;
    inner.style.marginLeft = '0px';

    const maxScroll = inner.offsetWidth - container.clientWidth;
    if (maxScroll <= 2) return;

    const fontSize = parseFloat(getComputedStyle(inner).fontSize) || 24;
    const scrollMs = Math.max(1000, (maxScroll / (fontSize * 2.1)) * 1000);
    const startPause = 5000;
    const endPause = 5000;
    const returnMs = 1000;
    const total = startPause + scrollMs + endPause + returnMs;
    const t0 = performance.now();

    function step(now) {
        if (!container.isConnected) return;
        const elapsed = (now - t0) % total;
        let offset = 0;
        if (elapsed < startPause) {
            offset = 0;
        } else if (elapsed < startPause + scrollMs) {
            offset = maxScroll * ((elapsed - startPause) / scrollMs);
        } else if (elapsed < startPause + scrollMs + endPause) {
            offset = maxScroll;
        } else {
            offset = maxScroll * (1 - (elapsed - startPause - scrollMs - endPause) / returnMs);
        }
        inner.style.marginLeft = `${-Math.round(offset)}px`;
        textScrollTimers.set(container, requestAnimationFrame(step));
    }

    textScrollTimers.set(container, requestAnimationFrame(step));
}

function refreshScrollingTexts() {
    document.querySelectorAll('.view.active .scroll-text').forEach(startScrollingText);
}

function updateScrollButtons() {
    const showListScroll = view === 'list' && dtcs.length > 0 && listOverflow();
    listScroll.classList.toggle('hidden', !showListScroll);
    if (!showListScroll && inputScope === 'scroll') {
        inputScope = dtcs.length > 0 ? 'list' : 'buttons';
    }

    const showDetailScroll = view === 'detail' && detailOverflow();
    detailScroll.classList.toggle('hidden', !showDetailScroll);
    if (!showDetailScroll && detailFocus !== 'back') {
        detailFocus = 'back';
    }
}

function scrollByPage(container, dir) {
    const step = Math.max(container.clientHeight * 0.65, 120);
    animateScrollTo(container, getScrollOffset(container) + dir * step, 550);
}

function getVisibleListIndex() {
    const items = dtcListContent.children;
    if (items.length === 0) return 0;

    const mid = getScrollOffset(dtcList) + dtcList.clientHeight * 0.5;
    let best = 0;
    let bestDist = Infinity;

    for (let i = 0; i < items.length; i++) {
        const itemMid = items[i].offsetTop + items[i].offsetHeight * 0.5;
        const dist = Math.abs(itemMid - mid);
        if (dist < bestDist) {
            bestDist = dist;
            best = i;
        }
    }
    return best;
}

function isListIndexVisible(index) {
    const item = dtcListContent.children[index];
    if (!item) return false;
    const current = getScrollOffset(dtcList);
    return item.offsetTop >= current - 2 &&
        item.offsetTop + item.offsetHeight <= current + dtcList.clientHeight + 2;
}

function enterListInputScope() {
    inputScope = 'list';
    if (!isListIndexVisible(listIndex)) {
        listIndex = getVisibleListIndex();
    }
}

function scrollItemIntoView(item) {
    const top = item.offsetTop;
    const bottom = top + item.offsetHeight;
    const current = getScrollOffset(dtcList);
    if (top < current) {
        animateScrollTo(dtcList, top - 4, 150);
    } else if (bottom > current + dtcList.clientHeight) {
        animateScrollTo(dtcList, bottom - dtcList.clientHeight + 4, 150);
    }
}

function renderButtons() {
    clearBtn.classList.toggle('disabled', !connected || dtcs.length === 0);
    clearLabel.textContent = dtcs.length > 0 ? `Clear (${dtcs.length})` : 'Clear';
}

function isWideLayout() {
    return window.innerWidth / window.innerHeight >= 1.6;
}

function renderFocus() {
    document.querySelectorAll('.focused').forEach(n => n.classList.remove('focused'));
    if (!showFocus()) return;

    if (confirmOpen) {
        (confirmChoice === 'yes' ? confirmYes : confirmNo).classList.add('focused');
        return;
    }

    if (view === 'detail') {
        const target = detailFocus === 'back' ? cornerBtn
            : detailFocus === 'scrollUp' ? detailScrollUp : detailScrollDown;
        target.classList.add('focused');
        return;
    }

    if (inputScope === 'close') {
        cornerBtn.classList.add('focused');
    } else if (inputScope === 'list' && dtcs.length > 0) {
        const item = dtcListContent.children[listIndex];
        if (item) {
            item.classList.add('focused');
            scrollItemIntoView(item);
        }
    } else if (inputScope === 'scroll' && listOverflow()) {
        (scrollIndex === 0 ? listScrollUp : listScrollDown).classList.add('focused');
    } else {
        (buttonIndex === 0 ? refreshBtn : clearBtn).classList.add('focused');
    }
}

function renderList() {
    dtcListContent.innerHTML = '';
    setScrollOffset(dtcList, 0);

    if (dtcs.length === 0) {
        if (inputScope === 'list') {
            inputScope = 'buttons';
            buttonIndex = 0;
        }
    } else {
        listIndex = Math.min(listIndex, dtcs.length - 1);
        dtcs.forEach((item, i) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'dtc-item';
            btn.innerHTML = `
                <span class="dtc-code">${item.code}</span>
                <span class="dtc-name scroll-text"><span>${item.name}</span></span>
                <span class="dtc-chevron"><svg viewBox="0 0 24 24"><path d="M10 6 8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg></span>
            `;
            bindPressHighlight(btn);
            btn.onclick = () => {
                inputScope = 'list';
                listIndex = i;
                openDetail(item);
            };
            dtcListContent.appendChild(btn);
        });
    }

    requestAnimationFrame(() => {
        updateScrollButtons();
        refreshScrollingTexts();
        renderFocus();
    });
}

function playShowAnimation(el) {
    el.animate([{ transform: 'scale(0.95)' }, { transform: 'scale(1)' }], { duration: 100 });
    el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200 });
}

function bindPressHighlight(el) {
    el.addEventListener('pointerdown', (e) => {
        if (e.button !== 0) return;
        el.classList.add(el.classList.contains('focused') ? 'trigger-off' : 'trigger-on');
    });
    const clear = () => el.classList.remove('trigger-on', 'trigger-off');
    el.addEventListener('pointerup', clear);
    el.addEventListener('pointercancel', clear);
    el.addEventListener('pointerleave', clear);
}

function flashTrigger(el) {
    if (!el) return;
    if (el.classList.contains('focused')) {
        el.classList.add('trigger-off');
        void el.offsetWidth;
        requestAnimationFrame(() => el.classList.remove('trigger-off'));
    } else {
        el.classList.add('trigger-on');
        setTimeout(() => el.classList.remove('trigger-on'), 150);
    }
}

function openDetail(item) {
    view = 'detail';
    detailFocus = 'back';
    closeIcon.classList.add('hidden');
    backIcon.classList.remove('hidden');
    detailCode.textContent = item.code;
    detailName.textContent = item.name;
    detailDescription.textContent = item.description;
    setScrollOffset(detailBody, 0);

    listView.classList.remove('active');
    detailView.classList.add('active');
    playShowAnimation(detailView);

    requestAnimationFrame(() => {
        updateScrollButtons();
        refreshScrollingTexts();
        renderFocus();
    });
}

function closeDetail() {
    view = 'list';
    backIcon.classList.add('hidden');
    closeIcon.classList.remove('hidden');
    detailView.classList.remove('active');
    listView.classList.add('active');
    playShowAnimation(listView);

    requestAnimationFrame(() => {
        updateScrollButtons();
        refreshScrollingTexts();
        renderFocus();
    });
}

function closeApp() {
    fetch('/close', { method: 'POST' }).catch(() => { });
}

function openConfirm() {
    if (busy || !connected || dtcs.length === 0) return;
    confirmOpen = true;
    confirmChoice = 'no';
    confirmPopup.classList.remove('hidden');
    renderFocus();
}

function closeConfirm() {
    confirmOpen = false;
    confirmPopup.classList.add('hidden');
    renderFocus();
}

async function scanDtcs() {
    if (busy) return;
    busy = true;
    renderButtons();

    try {
        const res = await fetch('/dtcs');
        const data = await res.json();
        connected = Boolean(data.connected);
        dtcs = Array.isArray(data.dtcs) ? data.dtcs : [];
        if (dtcs.length > 0 && inputScope === 'buttons') {
            inputScope = 'list';
            listIndex = 0;
        }
    } catch {
        connected = false;
        dtcs = [];
    } finally {
        busy = false;
        renderButtons();
        renderList();
    }
}

async function clearDtcs() {
    if (busy || !connected) return;
    busy = true;
    renderButtons();

    try {
        const res = await fetch('/clear', { method: 'POST' });
        const data = await res.json();
        if (data.ok) {
            dtcs = [];
            busy = false;
            renderButtons();
            renderList();
            await scanDtcs();
            return;
        }
    } catch {
        connected = false;
    }

    busy = false;
    renderButtons();
    renderList();
}

async function pollStatus() {
    if (busy) return;
    try {
        const res = await fetch('/status');
        const data = await res.json();
        const nowConnected = Boolean(data.connected);
        if (nowConnected !== connected) {
            connected = nowConnected;
            if (!connected) {
                dtcs = [];
                if (view === 'detail') closeDetail();
                if (confirmOpen) closeConfirm();
                renderButtons();
                renderList();
            } else {
                renderButtons();
                scanDtcs();
            }
        }
    } catch {
        if (connected) {
            connected = false;
            renderButtons();
        }
    }
}

function moveNext() {
    if (confirmOpen) {
        confirmChoice = confirmChoice === 'yes' ? 'no' : 'yes';
        renderFocus();
        return true;
    }

    if (view === 'detail') {
        if (!detailOverflow()) return false;
        if (detailFocus === 'back') {
            if (!switchInputScopeOnBoundary) return false;
            detailFocus = 'scrollUp';
        } else if (detailFocus === 'scrollUp') {
            detailFocus = 'scrollDown';
        } else {
            return false;
        }
        renderFocus();
        return true;
    }

    if (inputScope === 'close') {
        if (!switchInputScopeOnBoundary) return false;
        if (dtcs.length > 0) enterListInputScope();
        else inputScope = 'buttons';
        renderFocus();
        return true;
    }

    if (inputScope === 'list') {
        if (listIndex < dtcs.length - 1) {
            listIndex++;
            renderFocus();
            return true;
        }
        if (!switchInputScopeOnBoundary) return false;
        if (listOverflow()) {
            inputScope = 'scroll';
            scrollIndex = 0;
        } else {
            inputScope = 'buttons';
            buttonIndex = 0;
        }
        renderFocus();
        return true;
    }

    if (inputScope === 'scroll') {
        if (scrollIndex === 0) {
            scrollIndex = 1;
            renderFocus();
            return true;
        }
        if (!switchInputScopeOnBoundary) return false;
        inputScope = 'buttons';
        buttonIndex = 0;
        renderFocus();
        return true;
    }

    if (inputScope === 'buttons' && buttonIndex === 0) {
        buttonIndex = 1;
        renderFocus();
        return true;
    }

    return false;
}

function movePrevious() {
    if (confirmOpen) {
        confirmChoice = confirmChoice === 'yes' ? 'no' : 'yes';
        renderFocus();
        return true;
    }

    if (view === 'detail') {
        if (detailFocus === 'scrollDown') {
            detailFocus = 'scrollUp';
            renderFocus();
            return true;
        }
        if (detailFocus === 'scrollUp' && switchInputScopeOnBoundary) {
            detailFocus = 'back';
            renderFocus();
            return true;
        }
        return false;
    }

    if (inputScope === 'buttons') {
        if (buttonIndex === 1) {
            buttonIndex = 0;
            renderFocus();
            return true;
        }
        if (!switchInputScopeOnBoundary) return false;
        if (listOverflow()) {
            inputScope = 'scroll';
            scrollIndex = 1;
        } else if (dtcs.length > 0) {
            inputScope = 'list';
            listIndex = dtcs.length - 1;
        } else {
            return false;
        }
        renderFocus();
        return true;
    }

    if (inputScope === 'scroll') {
        if (scrollIndex === 1) {
            scrollIndex = 0;
            renderFocus();
            return true;
        }
        if (!switchInputScopeOnBoundary) return false;
        if (dtcs.length > 0) {
            inputScope = 'list';
            listIndex = dtcs.length - 1;
            renderFocus();
            return true;
        }
        return false;
    }

    if (inputScope === 'list') {
        if (listIndex > 0) {
            listIndex--;
            renderFocus();
            return true;
        }
        if (!switchInputScopeOnBoundary) return false;
        inputScope = 'close';
        renderFocus();
        return true;
    }

    return false;
}

function goUp() {
    if (confirmOpen) return true;

    if (view === 'detail') {
        if (!isWideLayout() && detailFocus !== 'back') {
            detailFocus = 'back';
            renderFocus();
            return true;
        }
        return false;
    }

    if (!isWideLayout() && inputScope !== 'close') {
        inputScope = 'close';
        renderFocus();
        return true;
    }

    return false;
}

function goDown() {
    if (confirmOpen) return true;

    if (view === 'detail') {
        if (!isWideLayout() && detailFocus === 'back' && detailOverflow()) {
            detailFocus = 'scrollUp';
            renderFocus();
            return true;
        }
        return false;
    }

    if (!isWideLayout() && inputScope === 'close') {
        if (dtcs.length > 0) enterListInputScope();
        else inputScope = 'buttons';
        renderFocus();
        return true;
    }

    return false;
}

function goLeft() {
    if (confirmOpen) {
        confirmChoice = 'yes';
        renderFocus();
        return;
    }
    if (view === 'detail') {
        detailFocus = 'back';
        renderFocus();
        return;
    }
    if (inputScope === 'buttons') {
        if (listOverflow()) inputScope = 'scroll';
        else if (dtcs.length > 0) enterListInputScope();
        else if (isWideLayout()) inputScope = 'close';
    } else if (inputScope === 'scroll') {
        if (dtcs.length > 0) enterListInputScope();
        else if (isWideLayout()) inputScope = 'close';
    } else if (inputScope === 'list' && isWideLayout()) {
        inputScope = 'close';
    }
    renderFocus();
}

function goRight() {
    if (confirmOpen) {
        confirmChoice = 'no';
        renderFocus();
        return;
    }
    if (view === 'detail') {
        if (detailFocus === 'back' && detailOverflow()) detailFocus = 'scrollUp';
        renderFocus();
        return;
    }
    if (inputScope === 'close') {
        if (dtcs.length > 0) enterListInputScope();
        else inputScope = 'buttons';
    } else if (inputScope === 'list') {
        inputScope = listOverflow() ? 'scroll' : 'buttons';
    } else if (inputScope === 'scroll') {
        inputScope = 'buttons';
    }
    renderFocus();
}

function trigger() {
    if (confirmOpen) {
        const yes = confirmChoice === 'yes';
        closeConfirm();
        if (yes) clearDtcs();
        return;
    }

    if (view === 'detail') {
        if (detailFocus === 'back') {
            flashTrigger(cornerBtn);
            closeDetail();
        } else {
            const btn = detailFocus === 'scrollUp' ? detailScrollUp : detailScrollDown;
            flashTrigger(btn);
            scrollByPage(detailBody, detailFocus === 'scrollUp' ? -1 : 1);
        }
        return;
    }

    if (inputScope === 'close') {
        flashTrigger(cornerBtn);
        closeApp();
    } else if (inputScope === 'list' && dtcs[listIndex]) {
        flashTrigger(dtcListContent.children[listIndex]);
        openDetail(dtcs[listIndex]);
    } else if (inputScope === 'scroll') {
        flashTrigger(scrollIndex === 0 ? listScrollUp : listScrollDown);
        scrollByPage(dtcList, scrollIndex === 0 ? -1 : 1);
    } else if (inputScope === 'buttons') {
        flashTrigger(buttonIndex === 0 ? refreshBtn : clearBtn);
        if (buttonIndex === 0) scanDtcs();
        else openConfirm();
    }
}

function goBack() {
    if (confirmOpen) {
        closeConfirm();
        return true;
    }
    if (view === 'detail') {
        closeDetail();
        return true;
    }
    return false;
}

hudiy.onAttached = function () {
    updateColors();
    renderFocus();
};

hudiy.onColorSchemeChanged = function () {
    updateColors();
};

hudiy.onInputFocusChanged = function () {
    renderFocus();
};

hudiy.onActivatedChanged = function () {
    renderFocus();
};

hudiy.onMoveToNextControl = function () {
    return (!hudiy.inputFocus || !hudiy.activated) ? true : moveNext();
};

hudiy.onMoveToPreviousControl = function () {
    return (!hudiy.inputFocus || !hudiy.activated) ? true : movePrevious();
};

hudiy.onGoUp = function () {
    return (hudiy.inputFocus && hudiy.activated) ? goUp() : false;
};

hudiy.onGoDown = function () {
    return (hudiy.inputFocus && hudiy.activated) ? goDown() : false;
};

hudiy.onGoLeft = function () {
    if (hudiy.inputFocus && hudiy.activated) goLeft();
};

hudiy.onGoRight = function () {
    if (hudiy.inputFocus && hudiy.activated) goRight();
};

hudiy.onTriggered = function () {
    if (hudiy.inputFocus && hudiy.activated) trigger();
};

hudiy.onGoBack = function () {
    return goBack();
};

[cornerBtn, refreshBtn, clearBtn, listScrollUp, listScrollDown, detailScrollUp, detailScrollDown]
    .forEach(bindPressHighlight);

refreshBtn.onclick = () => {
    inputScope = 'buttons';
    buttonIndex = 0;
    scanDtcs();
};

clearBtn.onclick = () => {
    inputScope = 'buttons';
    buttonIndex = 1;
    openConfirm();
};

listScrollUp.onclick = () => scrollByPage(dtcList, -1);
listScrollDown.onclick = () => scrollByPage(dtcList, 1);
cornerBtn.onclick = () => {
    if (view === 'detail') closeDetail();
    else closeApp();
};
detailScrollUp.onclick = () => scrollByPage(detailBody, -1);
detailScrollDown.onclick = () => scrollByPage(detailBody, 1);
confirmYes.onclick = () => {
    closeConfirm();
    clearDtcs();
};
confirmNo.onclick = closeConfirm;
confirmPopup.onclick = (e) => {
    if (e.target === confirmPopup) closeConfirm();
};

enableSwipeScroll(dtcList);
enableSwipeScroll(detailBody);
window.addEventListener('resize', () => {
    updateScrollButtons();
    refreshScrollingTexts();
});

updateColors();
renderButtons();
scanDtcs();
setInterval(pollStatus, 3000);
