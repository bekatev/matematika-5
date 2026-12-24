(function () {
  const PLAYER_KEY = "ardegebi-player";
  const PROGRESS_KEY = "ardegebi-progress-v2";
  const CLASS_KEY = "ardegebi-class-v1";
  const config = window.ARDEGEBI_CONFIG || {};

  function read(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key) || "null") || fallback; }
    catch (err) { return fallback; }
  }

  function write(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  function clean(text) {
    return String(text || "").trim().replace(/\s+/g, " ");
  }

  function studentId(player) {
    return (clean(player.first) + " " + clean(player.last)).toLowerCase();
  }

  function player() {
    const saved = read(PLAYER_KEY, null);
    if (!saved || !clean(saved.first) || !clean(saved.last)) return null;
    return { first: clean(saved.first), last: clean(saved.last) };
  }

  function setPlayer(next) {
    const saved = { first: clean(next.first), last: clean(next.last) };
    write(PLAYER_KEY, saved);
    return saved;
  }

  function clearPlayer() {
    localStorage.removeItem(PLAYER_KEY);
  }

  function progress(who) {
    const all = read(PROGRESS_KEY, {});
    return all[studentId(who)] || {};
  }

  function saveProgress(who, state) {
    const all = read(PROGRESS_KEY, {});
    all[studentId(who)] = state || {};
    write(PROGRESS_KEY, all);
  }

  function starsOf(state, stations) {
    return stations.reduce((sum, station) => sum + (state[station.id] || 0), 0);
  }

  function stationsDone(state, stations) {
    return stations.filter((station) => (state[station.id] || 0) > 0).length;
  }

  function classList() {
    const all = read(CLASS_KEY, {});
    return Object.keys(all).map((id) => all[id]).sort((a, b) => {
      if (b.stars !== a.stars) return b.stars - a.stars;
      return (a.last + a.first).localeCompare(b.last + b.first, "ka");
    });
  }

  function remember(who, state, stations) {
    const all = read(CLASS_KEY, {});
    const id = studentId(who);
    const stars = starsOf(state, stations);
    const prev = all[id];
    if (!prev || stars >= prev.stars) {
      all[id] = {
        first: who.first,
        last: who.last,
        stars: stars,
        stations: stationsDone(state, stations),
        updated: new Date().toISOString(),
      };
    } else {
      all[id].updated = new Date().toISOString();
    }
    write(CLASS_KEY, all);
    return all[id];
  }

  function sheetUrl() {
    return clean(config.sheetUrl);
  }

  async function sendRemote(row) {
    const url = sheetUrl();
    if (!url) return false;
    const response = await fetch(url, {
      method: "POST",
      redirect: "follow",
      headers: { "Content-Type": "text/plain" },
      body: JSON.stringify(row),
    });
    return response.ok;
  }

  async function loadRemote() {
    const url = sheetUrl();
    if (!url) return null;
    const response = await fetch(url + (url.indexOf("?") >= 0 ? "&" : "?") + "list=1", {
      method: "GET",
      redirect: "follow",
    });
    if (!response.ok) throw new Error("remote");
    const data = await response.json();
    return Array.isArray(data.students) ? data.students : [];
  }

  async function record(who, state, stations) {
    const row = remember(who, state, stations);
    try { await sendRemote(row); }
    catch (err) { return row; }
    return row;
  }

  window.ArdegebiSync = {
    player: player,
    setPlayer: setPlayer,
    clearPlayer: clearPlayer,
    progress: progress,
    saveProgress: saveProgress,
    classList: classList,
    record: record,
    loadRemote: loadRemote,
    sheetUrl: sheetUrl,
    teacherCode: function () { return clean(config.teacherCode) || "5კლასი"; },
  };
})();
