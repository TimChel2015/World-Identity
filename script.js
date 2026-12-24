
@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&display=swap');

:root {
  --bg: #070e1d;
  --panel: #111e33;
  --accent: #38bdf8;
  --gold: #fbbf24;
  --text: #f1f5f9;
  --muted: #94a3b8;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-height: 100vh;
  font-family: 'Montserrat', sans-serif;
  color: var(--text);
  background:
    radial-gradient(ellipse at 50% 25%, #173653, transparent 55%),
    var(--bg);
}

button, input {
  font: inherit;
}

button {
  cursor: pointer;
  transition: 0.25s;
}

button:hover {
  filter: brightness(1.2);
}

.hidden {
  display: none !important;
}

.stars {
  position: fixed;
  inset: 0;
  pointer-events: none;
  opacity: 0.3;
  background-image:
    radial-gradient(1px 1px at 25px 35px, white, transparent),
    radial-gradient(1px 1px at 90px 120px, white, transparent),
    radial-gradient(1px 1px at 160px 70px, white, transparent);
  background-size: 230px 190px;
  z-index: -1;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 22px 5%;
  border-bottom: 1px solid #ffffff15;
  background: #070e1d99;
  backdrop-filter: blur(20px);
  gap: 20px;
}

.logo {
  display: flex;
  align-items: center;
  gap: 14px;
}

.logo-icon {
  font-size: 42px;
}

h1 {
  margin: 0;
  font-size: 22px;
  font-weight: 800;
  letter-spacing: 3px;
}

.subtitle {
  font-size: 11px;
  color: var(--muted);
  letter-spacing: 2px;
}

main {
  width: min(1400px, 94%);
  margin: auto;
}

.intro {
  text-align: center;
  padding: 42px 10px 28px;
}

.tag {
  color: var(--accent);
  font-size: 11px;
  letter-spacing: 4px;
  font-weight: 700;
}

.intro h2 {
  font-size: clamp(25px, 4vw, 48px);
  margin: 18px 0;
  background: linear-gradient(100deg, white, #7dd3fc);
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.intro p {
  color: var(--muted);
  line-height: 1.6;
}

.map-container {
  position: relative;
  border: 1px solid #38bdf830;
  border-radius: 24px;
  overflow: hidden;
  background: #09172a;
  box-shadow: 0 20px 80px #0005;
}

.map-toolbar, .map-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 16px 22px;
  color: var(--muted);
  font-size: 11px;
  letter-spacing: 1px;
}

.map-toolbar {
  border-bottom: 1px solid #ffffff12;
}

.map-footer {
  border-top: 1px solid #ffffff12;
}

.status-dot {
  display: inline-block;
  width: 8px;
  height: 8px;
  background: #4ade80;
  border-radius: 50%;
  box-shadow: 0 0 12px #4ade80;
  margin-right: 7px;
}

#search {
  width: 230px;
  max-width: 55%;
  background: #ffffff09;
  border: 1px solid #ffffff20;
  border-radius: 10px;
  padding: 11px 14px;
  color: white;
  outline: none;
  font-size: 12px;
}

#search:focus {
  border-color: var(--accent);
}

#map {
  position: relative;
  overflow: hidden;
}

#worldMap {
  display: block;
  width: 100%;
  min-height: 320px;
  touch-action: none;
  cursor: grab;
}

#worldMap:active {
  cursor: grabbing;
}

.country {
  fill: #29465f;
  stroke: #09172a;
  stroke-width: 0.7px;
  vector-effect: non-scaling-stroke;
  cursor: pointer;
  transition: fill 0.2s;
}

.country:hover,
.country:focus,
.country.active {
  fill: #38bdf8;
  stroke: #bae6fd;
  outline: none;
}

.country.selected {
  fill: var(--gold);
  stroke: #fef3c7;
}

.country-marker {
  fill: #7dd3fc;
  stroke: #09172a;
  stroke-width: 0.7px;
  cursor: pointer;
}

.country-marker:hover,
.country-marker.active {
  fill: white;
}

.country-marker.selected {
  fill: var(--gold);
}

.graticule {
  fill: none;
  stroke: #ffffff0c;
  stroke-width: 0.7px;
  pointer-events: none;
}

