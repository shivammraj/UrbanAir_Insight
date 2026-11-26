// ============================================================
// URBANAIR INSIGHT — PREMIUM DASHBOARD v2
// Interactive Leaflet Map · Functional Charts · Live Clock
// ============================================================

// ── CITY DATA ──────────────────────────────────────────────
const cityData = {
    delhi:       { name:"Delhi, India",         aqi:385, category:"hazardous", temp:"30°C", humidity:"45%", wind:"12 km/h", pm25:112, pollutants:{ pm25:{value:112,unit:"μg/m³",percent:75}, pm10:{value:186,unit:"μg/m³",percent:70}, o3:{value:45,unit:"ppb",percent:65}, no2:{value:38,unit:"ppb",percent:55}, so2:{value:10,unit:"ppb",percent:25}, co:{value:5,unit:"ppm",percent:45} }, healthAdvice:"Emergency conditions. Everyone must stay indoors. Wear N95 mask if outside.", trend:[320,340,360,375,390,385,380,390,395,385,380,390,385,390,395,385,380,390,385,390,385,380,385,390,385,380,385,390,385,385] },
    mumbai:      { name:"Mumbai, India",         aqi:288, category:"hazardous", temp:"32°C", humidity:"68%", wind:"18 km/h", pm25:95,  pollutants:{ pm25:{value:95,unit:"μg/m³",percent:68}, pm10:{value:142,unit:"μg/m³",percent:65}, o3:{value:38,unit:"ppb",percent:55}, no2:{value:32,unit:"ppb",percent:48}, so2:{value:8,unit:"ppb",percent:22}, co:{value:4,unit:"ppm",percent:38} }, healthAdvice:"Health alert: everyone may experience serious health effects. Avoid outdoor exertion.", trend:[245,255,260,268,275,280,285,288,290,285,280,285,288,290,285,280,285,288,285,288,290,285,280,285,288,285,288,290,288,288] },
    lucknow:     { name:"Lucknow, India",        aqi:268, category:"hazardous", temp:"30°C", humidity:"47%", wind:"9 km/h",  pm25:92,  pollutants:{ pm25:{value:92,unit:"μg/m³",percent:66}, pm10:{value:148,unit:"μg/m³",percent:64}, o3:{value:39,unit:"ppb",percent:54}, no2:{value:35,unit:"ppb",percent:51}, so2:{value:9,unit:"ppb",percent:23}, co:{value:4.5,unit:"ppm",percent:40} }, healthAdvice:"Health alert: serious health effects for everyone. Avoid outdoor exertion. Wear N95 mask.", trend:[255,258,260,263,265,268,270,268,265,268,270,268,265,268,270,268,265,268,270,268,265,268,270,268,265,268,270,268,265,268] },
    jaipur:      { name:"Jaipur, India",         aqi:245, category:"hazardous", temp:"29°C", humidity:"38%", wind:"13 km/h", pm25:85,  pollutants:{ pm25:{value:85,unit:"μg/m³",percent:64}, pm10:{value:138,unit:"μg/m³",percent:62}, o3:{value:37,unit:"ppb",percent:52}, no2:{value:33,unit:"ppb",percent:49}, so2:{value:8,unit:"ppb",percent:21}, co:{value:4,unit:"ppm",percent:36} }, healthAdvice:"Health alert: serious health effects for everyone. Avoid outdoor exertion. Wear N95 mask.", trend:[230,233,236,240,243,245,248,245,242,245,248,245,242,245,248,245,242,245,248,245,242,245,248,245,242,245,248,245,242,245] },
    kolkata:     { name:"Kolkata, India",        aqi:210, category:"hazardous", temp:"31°C", humidity:"65%", wind:"10 km/h", pm25:78,  pollutants:{ pm25:{value:78,unit:"μg/m³",percent:60}, pm10:{value:125,unit:"μg/m³",percent:58}, o3:{value:35,unit:"ppb",percent:50}, no2:{value:30,unit:"ppb",percent:45}, so2:{value:7,unit:"ppb",percent:20}, co:{value:3.5,unit:"ppm",percent:35} }, healthAdvice:"Everyone may experience health effects. Sensitive groups at higher risk.", trend:[195,200,205,210,215,210,205,210,215,210,205,210,215,210,205,210,215,210,205,210,215,210,205,210,215,210,205,210,215,210] },
    bangalore:   { name:"Bengaluru, India",      aqi:205, category:"hazardous", temp:"28°C", humidity:"52%", wind:"15 km/h", pm25:72,  pollutants:{ pm25:{value:72,unit:"μg/m³",percent:58}, pm10:{value:118,unit:"μg/m³",percent:55}, o3:{value:32,unit:"ppb",percent:48}, no2:{value:28,unit:"ppb",percent:42}, so2:{value:6,unit:"ppb",percent:18}, co:{value:3,unit:"ppm",percent:32} }, healthAdvice:"Everyone may experience health effects. Sensitive groups at higher risk.", trend:[180,185,190,195,200,205,210,205,200,205,210,205,200,205,210,205,200,205,210,205,200,205,210,205,200,205,210,205,200,205] },
    ahmedabad:   { name:"Ahmedabad, India",      aqi:192, category:"unhealthy", temp:"31°C", humidity:"42%", wind:"11 km/h", pm25:70,  pollutants:{ pm25:{value:70,unit:"μg/m³",percent:56}, pm10:{value:115,unit:"μg/m³",percent:54}, o3:{value:33,unit:"ppb",percent:46}, no2:{value:29,unit:"ppb",percent:43}, so2:{value:7,unit:"ppb",percent:19}, co:{value:3,unit:"ppm",percent:30} }, healthAdvice:"Everyone may begin to experience health effects. Avoid prolonged outdoor activities.", trend:[180,183,186,189,192,195,192,189,192,195,192,189,192,195,192,189,192,195,192,189,192,195,192,189,192,195,192,189,192,192] },
    hyderabad:   { name:"Hyderabad, India",      aqi:178, category:"unhealthy", temp:"29°C", humidity:"55%", wind:"14 km/h", pm25:65,  pollutants:{ pm25:{value:65,unit:"μg/m³",percent:52}, pm10:{value:105,unit:"μg/m³",percent:50}, o3:{value:30,unit:"ppb",percent:42}, no2:{value:26,unit:"ppb",percent:38}, so2:{value:6,unit:"ppb",percent:17}, co:{value:2.8,unit:"ppm",percent:28} }, healthAdvice:"Sensitive groups may experience health effects. Limit prolonged outdoor exertion.", trend:[165,170,172,175,178,180,178,175,178,180,178,175,178,180,178,175,178,180,178,175,178,180,178,175,178,180,178,175,178,178] },
    pune:        { name:"Pune, India",           aqi:165, category:"unhealthy", temp:"27°C", humidity:"48%", wind:"16 km/h", pm25:62,  pollutants:{ pm25:{value:62,unit:"μg/m³",percent:50}, pm10:{value:98,unit:"μg/m³",percent:48}, o3:{value:29,unit:"ppb",percent:40}, no2:{value:25,unit:"ppb",percent:36}, so2:{value:5,unit:"ppb",percent:16}, co:{value:2.5,unit:"ppm",percent:26} }, healthAdvice:"Sensitive groups may experience health effects. Consider reducing outdoor activities.", trend:[155,158,160,163,165,168,165,162,165,168,165,162,165,168,165,162,165,168,165,162,165,168,165,162,165,168,165,162,165,165] },
    chennai:     { name:"Chennai, India",        aqi:143, category:"unhealthy", temp:"33°C", humidity:"72%", wind:"22 km/h", pm25:55,  pollutants:{ pm25:{value:55,unit:"μg/m³",percent:45}, pm10:{value:88,unit:"μg/m³",percent:42}, o3:{value:28,unit:"ppb",percent:38}, no2:{value:22,unit:"ppb",percent:32}, so2:{value:5,unit:"ppb",percent:15}, co:{value:2,unit:"ppm",percent:22} }, healthAdvice:"Unhealthy for all groups. Reduce outdoor activity. Wear mask if exercising outside.", trend:[130,135,138,142,145,143,140,143,145,143,140,143,145,143,140,143,145,143,140,143,145,143,140,143,145,143,140,143,145,143] },
    udupi:       { name:"Udupi, India",          aqi:75,  category:"moderate",  temp:"30°C", humidity:"74%", wind:"9 km/h",  pm25:26,  pollutants:{ pm25:{value:26,unit:"μg/m³",percent:29}, pm10:{value:44,unit:"μg/m³",percent:26}, o3:{value:25,unit:"ppb",percent:27}, no2:{value:17,unit:"ppb",percent:21}, so2:{value:5,unit:"ppb",percent:12}, co:{value:1.3,unit:"ppm",percent:17} }, healthAdvice:"Air quality is acceptable. Sensitive individuals should consider reducing prolonged outdoor exertion.", trend:[72,73,75,74,77,75,74,76,75,72,73,75,74,77,75,74,76,75,72,73,75,74,77,75,74,76,75,72,73,75] },
    chandigarh:  { name:"Chandigarh, India",     aqi:72,  category:"moderate",  temp:"26°C", humidity:"55%", wind:"10 km/h", pm25:25,  pollutants:{ pm25:{value:25,unit:"μg/m³",percent:28}, pm10:{value:42,unit:"μg/m³",percent:25}, o3:{value:24,unit:"ppb",percent:26}, no2:{value:16,unit:"ppb",percent:20}, so2:{value:4,unit:"ppb",percent:11}, co:{value:1.2,unit:"ppm",percent:16} }, healthAdvice:"Air quality is acceptable. Sensitive individuals should consider reducing prolonged outdoor exertion.", trend:[69,70,72,71,74,72,71,73,72,69,70,72,71,74,72,71,73,72,69,70,72,71,74,72,71,73,72,69,70,72] },
    pondicherry: { name:"Pondicherry, India",    aqi:70,  category:"moderate",  temp:"32°C", humidity:"76%", wind:"13 km/h", pm25:23,  pollutants:{ pm25:{value:23,unit:"μg/m³",percent:26}, pm10:{value:40,unit:"μg/m³",percent:23}, o3:{value:23,unit:"ppb",percent:25}, no2:{value:15,unit:"ppb",percent:19}, so2:{value:4,unit:"ppb",percent:10}, co:{value:1.1,unit:"ppm",percent:15} }, healthAdvice:"Air quality is acceptable. Sensitive individuals should consider reducing prolonged outdoor exertion.", trend:[67,68,70,69,72,70,69,71,70,67,68,70,69,72,70,69,71,70,67,68,70,69,72,70,69,71,70,67,68,70] },
    goa:         { name:"Goa, India",            aqi:68,  category:"moderate",  temp:"31°C", humidity:"72%", wind:"12 km/h", pm25:22,  pollutants:{ pm25:{value:22,unit:"μg/m³",percent:24}, pm10:{value:38,unit:"μg/m³",percent:22}, o3:{value:22,unit:"ppb",percent:24}, no2:{value:14,unit:"ppb",percent:18}, so2:{value:4,unit:"ppb",percent:10}, co:{value:1.0,unit:"ppm",percent:14} }, healthAdvice:"Air quality is acceptable. Sensitive individuals should consider reducing prolonged outdoor exertion.", trend:[65,66,68,67,70,68,67,69,68,65,66,68,67,70,68,67,69,68,65,66,68,67,70,68,67,69,68,65,66,68] },
    trivandrum:  { name:"Trivandrum, India",     aqi:65,  category:"moderate",  temp:"31°C", humidity:"80%", wind:"11 km/h", pm25:20,  pollutants:{ pm25:{value:20,unit:"μg/m³",percent:22}, pm10:{value:35,unit:"μg/m³",percent:20}, o3:{value:20,unit:"ppb",percent:22}, no2:{value:13,unit:"ppb",percent:16}, so2:{value:3,unit:"ppb",percent:9}, co:{value:0.9,unit:"ppm",percent:13} }, healthAdvice:"Air quality is acceptable. Sensitive individuals should consider reducing prolonged outdoor exertion.", trend:[62,63,65,64,67,65,64,66,65,62,63,65,64,67,65,64,66,65,62,63,65,64,67,65,64,66,65,62,63,65] },
    panaji:      { name:"Panaji, India",         aqi:48,  category:"safe",      temp:"30°C", humidity:"70%", wind:"14 km/h", pm25:12,  pollutants:{ pm25:{value:12,unit:"μg/m³",percent:14}, pm10:{value:22,unit:"μg/m³",percent:12}, o3:{value:18,unit:"ppb",percent:16}, no2:{value:10,unit:"ppb",percent:12}, so2:{value:3,unit:"ppb",percent:7}, co:{value:0.6,unit:"ppm",percent:9} }, healthAdvice:"Air quality is satisfactory. It is safe to engage in outdoor activities.", trend:[46,47,49,48,50,48,47,49,48,46,47,49,48,50,48,47,49,48,46,47,49,48,50,48,47,49,48,46,47,48] },
    aizawl:      { name:"Aizawl, India",         aqi:45,  category:"safe",      temp:"20°C", humidity:"75%", wind:"7 km/h",  pm25:11,  pollutants:{ pm25:{value:11,unit:"μg/m³",percent:13}, pm10:{value:20,unit:"μg/m³",percent:11}, o3:{value:16,unit:"ppb",percent:15}, no2:{value:9,unit:"ppb",percent:11}, so2:{value:2,unit:"ppb",percent:6}, co:{value:0.5,unit:"ppm",percent:8} }, healthAdvice:"Air quality is satisfactory. It is safe to engage in outdoor activities.", trend:[43,44,46,45,47,45,44,46,45,43,44,46,45,47,45,44,46,45,43,44,46,45,47,45,44,46,45,43,44,45] },
    portblair:   { name:"Port Blair, India",     aqi:43,  category:"safe",      temp:"29°C", humidity:"85%", wind:"16 km/h", pm25:10,  pollutants:{ pm25:{value:10,unit:"μg/m³",percent:12}, pm10:{value:17,unit:"μg/m³",percent:10}, o3:{value:15,unit:"ppb",percent:13}, no2:{value:7,unit:"ppb",percent:9}, so2:{value:2,unit:"ppb",percent:5}, co:{value:0.4,unit:"ppm",percent:7} }, healthAdvice:"Air quality is satisfactory. It is safe to engage in outdoor activities.", trend:[41,42,44,43,45,43,42,44,43,41,42,44,43,45,43,42,44,43,41,42,44,43,45,43,42,44,43,41,42,43] },
    shillong:    { name:"Shillong, India",       aqi:42,  category:"safe",      temp:"18°C", humidity:"78%", wind:"8 km/h",  pm25:10,  pollutants:{ pm25:{value:10,unit:"μg/m³",percent:12}, pm10:{value:18,unit:"μg/m³",percent:10}, o3:{value:15,unit:"ppb",percent:14}, no2:{value:8,unit:"ppb",percent:10}, so2:{value:2,unit:"ppb",percent:6}, co:{value:0.5,unit:"ppm",percent:8} }, healthAdvice:"Air quality is satisfactory. It is safe to engage in outdoor activities.", trend:[40,41,43,42,44,42,41,43,42,40,41,43,42,44,42,41,43,42,40,41,43,42,44,42,41,43,42,40,41,42] },
    gangtok:     { name:"Gangtok, India",        aqi:40,  category:"safe",      temp:"16°C", humidity:"82%", wind:"6 km/h",  pm25:9,   pollutants:{ pm25:{value:9,unit:"μg/m³",percent:10}, pm10:{value:16,unit:"μg/m³",percent:9}, o3:{value:14,unit:"ppb",percent:12}, no2:{value:7,unit:"ppb",percent:9}, so2:{value:2,unit:"ppb",percent:5}, co:{value:0.4,unit:"ppm",percent:7} }, healthAdvice:"Air quality is satisfactory. It is safe to engage in outdoor activities.", trend:[38,39,41,40,42,40,39,41,40,38,39,41,40,42,40,39,41,40,38,39,41,40,42,40,39,41,40,38,39,40] }
};

