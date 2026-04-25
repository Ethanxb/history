const API_BASE_URL = "http://localhost:7000";
const API_PATHS = {
    poets: "/poet/getAll",
    lives: "/life/getAll",
    poems: "/poem/getAll"
};

const state = {
    poets: [],
    poems: [],
    lives: [],
    currentPoet: null,
    suggestionIndex: -1
};

function requestJSON(url, timeout = 12000) {
    return new Promise((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.open("GET", url, true);
        xhr.timeout = timeout;
        xhr.onreadystatechange = () => {
            if (xhr.readyState !== 4) return;
            if (xhr.status >= 200 && xhr.status < 300) {
                try {
                    resolve(JSON.parse(xhr.responseText));
                } catch (err) {
                    reject(new Error("接口返回格式不是 JSON"));
                }
            } else {
                reject(new Error("请求失败: " + xhr.status));
            }
        };
        xhr.onerror = () => reject(new Error("网络请求失败"));
        xhr.ontimeout = () => reject(new Error("请求超时"));
        xhr.send();
    });
}

function parseResultData(res) {
    if (Array.isArray(res)) {
        return { ok: true, data: res, message: "" };
    }
    if (res && typeof res === "object" && Object.prototype.hasOwnProperty.call(res, "code")) {
        const code = Number(res.code);
        const ok = code === 0 || code === 1 || code === 200;
        return {
            ok,
            data: Array.isArray(res.data) ? res.data : [],
            message: res.message || res.msg || ""
        };
    }
    return { ok: false, data: [], message: "接口返回格式异常" };
}