.map-controls {
  position: absolute;
  right: 16px;
  bottom: 65px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.map-controls button {
  width: 40px;
  height: 40px;
  background: #172c45ee;
  border: 1px solid #ffffff20;
  border-radius: 10px;
  color: white;
  font-size: 22px;
}

#tooltip {
  position: absolute;
  display: none;
  pointer-events: none;
  background: #07101ef5;
  padding: 10px 14px;
  border: 1px solid #38bdf855;
  border-radius: 9px;
  font-size: 13px;
  z-index: 5;
  box-shadow: 0 5px 25px #0006;
}

#loading {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  background: #09172a;
  color: var(--accent);
  text-align: center;
  padding: 20px;
}

.country-panel {
  position: relative;
  max-width: 700px;
  margin: 25px auto;
  padding: 30px;
  background: linear-gradient(145deg, #162b44, #101c30);
  border: 1px solid #38bdf840;
  border-radius: 24px;
  animation: appear 0.35s ease;
}

@keyframes appear {
  from {
    opacity: 0;
    transform: translateY(18px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.close {
  position: absolute;
  top: 12px;
  right: 15px;
  background: transparent;
  border: 0;
  color: var(--muted);
  font-size: 30px;
}

.country-heading {
  display: flex;
  align-items: center;
  gap: 22px;
  margin-bottom: 24px;
}

.country-heading img {
  width: 105px;
  max-height: 85px;
  object-fit: contain;
  border-radius: 8px;
}

.country-heading small {
  color: var(--accent);
  letter-spacing: 2px;
  font-size: 10px;
}

.country-heading h2 {
  margin: 8px 0 0;
  font-size: clamp(20px, 4vw, 32px);
}

.stats {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.stat {
  padding: 18px;
  background: #ffffff06;
  border: 1px solid #ffffff0c;
  border-radius: 12px;
}

.stat span {
  display: block;
  font-size: 12px;
  color: var(--muted);
  margin-bottom: 10px;
}

.stat strong {
  font-size: 16px;
  overflow-wrap: anywhere;
}

.primary-button {
  width: 100%;
  border: 0;
  border-radius: 12px;
  padding: 17px;
  margin-top: 24px;
  color: #04121f;
  font-weight: 800;
  background: linear-gradient(100deg, #38bdf8, #2dd4bf);
  box-shadow: 0 5px 25px #38bdf830;
}

.profile {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 15px;
  background: #ffffff08;
  border: 1px solid #fbbf2440;
  border-radius: 14px;
}

.profile img {
  width: 44px;
  border-radius: 4px;
}

.profile small {
  display: block;
  color: var(--gold);
  font-size: 10px;
  margin-bottom: 4px;
}

.profile strong {
  font-size: 13px;
}

.profile button {
  background: #ffffff0a;
  border: 1px solid #ffffff20;
  color: white;
  padding: 8px;
  border-radius: 8px;
  font-size: 11px;
}

#searchResults {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 15px;
}

.search-result {
  background: #172c45;
  color: white;
  border: 1px solid #ffffff20;
  border-radius: 9px;
  padding: 10px 14px;
  font-size: 12px;
}

#notification {
  position: fixed;
  bottom: 25px;
  left: 50%;
  transform: translate(-50%, 120px);
  opacity: 0;
  padding: 16px 25px;
  background: #173d35;
  border: 1px solid #4ade80;
  border-radius: 12px;
  text-align: center;
  transition: 0.4s;
  z-index: 100;
  width: max-content;
  max-width: 90%;
}

#notification.show {
  opacity: 1;
  transform: translate(-50%, 0);
}

footer {
  text-align: center;
  padding: 35px;
  color: var(--muted);
  font-size: 10px;
  letter-spacing: 2px;
  line-height: 2;
}

@media (max-width: 650px) {
  .header {
    flex-direction: column;
    padding: 16px;
  }

  h1 {
    font-size: 17px;
  }

  .intro {
    padding-top: 28px;
  }

  .map-container {
    border-radius: 14px;
  }

  .map-toolbar, .map-footer {
    padding: 12px;
    font-size: 9px;
  }

  .country-panel {
    padding: 22px 16px;
  }

  .stat {
    padding: 12px;
  }

  .stat strong {
    font-size: 13px;
  }

  .country-heading img {
    width: 75px;
  }

  .map-controls button {
    width: 34px;
    height: 34px;
  }
}