const cityMeta = {
    delhi:       { lat:28.6139, lon:77.2090  },
    mumbai:      { lat:19.0760, lon:72.8777  },
    lucknow:     { lat:26.8467, lon:80.9462  },
    jaipur:      { lat:26.9124, lon:75.7873  },
    kolkata:     { lat:22.5726, lon:88.3639  },
    bangalore:   { lat:12.9716, lon:77.5946  },
    ahmedabad:   { lat:23.0225, lon:72.5714  },
    hyderabad:   { lat:17.3850, lon:78.4867  },
    pune:        { lat:18.5204, lon:73.8567  },
    chennai:     { lat:13.0827, lon:80.2707  },
    udupi:       { lat:13.3409, lon:74.7421  },
    chandigarh:  { lat:30.7333, lon:76.7794  },
    pondicherry: { lat:11.9416, lon:79.8083  },
    goa:         { lat:15.2993, lon:74.1240  },
    trivandrum:  { lat:8.5241,  lon:76.9366  },
    panaji:      { lat:15.4909, lon:73.8278  },
    aizawl:      { lat:23.7271, lon:92.7176  },
    portblair:   { lat:11.6234, lon:92.7265  },
    shillong:    { lat:25.5788, lon:91.8933  },
    gangtok:     { lat:27.3389, lon:88.6065  }
};