function escapeHtml(value) {
    return String(value || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function setLoading(show) {
    document.getElementById("loading").style.display = show ? "block" : "none";
}

function setEmpty(show) {
    document.getElementById("emptyTip").style.display = show ? "block" : "none";
}

function normalizeImageUrl(path) {
    if (!path) return "";
    if (/^https?:\/\//.test(path)) return path;
    if (path.startsWith("/")) return API_BASE_URL + path;
    return API_BASE_URL + "/" + path;
}

function pick(obj, keys, fallback = "") {
    for (const key of keys) {
        if (obj && obj[key] !== undefined && obj[key] !== null && obj[key] !== "") {
            return obj[key];
        }
    }
    return fallback;
}

function parseBirthDeathRange(birthdeathText) {
    const text = String(birthdeathText || "").replace(/\s/g, "");
    // 只提取年份数字，避免把连接符 "-" 误判成负号
    const nums = text.match(/\d+/g);
    if (!nums || nums.length < 2) return null;
    const y1 = Number(nums[0]);
    const y2 = Number(nums[1]);
    if (Number.isNaN(y1) || Number.isNaN(y2)) return null;
    return { birth: Math.min(y1, y2), death: Math.max(y1, y2) };
}

function getAgeFromPoet(poet) {
    const birthdeath = pick(poet, ["birthdeath", "birthDeath"], "");
    let range = parseBirthDeathRange(birthdeath);
    if (!range) {
        const intro = pick(poet, ["introduction", "biography"], "");
        range = parseBirthDeathRange(intro);
    }
    if (!range) return "未知";
    // 享年口径：大数 - 小数 + 1
    return Math.max(range.death - range.birth + 1, 0);
}

function formatWorksCount(worksCountText, fallbackCount) {
    const text = String(worksCountText || "");
    const nums = text.match(/\d+/g);
    if (nums && nums.length) {
        const n = Number(nums[0]);
        if (!Number.isNaN(n) && n > 0) return `${n}+`;
    }
    return `${fallbackCount}+`;
}

function normalizeText(value) {
    return String(value || "").trim().toLowerCase();
}

function isSubsequenceMatch(keyword, text) {
    if (!keyword) return true;
    let i = 0;
    for (const ch of text) {
        if (ch === keyword[i]) i += 1;
        if (i === keyword.length) return true;
    }
    return false;
}

function scorePoet(poet, keyword) {
    const name = normalizeText(pick(poet, ["name"], ""));
    const shortName = normalizeText(pick(poet, ["shortName", "short_name"], ""));
    const intro = normalizeText(pick(poet, ["introduction", "biography"], ""));
    const target = `${name} ${shortName} ${intro}`;
    if (!target) return -1;
    if (name === keyword) return 1000;
    if (name.startsWith(keyword)) return 900;
    if (name.includes(keyword)) return 800;
    if (shortName.includes(keyword)) return 700;
    if (intro.includes(keyword)) return 600;
    if (isSubsequenceMatch(keyword, name)) return 500;
    if (isSubsequenceMatch(keyword, shortName)) return 400;
    if (isSubsequenceMatch(keyword, target)) return 300;
    return -1;
}

function getMatches(keyword) {
    const k = normalizeText(keyword);
    if (!k) return [];
    return state.poets
        .map((poet) => ({ poet, score: scorePoet(poet, k) }))
        .filter((x) => x.score > 0)
        .sort((a, b) => b.score - a.score)
        .map((x) => x.poet);
}

function hideSuggestions() {
    const panel = document.getElementById("searchSuggestions");
    panel.style.display = "none";
    panel.innerHTML = "";
    state.suggestionIndex = -1;
}

function renderSuggestions(matches) {
    const panel = document.getElementById("searchSuggestions");
    if (!matches.length) {
        panel.innerHTML = `<div class="suggestion-item">未找到对应诗人</div>`;
        panel.style.display = "block";
        state.suggestionIndex = -1;
        return;
    }
    panel.innerHTML = matches.slice(0, 8).map((poet, idx) => `
        <div class="suggestion-item${idx === state.suggestionIndex ? " highlighted" : ""}" data-id="${poet.id}">
            <strong>${escapeHtml(pick(poet, ["name"], "未知"))}</strong><br>
            <small style="color: var(--text-secondary);">${escapeHtml(pick(poet, ["shortName", "short_name", "honorific"], "暂无别称"))}</small>
        </div>
    `).join("");
    panel.style.display = "block";

    panel.querySelectorAll(".suggestion-item[data-id]").forEach((item) => {
        item.addEventListener("click", () => {
            const poet = state.poets.find((p) => Number(p.id) === Number(item.getAttribute("data-id")));
            if (poet) {
                renderPoetToPage(poet);
                setEmpty(false);
            }
            hideSuggestions();
        });
    });
}

function buildPoems(poetId) {
    const rows = state.poems
        .filter((p) => Number(pick(p, ["poetId", "poet_id"], 0)) === Number(poetId))
        .sort((a, b) => Number(pick(a, ["creationYear", "creation_year"], 0)) - Number(pick(b, ["creationYear", "creation_year"], 0)));
    if (!rows.length) return "<p class='sub-empty'>暂无诗作数据</p>";
    return rows.map((poem) => `
        <div class="poem-card-horizontal">
            <div class="poem-title-horizontal">
                ${escapeHtml(pick(poem, ["title"], "无题"))}
                <span class="poem-year-horizontal">${escapeHtml(pick(poem, ["creationYear", "creation_year"], "年代不详"))}</span>
            </div>
            <div class="poem-content-horizontal">
                ${escapeHtml(pick(poem, ["content"], "暂无内容")).replace(/\n/g, "<br>")}
            </div>
        </div>
    `).join("");
}

function buildLives(poetId) {
    const rows = state.lives
        .filter((l) => Number(pick(l, ["poetId", "poet_id"], 0)) === Number(poetId))
        .sort((a, b) => {
            const y = Number(pick(a, ["eventYear", "event_year"], 0)) - Number(pick(b, ["eventYear", "event_year"], 0));
            return y !== 0 ? y : Number(pick(a, ["sortOrder", "sort_order"], 0)) - Number(pick(b, ["sortOrder", "sort_order"], 0));
        });
    if (!rows.length) return "<p class='sub-empty'>暂无生平数据</p>";
    return rows.map((life) => `
        <div class="timeline-item">
            <div class="timeline-year">${escapeHtml(pick(life, ["eventYear", "event_year"], ""))}</div>
            <div class="timeline-event">${escapeHtml(pick(life, ["description"], ""))}</div>
        </div>
    `).join("");
}

function buildLivesHorizontal(poetId) {
    const rows = state.lives
        .filter((l) => Number(pick(l, ["poetId", "poet_id"], 0)) === Number(poetId))
        .sort((a, b) => {
            const y = Number(pick(a, ["eventYear", "event_year"], 0)) - Number(pick(b, ["eventYear", "event_year"], 0));
            return y !== 0 ? y : Number(pick(a, ["sortOrder", "sort_order"], 0)) - Number(pick(b, ["sortOrder", "sort_order"], 0));
        });
    if (!rows.length) return "<p class='sub-empty'>暂无生平数据</p>";
    return rows.map((life) => `
        <div class="timeline-milestone">
            <div class="timeline-year-horizontal">${escapeHtml(pick(life, ["eventYear", "event_year"], ""))}</div>
            <div class="timeline-event-horizontal">
                ${escapeHtml(pick(life, ["description"], ""))}
            </div>
        </div>
    `).join("");
}

function renderPoetToPage(poet) {
    if (!poet) return;
    state.currentPoet = poet;
    const name = pick(poet, ["name"], "未知");
    document.querySelector(".nav-brand").textContent = name;
    document.querySelector(".hero-title").textContent = name;
    document.querySelector(".hero-subtitle").textContent = pick(poet, ["shortName", "short_name", "honorific"], "先贤");
    document.querySelector(".default-text").textContent = String(name).slice(0, 1);

    document.getElementById("profileName").textContent = name;
    document.getElementById("profileShortName").textContent = pick(poet, ["shortName", "short_name"], "暂无");
    document.getElementById("profileBirthdeath").textContent = pick(poet, ["birthdeath", "birthDeath"], "未知");
    document.getElementById("profileBirthPlace").textContent = pick(poet, ["birthPlace", "birth_place"], "未知");
    document.getElementById("profileHonorific").textContent = pick(poet, ["honorific"], "暂无");
    document.getElementById("profileWorksCount").textContent = pick(poet, ["worksCount", "works_count"], "暂无");

    document.getElementById("introTitle").textContent = pick(poet, ["specialIntroduction", "special_introduction", "honorific"], "人物简介");
    document.getElementById("introText").textContent = pick(poet, ["introduction", "biography"], "暂无简介");

    const poemCount = state.poems.filter((p) => Number(pick(p, ["poetId", "poet_id"], 0)) === Number(poet.id)).length;
    const birthdeath = pick(poet, ["birthdeath", "birthDeath"], "未知");
    const age = getAgeFromPoet(poet);
    const worksCount = pick(poet, ["worksCount", "works_count"], "");

    document.getElementById("statTotalPoets").textContent = formatWorksCount(worksCount, poemCount);
    document.getElementById("statPoemsCount").textContent = String(age);
    document.getElementById("statLivesCount").textContent = String(birthdeath);

    const poemsContainer = document.getElementById("poemsContainer");
    poemsContainer.innerHTML = buildPoems(poet.id);
    poemsContainer.style.alignItems = "stretch";
    poemsContainer.style.justifyContent = "flex-start";

    const timelineContainer = document.getElementById("timelineContainer");
    timelineContainer.innerHTML = buildLivesHorizontal(poet.id);
    timelineContainer.removeAttribute("style");
}

function bindEvents() {
    const searchInput = document.getElementById("searchInput");
    searchInput.addEventListener("input", (e) => {
        const kw = e.target.value.trim().toLowerCase();
        if (!kw) {
            const liBai = state.poets.find((p) => String(pick(p, ["name"], "")).includes("李白")) || state.poets[0];
            setEmpty(false);
            renderPoetToPage(liBai);
            hideSuggestions();
            return;
        }
        const matches = getMatches(kw);
        state.suggestionIndex = matches.length ? 0 : -1;
        renderSuggestions(matches);
        if (matches.length) {
            setEmpty(false);
            renderPoetToPage(matches[0]);
        } else {
            setEmpty(true);
        }
    });

    searchInput.addEventListener("keydown", (e) => {
        const kw = normalizeText(searchInput.value);
        if (!kw) return;
        const matches = getMatches(kw).slice(0, 8);
        if (!matches.length) return;

        if (e.key === "ArrowDown") {
            e.preventDefault();
            state.suggestionIndex = Math.min(state.suggestionIndex + 1, matches.length - 1);
            renderSuggestions(matches);
            return;
        }
        if (e.key === "ArrowUp") {
            e.preventDefault();
            state.suggestionIndex = Math.max(state.suggestionIndex - 1, 0);
            renderSuggestions(matches);
            return;
        }
        if (e.key === "Enter") {
            e.preventDefault();
            const target = matches[Math.max(state.suggestionIndex, 0)];
            if (target) {
                renderPoetToPage(target);
                setEmpty(false);
                hideSuggestions();
            }
            return;
        }
        if (e.key === "Escape") {
            hideSuggestions();
        }
    });

    document.addEventListener("click", (e) => {
        const panel = document.getElementById("searchSuggestions");
        if (!searchInput.contains(e.target) && !panel.contains(e.target)) {
            hideSuggestions();
        }
    });
}

async function init() {
    setLoading(true);
    setEmpty(false);
    try {
        const [poetRes, lifeRes, poemRes] = await Promise.all([
            requestJSON(`${API_BASE_URL}${API_PATHS.poets}`),
            requestJSON(`${API_BASE_URL}${API_PATHS.lives}`),
            requestJSON(`${API_BASE_URL}${API_PATHS.poems}`)
        ]);

        const poets = parseResultData(poetRes);
        const lives = parseResultData(lifeRes);
        const poems = parseResultData(poemRes);

        if (!poets.ok || !lives.ok || !poems.ok) {
            throw new Error(poets.message || lives.message || poems.message || "接口数据异常");
        }

        state.poets = poets.data;
        state.lives = lives.data;
        state.poems = poems.data;
        const liBai = state.poets.find((p) => String(pick(p, ["name"], "")).includes("李白")) || state.poets[0];
        renderPoetToPage(liBai);
    } catch (err) {
        console.error(err);
        setEmpty(true);
        alert("加载失败：" + err.message);
    } finally {
        setLoading(false);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    bindEvents();
    init();
});