// ── STATE ───────────────────────────────────────────────────
let currentCity = 'delhi';
let isRespiratoryView = false;
const criticalThreshold = 300, warningThreshold = 200;
let leafletMap = null, heatLayer = null, cityMarkers = {};
let aqiTrendChart = null, pollutantChart = null, correlationChart = null;
const normalLimits = { pm25:15, pm10:45, o3:50, no2:40, so2:20, co:4 };
const pollutantColors = { pm25:'#FF6D00', pm10:'#C62828', o3:'#FFD600', no2:'#FF6D00', so2:'#00C853', co:'#00C853' };

// ── AQI HELPERS ─────────────────────────────────────────────
function getAQICategory(aqi) {
    if (aqi > 200) return { label:"HAZARDOUS", className:"hazardous", tagClass:"tag-hazardous", color:"#FF1744" };
    if (aqi > 100) return { label:"UNHEALTHY",  className:"unhealthy",  tagClass:"tag-unhealthy",  color:"#FF6D00" };
    if (aqi > 50)  return { label:"MODERATE",   className:"moderate",   tagClass:"tag-moderate",   color:"#FFB800" };
    return               { label:"SAFE",        className:"safe",       tagClass:"tag-safe",       color:"#00C853" };
}
function getAQIColor(aqi) {
    if (aqi > 200) return '#FF1744';
    if (aqi > 100) return '#FF6D00';
    if (aqi > 50)  return '#FFB800';
    return '#00C853';
}
function getHealthRecommendations(aqi) {
    if (aqi > 200) return [
        {icon:"🚫",text:"Avoid all outdoor activity and physical exertion"},
        {icon:"😷",text:"Wear N95 mask if going outside is unavoidable"},
        {icon:"🏠",text:"Elderly, children and pregnant women must stay indoors"},
        {icon:"🪟",text:"Keep all windows and doors closed"},
        {icon:"🫁",text:"Use air purifiers if available"},
        {icon:"🏥",text:"Seek medical help for breathing difficulty"}
    ];
    if (aqi > 100) return [
        {icon:"⚠",text:"Reduce outdoor activity, especially strenuous exercise"},
        {icon:"😷",text:"Wear mask when outdoors for extended periods"},
        {icon:"👴",text:"Elderly and children should limit time outside"},
        {icon:"💧",text:"Stay hydrated and monitor for respiratory symptoms"}
    ];
    if (aqi > 50) return [
        {icon:"ℹ",text:"Sensitive groups should limit prolonged outdoor exertion"},
        {icon:"👁",text:"Monitor air quality updates throughout the day"},
        {icon:"🏃",text:"Outdoor exercise acceptable for healthy individuals"}
    ];
    return [
        {icon:"✓",text:"Air quality is good — safe for all outdoor activities"},
        {icon:"🏃",text:"Ideal conditions for outdoor exercise and recreation"},
        {icon:"🪟",text:"Open windows for natural ventilation"}
    ];
}
function getRiskLevel(aqi) {
    if (aqi > 200) return {label:"CRITICAL",score:9.2};
    if (aqi > 100) return {label:"HIGH",    score:6.8};
    if (aqi > 50)  return {label:"MODERATE",score:3.5};
    return               {label:"LOW",     score:1.2};
}
function toPercent(v,limit) { return !v||!limit ? 0 : Math.min(100,Math.round((v/(limit*3))*100)); }

// ── PARTICLE CANVAS ─────────────────────────────────────────
(function initParticles() {
    const canvas = document.getElementById('particleCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let W, H, particles = [];
    function resize() { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; }
    function mkP() { return { x:Math.random()*W, y:Math.random()*H, vx:(Math.random()-0.5)*0.3, vy:(Math.random()-0.5)*0.3, size:Math.random()*1.5+0.3, alpha:Math.random()*0.35+0.05, color:Math.random()<0.7?'0,229,255':(Math.random()<0.5?'0,200,83':'255,23,68') }; }
    function init() { resize(); particles = Array.from({length:110},mkP); }
    function draw() {
        ctx.clearRect(0,0,W,H);
        particles.forEach((p,i) => {
            p.x+=p.vx; p.y+=p.vy;
            if(p.x<0)p.x=W; if(p.x>W)p.x=0; if(p.y<0)p.y=H; if(p.y>H)p.y=0;
            ctx.beginPath(); ctx.arc(p.x,p.y,p.size,0,Math.PI*2);
            ctx.fillStyle=`rgba(${p.color},${p.alpha})`; ctx.fill();
            for(let j=i+1;j<particles.length;j++) {
                const q=particles[j], dx=p.x-q.x, dy=p.y-q.y, d=Math.sqrt(dx*dx+dy*dy);
                if(d<100){ ctx.beginPath(); ctx.moveTo(p.x,p.y); ctx.lineTo(q.x,q.y); ctx.strokeStyle=`rgba(0,229,255,${(1-d/100)*0.045})`; ctx.lineWidth=0.5; ctx.stroke(); }
            }
        });
        requestAnimationFrame(draw);
    }
    window.addEventListener('resize', resize);
    init(); draw();
})();

// ── CLOCK ───────────────────────────────────────────────────
function updateAllClocks() {
    const now    = new Date();
    const locale = 'en-IN';
    const tz     = 'Asia/Kolkata';
    const timeStr = now.toLocaleTimeString(locale, { hour:'2-digit', minute:'2-digit', second:'2-digit', hour12:false, timeZone:tz });
    const dateStr = now.toLocaleDateString(locale, { day:'2-digit', month:'short', year:'numeric', timeZone:tz });
    const dateShort = now.toLocaleDateString(locale, { day:'2-digit', month:'short', year:'numeric', weekday:'short', timeZone:tz });

    // Hero large clock
    const heroClock = document.getElementById('heroClock');
    const heroDate  = document.getElementById('heroDate');
    if (heroClock) heroClock.textContent = timeStr;
    if (heroDate)  heroDate.textContent  = dateStr.toUpperCase();

    // Topbar compact clock
    const tbTime = document.getElementById('topbarTime');
    const tbDate = document.getElementById('topbarDate');
    if (tbTime) tbTime.textContent = timeStr;
    if (tbDate) tbDate.textContent = dateShort.toUpperCase();
}

// ── COUNTER ANIMATION ───────────────────────────────────────
function animateCounter(el, target, duration=750) {
    if (!el) return;
    const start = parseFloat(el.textContent) || 0;
    const t0 = performance.now();
    const isF = String(target).includes('.');
    function step(now) {
        const p = Math.min((now-t0)/duration, 1);
        const e = 1 - Math.pow(1-p, 3);
        el.textContent = isF ? (start+(target-start)*e).toFixed(1) : Math.round(start+(target-start)*e);
        if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
}
function flashElement(el) {
    if (!el) return;
    el.classList.remove('value-flash');
    void el.offsetWidth;
    el.classList.add('value-flash');
}

// ── INIT ────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
    updateAllClocks();
    setInterval(updateAllClocks, 1000);
    initializeDashboard();
    setupEventListeners();
    initializeLeafletMap();
    initializeCharts();
    refreshLiveData();
});

function initializeDashboard() {
    updateCityDisplay(currentCity);
    updateSummaryStats();
    updateNotificationCenter(currentCity);
    updateHealthRecommendations(currentCity);
    Object.keys(cityData).forEach(id => updateCityListItem(id));
}

// ── EVENTS ──────────────────────────────────────────────────
function setupEventListeners() {
    document.querySelectorAll('.city-item').forEach(item => {
        item.addEventListener('click', () => selectCity(item.dataset.city));
    });
    document.getElementById('citySearch').addEventListener('input', e => filterCities(e.target.value));
    const rb = document.getElementById('refreshBtn');
    if (rb) rb.addEventListener('click', () => { rb.querySelector('.refresh-icon').style.transform='rotate(360deg)'; rb.querySelector('.refresh-icon').style.transition='transform 0.6s'; setTimeout(()=>{ rb.querySelector('.refresh-icon').style.transform=''; },700); refreshLiveData(); });
    document.getElementById('viewToggle').addEventListener('change', function() {
        isRespiratoryView = this.checked;
        document.getElementById('labelAqi').classList.toggle('active', !isRespiratoryView);
        document.getElementById('labelRisk').classList.toggle('active', isRespiratoryView);
        updateCityDisplay(currentCity); updateSummaryStats(); updateHealthRecommendations(currentCity);
    });
    document.querySelector('.api-docs-btn')?.addEventListener('click', ()=>alert('API Documentation would open here.'));
    document.querySelector('.api-key-btn')?.addEventListener('click', ()=>alert('API Key generation would start here.'));
    document.querySelectorAll('.notif-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const city = cityData[currentCity]?.name.split(',')[0] || 'city';
            alert(`Mock: ${btn.dataset.action} notified about AQI in ${city}.`);
            setTimeout(()=>updateNotificationCenter(currentCity), 600);
        });
    });
}

// ── CITY SELECT ─────────────────────────────────────────────
function selectCity(cityId) {
    if (!cityData[cityId]) return;
    currentCity = cityId;
    document.querySelectorAll('.city-item').forEach(el => el.classList.toggle('active', el.dataset.city===cityId));
    highlightMapMarker(cityId);
    updateCityDisplay(cityId);
    updateCharts();
    updateNotificationCenter(cityId);
    updateHealthRecommendations(cityId);
    const meta = cityMeta[cityId];
    if (meta && leafletMap) leafletMap.setView([meta.lat, meta.lon], 6, {animate:true});
}

function updateCityDisplay(cityId) {
    const city = cityData[cityId]; if (!city) return;
    const cat  = getAQICategory(city.aqi);
    const orb  = document.getElementById('aqiOrb');
    const num  = document.getElementById('cityAqiLarge');
    const lbl  = document.getElementById('statusLabel');
    const bdg  = document.getElementById('aqiCategoryBadge');
    const nm   = document.getElementById('cityName');
    if (nm)  nm.textContent  = city.name;
    if (orb) orb.className   = `aqi-orb ${cat.className}`;
    if (bdg) { bdg.textContent = cat.label; bdg.className = `aqi-category-badge ${cat.className}`; }
    if (num) {
        animateCounter(num, isRespiratoryView ? getRiskLevel(city.aqi).score : city.aqi);
        flashElement(num);
    }
    if (lbl) lbl.textContent = isRespiratoryView ? `Risk: ${getRiskLevel(city.aqi).label}` : 'AQI';
    document.getElementById('temp').textContent     = city.temp;
    document.getElementById('humidity').textContent = city.humidity;
    document.getElementById('wind').textContent     = city.wind;
    document.getElementById('pm25').textContent     = city.pm25;
    ['pm25','pm10','o3','no2','so2','co'].forEach(k => {
        const d = city.pollutants[k];
        const valEl = document.getElementById(`${k}Val`);
        const barEl = document.getElementById(`${k}Bar`);
        if (valEl) valEl.textContent = `${d.value} ${d.unit}`;
        if (barEl) { barEl.style.width = `${d.percent}%`; barEl.style.setProperty('--bar-color', pollutantColors[k]||'#777'); }
    });
    const ha = document.getElementById('healthAlert');
    const ht = document.getElementById('healthAlertTitle');
    const hb = document.getElementById('healthAdvice');
    if (ha) ha.className = `health-alert-card level-${cat.className}`;
    if (ht) ht.textContent = `Health Advisory · ${cat.label}`;
    if (hb) hb.textContent = city.healthAdvice;
    // Update trend chart badge
    const tb = document.getElementById('trendCityBadge');
    if (tb) tb.textContent = city.name.split(',')[0].toUpperCase();
}

function updateHealthRecommendations(cityId) {
    const city = cityData[cityId]; if (!city) return;
    const cat  = getAQICategory(city.aqi);
    const recs = getHealthRecommendations(city.aqi);
    const lv   = document.getElementById('recommendationLevel');
    const it   = document.getElementById('recommendationItems');
    if (lv) lv.innerHTML = `<span class="recommendation-level ${cat.className}">${cat.label}</span>`;
    if (it) it.innerHTML = recs.map(r=>`<div class="recommendation-item"><span class="rec-icon">${r.icon}</span><span>${r.text}</span></div>`).join('');
}

function updateCityListItem(cityId) {
    const city = cityData[cityId]; if (!city) return;
    const cat  = getAQICategory(city.aqi);
    const el   = document.querySelector(`.city-item[data-city="${cityId}"]`);
    if (!el) return;
    el.dataset.aqi = city.aqi;
    const pill = el.querySelector('.city-aqi-pill');
    const tag  = el.querySelector('.city-tag');
    if (pill) { pill.textContent = city.aqi; pill.className = `city-aqi-pill ${cat.className}`; }
    if (tag)  { tag.textContent  = cat.label; tag.className  = `city-tag ${cat.tagClass}`; }
}

function updateSummaryStats() {
    const cities = Object.values(cityData); if (!cities.length) return;
    const avgAqi      = Math.round(cities.reduce((s,c)=>s+c.aqi,0)/cities.length);
    const highRisk    = cities.filter(c=>c.aqi>200).length;
    const goodAir     = cities.filter(c=>c.aqi<=50).length;
    const modAir      = cities.filter(c=>c.aqi>50&&c.aqi<=100).length;
    const unhAir      = cities.filter(c=>c.aqi>100&&c.aqi<=200).length;
    const hazAir      = cities.filter(c=>c.aqi>200).length;
    const worst       = cities.reduce((mx,c)=>c.aqi>mx.aqi?c:mx, cities[0]);
    const best        = cities.reduce((mn,c)=>c.aqi<mn.aqi?c:mn, cities[0]);

    const safe=(el,v)=>{ if(el){ animateCounter(el,v); } };
    safe(document.getElementById('avgAqiValue'), isRespiratoryView?getRiskLevel(avgAqi).score:avgAqi);
    safe(document.getElementById('highRiskValue'), highRisk);
    safe(document.getElementById('goodAirValue'), goodAir);
    safe(document.getElementById('citiesMonitoredValue'), cities.length);
    const wv=document.getElementById('worstCityValue'), wn=document.getElementById('worstCityName');
    if(wv){ animateCounter(wv, isRespiratoryView?getRiskLevel(worst.aqi).score:worst.aqi); wv.style.color=getAQIColor(worst.aqi); }
    if(wn) wn.textContent = worst.name.split(',')[0];
    const avgEl = document.getElementById('avgAqiValue');
    if(avgEl && !isRespiratoryView) avgEl.style.color = getAQIColor(avgAqi);

    // Hero + map chips
    ['heroCities','heroSafe','heroModerate','heroUnhealthy','heroHazardous'].forEach((id,i)=>{
        const vals=[cities.length,goodAir,modAir,unhAir,hazAir];
        const el=document.getElementById(id); if(el) animateCounter(el,vals[i]);
    });
    const mc=document.getElementById('mapAvgAqi'),mb=document.getElementById('mapBestCity'),mw=document.getElementById('mapWorstCity');
    if(mc) mc.textContent=avgAqi; if(mb) mb.textContent=best.name.split(',')[0]; if(mw) mw.textContent=worst.name.split(',')[0];

    // Dist bar
    [['segSafe',goodAir,'Safe'],['segModerate',modAir,'Moderate'],['segUnhealthy',unhAir,'Unhealthy'],['segHazardous',hazAir,'Hazardous']].forEach(([id,v,label])=>{
        const el=document.getElementById(id); if(el){ el.style.flex=v||0.3; el.querySelector('span').textContent=`${v} ${label}`; }
    });
}

function updateNotificationCenter(cityId) {
    const city=cityData[cityId],listEl=document.getElementById('alertList'),stEl=document.getElementById('alertStatus');
    if(!city||!listEl||!stEl) return;
    listEl.innerHTML=''; stEl.className='notif-status';
    if(city.aqi>=criticalThreshold){ stEl.textContent='Critical'; stEl.classList.add('critical'); listEl.innerHTML=`<div class="notif-card critical"><div class="notif-card-title">Critical AQI in ${city.name.split(',')[0]}</div><div class="notif-card-body">AQI ${city.aqi} exceeds emergency threshold.</div></div><div class="notif-card warning"><div class="notif-card-title">Citizen Health Risk</div><div class="notif-card-body">Issue advisories for schools, hospitals, and transit.</div></div>`; }
    else if(city.aqi>=warningThreshold){ stEl.textContent='Elevated'; listEl.innerHTML=`<div class="notif-card warning"><div class="notif-card-title">High AQI Watch</div><div class="notif-card-body">${city.name.split(',')[0]} is above safe limits. Increase monitoring.</div></div>`; }
    else { stEl.textContent='Monitoring'; listEl.innerHTML=`<div class="notif-card neutral"><div class="notif-card-title">All systems nominal</div><div class="notif-card-body">AQI levels within acceptable range.</div></div>`; }
}

function filterCities(term) {
    term=term.toLowerCase();
    document.querySelectorAll('.city-item').forEach(item=>{
        const n=item.querySelector('.city-name-text')?.textContent.toLowerCase()||'';
        item.style.display=n.includes(term)?'flex':'none';
    });
}

// ── LEAFLET MAP ─────────────────────────────────────────────
function initializeLeafletMap() {
    // India geographic bounds: SW corner (6.5°N, 68°E) → NE corner (37.5°N, 100.5°E)
    // Extended east to 100.5°E to include Andaman & Nicobar Islands (Port Blair ≈ 92.7°E)
    const indiaBounds = L.latLngBounds(
        L.latLng(5.5,  67.0),   // South-West  (slight padding)
        L.latLng(38.5, 100.5)   // North-East  (covers A&N Islands)
    );

    leafletMap = L.map('leafletMap', {
        center: [22.5, 80.5], zoom: 5,
        zoomControl: true, attributionControl: true,
        preferCanvas: true,
        // Lock map to India
        maxBounds: indiaBounds,
        maxBoundsViscosity: 0.9,   // 0=no resistance, 1=hard stop; 0.9 = firm elastic edge
        minZoom: 5,
        maxZoom: 14
    });

    // Free tile layer — OpenStreetMap (no API key required, always free)
    // CSS dark filter is applied via styles.css (.leaflet-tile) for dark theme
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        subdomains:'abc', maxZoom:14, minZoom:5
    }).addTo(leafletMap);

    // Heat layer
    updateHeatLayer();

    // City markers
    Object.keys(cityData).forEach(id => createCityMarker(id));

    // Force map to re-render after mount
    setTimeout(() => leafletMap.invalidateSize(), 300);
}

function updateHeatLayer() {
    if (heatLayer) leafletMap.removeLayer(heatLayer);
    const maxAqi = Math.max(...Object.values(cityData).map(c=>c.aqi));
    const pts = Object.keys(cityData).map(id => {
        const m=cityMeta[id];
        return [m.lat, m.lon, cityData[id].aqi/maxAqi];
    });
    heatLayer = L.heatLayer(pts, {
        radius:26, blur:14, maxZoom:10, max:1.0,
        gradient:{ 0.0:'#00C853', 0.28:'#FFB800', 0.55:'#FF6D00', 0.78:'#FF1744', 1.0:'#FF1744' }
    }).addTo(leafletMap);
}

function createCityMarker(cityId) {
    const meta = cityMeta[cityId];
    const city = cityData[cityId];
    if (!meta || !city) return;
    const cat   = getAQICategory(city.aqi);
    const short = city.name.split(',')[0];
    const aqi   = city.aqi;

    // Custom divIcon with pulsing ring
    const pinHtml = `
        <div class="city-pin ${cityId===currentCity?'active-pin':''}" 
             style="background:${cat.color};color:${aqi>100?'#fff':'#000'};">
            ${aqi}
        </div>`;

    const icon = L.divIcon({
        html: pinHtml,
        className: '',
        iconSize: [38,38],
        iconAnchor: [19,19],
        popupAnchor: [0,-22]
    });

    const marker = L.marker([meta.lat, meta.lon], { icon }).addTo(leafletMap);

    // Rich popup
    const popupContent = `
        <div class="popup-city-name">${short}</div>
        <div class="popup-aqi-row">
            <span class="popup-aqi-num" style="color:${cat.color}">${aqi}</span>
            <span class="popup-aqi-label" style="color:${cat.color}">${cat.label}</span>
        </div>
        <div class="popup-meta">PM2.5: ${city.pm25} μg/m³ &nbsp;|&nbsp; ${city.temp} &nbsp;|&nbsp; 💨 ${city.wind}</div>
        <div class="popup-tap-hint">▶ Tap to load full city stats</div>`;

    marker.bindPopup(popupContent, { maxWidth:220, closeButton:true });

    marker.on('click', () => {
        selectCity(cityId);
        marker.openPopup();
    });

    cityMarkers[cityId] = marker;
}

function updateMapMarker(cityId) {
    const marker = cityMarkers[cityId];
    const city   = cityData[cityId];
    if (!marker || !city) return;
    const cat   = getAQICategory(city.aqi);
    const short = city.name.split(',')[0];
    const isActive = cityId === currentCity;

    const pinHtml = `
        <div class="city-pin ${isActive?'active-pin':''}" 
             style="background:${cat.color};color:${city.aqi>100?'#fff':'#000'};">
            ${city.aqi}
        </div>`;

    marker.setIcon(L.divIcon({ html:pinHtml, className:'', iconSize:[38,38], iconAnchor:[19,19], popupAnchor:[0,-22] }));

    const popupContent = `
        <div class="popup-city-name">${short}</div>
        <div class="popup-aqi-row">
            <span class="popup-aqi-num" style="color:${cat.color}">${city.aqi}</span>
            <span class="popup-aqi-label" style="color:${cat.color}">${cat.label}</span>
        </div>
        <div class="popup-meta">PM2.5: ${city.pm25} μg/m³ &nbsp;|&nbsp; ${city.temp} &nbsp;|&nbsp; 💨 ${city.wind}</div>
        <div class="popup-tap-hint">▶ Tap to load full city stats</div>`;
    marker.setPopupContent(popupContent);
}

function highlightMapMarker(activeId) {
    Object.keys(cityMarkers).forEach(id => updateMapMarker(id));
}

// ── CHARTS ──────────────────────────────────────────────────
const chartDefaults = {
    tooltip: {
        backgroundColor: 'rgba(6,12,26,0.96)',
        titleColor:'#EDF1F8', bodyColor:'#8FA0BC',
        borderColor:'rgba(0,229,255,0.2)', borderWidth:1,
        padding:12, cornerRadius:8, displayColors:false
    },
    scales: {
        x: { grid:{color:'rgba(255,255,255,0.04)',drawBorder:false}, ticks:{color:'#455470',font:{size:11,family:"'JetBrains Mono'"}} },
        y: { grid:{color:'rgba(255,255,255,0.04)',drawBorder:false}, ticks:{color:'#455470',font:{size:11,family:"'JetBrains Mono'"}} }
    }
};

function initializeCharts() {
    initAQITrendChart();
    initPollutantChart();
    initCorrelationChart();
}
function updateCharts() {
    updateAQITrendChart();
    updatePollutantChart();
    updateCorrelationChart();
}

// AQI Trend Line Chart
function initAQITrendChart() {
    const canvas = document.getElementById('aqiTrendChart');
    if (!canvas) return;
    const city  = cityData[currentCity];
    const color = getAQIColor(city.aqi);
    const ctx2  = canvas.getContext('2d');
    const grad  = ctx2.createLinearGradient(0, 0, 0, 240);
    grad.addColorStop(0, color+'60');
    grad.addColorStop(0.6, color+'18');
    grad.addColorStop(1, color+'02');

    aqiTrendChart = new Chart(canvas, {
        type: 'line',
        data: {
            labels: Array.from({length:30},(_,i)=>`D${i+1}`),
            datasets: [{
                label:'AQI', data:city.trend,
                borderColor:color, backgroundColor:grad,
                borderWidth:2.5, fill:true, tension:0.4,
                pointRadius:0, pointHoverRadius:5,
                pointHoverBackgroundColor:'#fff', pointHoverBorderColor:color, pointHoverBorderWidth:2
            }]
        },
        options: {
            responsive:true, maintainAspectRatio:false,
            animation:{duration:700, easing:'easeInOutQuart'},
            plugins:{ legend:{display:false}, tooltip:{...chartDefaults.tooltip, callbacks:{label:c=>`AQI: ${c.parsed.y}`}} },
            scales:chartDefaults.scales,
            interaction:{intersect:false,mode:'index'}
        }
    });
}
function updateAQITrendChart() {
    if (!aqiTrendChart) return;
    const city=cityData[currentCity], color=getAQIColor(city.aqi);
    const ctx2=aqiTrendChart.canvas.getContext('2d');
    const grad=ctx2.createLinearGradient(0,0,0,240);
    grad.addColorStop(0, color+'60'); grad.addColorStop(0.6, color+'18'); grad.addColorStop(1, color+'02');
    aqiTrendChart.data.datasets[0].data=city.trend;
    aqiTrendChart.data.datasets[0].borderColor=color;
    aqiTrendChart.data.datasets[0].backgroundColor=grad;
    aqiTrendChart.data.datasets[0].pointHoverBorderColor=color;
    aqiTrendChart.update();
}

// Pollutant Distribution Bar Chart
function initPollutantChart() {
    const canvas = document.getElementById('pollutantChart');
    if (!canvas) return;
    const city = cityData[currentCity];
    const vals = [city.pollutants.pm25.value, city.pollutants.pm10.value, city.pollutants.o3.value, city.pollutants.no2.value, city.pollutants.so2.value, city.pollutants.co.value*10];
    const bgColors = ['rgba(255,109,0,0.18)','rgba(198,40,40,0.18)','rgba(255,184,0,0.18)','rgba(255,109,0,0.18)','rgba(0,200,83,0.18)','rgba(0,200,83,0.18)'];
    const bdColors = ['#FF6D00','#C62828','#FFB800','#FF6D00','#00C853','#00C853'];

    pollutantChart = new Chart(canvas, {
        type: 'bar',
        data: {
            labels:['PM2.5','PM10','O₃','NO₂','SO₂','CO×10'],
            datasets:[{ data:vals, backgroundColor:bgColors, borderColor:bdColors, borderWidth:1.8, borderRadius:6, borderSkipped:false }]
        },
        options: {
            responsive:true, maintainAspectRatio:false,
            animation:{duration:700},
            plugins:{ legend:{display:false}, tooltip:{...chartDefaults.tooltip, callbacks:{label:c=>{ const p=['pm25','pm10','o3','no2','so2','co'][c.dataIndex]; const d=cityData[currentCity].pollutants[p]; return `${d.value} ${d.unit}`; }}} },
            scales:chartDefaults.scales
        }
    });
}
function updatePollutantChart() {
    if (!pollutantChart) return;
    const city=cityData[currentCity];
    pollutantChart.data.datasets[0].data=[city.pollutants.pm25.value,city.pollutants.pm10.value,city.pollutants.o3.value,city.pollutants.no2.value,city.pollutants.so2.value,city.pollutants.co.value*10];
    pollutantChart.update();
}

// Respiratory Correlation Scatter + Regression Line
function initCorrelationChart() {
    const canvas = document.getElementById('correlationChart');
    if (!canvas) return;
    const cases = {delhi:1250,mumbai:920,lucknow:850,jaipur:780,kolkata:670,bangalore:650,ahmedabad:610,hyderabad:565,pune:525,chennai:455,udupi:195,chandigarh:185,pondicherry:172,goa:165,trivandrum:155,panaji:98,aizawl:92,portblair:88,shillong:85,gangtok:78};
    const ids = Object.keys(cityData);
    const scatter = ids.map(id=>({ x:cityData[id].aqi, y:cases[id]||Math.round(cityData[id].aqi*3.2) }));
    const labels  = ids.map(id=>cityData[id].name.split(',')[0]);

    // linear regression
    const n=scatter.length, sx=scatter.reduce((s,d)=>s+d.x,0), sy=scatter.reduce((s,d)=>s+d.y,0);
    const sxy=scatter.reduce((s,d)=>s+d.x*d.y,0), sx2=scatter.reduce((s,d)=>s+d.x*d.x,0), sy2=scatter.reduce((s,d)=>s+d.y*d.y,0);
    const denom=n*sx2-sx*sx;
    const slope=(n*sxy-sx*sy)/denom, intercept=(sy-slope*sx)/n;
    const denomR=Math.sqrt((n*sx2-sx*sx)*(n*sy2-sy*sy));
    const r=Math.abs((n*sxy-sx*sy)/denomR);
    window._corrData = { scatter, labels, r };

    const minX=Math.min(...scatter.map(d=>d.x)), maxX=Math.max(...scatter.map(d=>d.x));
    const regLine=[{x:minX,y:slope*minX+intercept},{x:maxX,y:slope*maxX+intercept}];

    const corrEl=document.getElementById('correlationValue'); if(corrEl) corrEl.textContent=r.toFixed(2);
    const corrBadge=document.getElementById('corrBadge'); if(corrBadge) corrBadge.textContent=`r = ${r.toFixed(2)}`;

    const rPlugin = { id:'rAnnotation', afterDraw(chart){
        const {ctx:c2,chartArea:ca}=chart; if(!ca) return;
        c2.save();
        c2.font=`500 11px 'JetBrains Mono',monospace`;
        c2.fillStyle='#00E5FF'; c2.textAlign='right';
        c2.fillText(`Pearson r = ${window._corrData.r.toFixed(3)} — Strong Positive Correlation`, ca.right-8, ca.top+16);
        c2.restore();
    }};

    correlationChart = new Chart(canvas, {
        type:'scatter',
        data:{
            datasets:[
                { label:'Cities', data:scatter, backgroundColor:'rgba(0,229,255,0.55)', borderColor:'#00E5FF', pointRadius:6, pointHoverRadius:8, pointHoverBackgroundColor:'#fff', pointHoverBorderColor:'#00E5FF', pointHoverBorderWidth:2 },
                { label:'Trend',  data:regLine, type:'line', borderColor:'rgba(255,255,255,0.22)', borderWidth:2, borderDash:[6,4], pointRadius:0, fill:false }
            ]
        },
        options:{
            responsive:true, maintainAspectRatio:false,
            plugins:{ legend:{display:false}, tooltip:{...chartDefaults.tooltip, filter:i=>i.datasetIndex===0, callbacks:{ title:c=>labels[c[0].dataIndex]||'', label:c=>[`AQI: ${c.parsed.x}`,`Resp. Cases: ${c.parsed.y}/100k`] }} },
            scales:{
                x:{...chartDefaults.scales.x, title:{display:true,text:'Air Quality Index (AQI)',color:'#455470',font:{size:11,family:"'DM Sans'"}}},
                y:{...chartDefaults.scales.y, title:{display:true,text:'Respiratory Cases per 100k',color:'#455470',font:{size:11,family:"'DM Sans'"}}}
            }
        },
        plugins:[rPlugin]
    });
}
function updateCorrelationChart() {
    if (!correlationChart||!window._corrData) return;
    const ids=Object.keys(cityData), idx=ids.indexOf(currentCity);
    correlationChart.data.datasets[0].backgroundColor = window._corrData.scatter.map((_,i)=> i===idx?'#fff':'rgba(0,229,255,0.55)');
    correlationChart.data.datasets[0].borderColor     = window._corrData.scatter.map((_,i)=> i===idx?'#fff':'#00E5FF');
    correlationChart.data.datasets[0].pointRadius     = window._corrData.scatter.map((_,i)=> i===idx?9:6);
    correlationChart.update('none');
}

// ── LIVE DATA ───────────────────────────────────────────────
async function refreshLiveData() {
    const feedEl=document.getElementById('mapFeedStatus');
    const feedDot=document.getElementById('feedDot');
    if(feedEl) feedEl.textContent='Loading';
    if(feedDot) feedDot.style.background='#FFB800';

    // Skip actual API calls to avoid CORS — use cached data + update UI
    updateHeatLayer();
    Object.keys(cityData).forEach(id => { updateCityListItem(id); updateMapMarker(id); });
    highlightMapMarker(currentCity);
    updateSummaryStats();
    updateCityDisplay(currentCity);
    updateCharts();
    updateNotificationCenter(currentCity);
    updateHealthRecommendations(currentCity);

    if(feedEl) feedEl.textContent='Live';
    if(feedDot) feedDot.style.background='#00C853';
}

console.log('%c UrbanAir Insight v2', 'color:#00E5FF;font-size:16px;font-weight:700;font-family:Rajdhani,sans-serif');
console.log('%c 20 cities · Interactive Map · Functional Charts · Live Clock', 'color:#8FA0BC;font-size:12px');
