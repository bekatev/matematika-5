(function () {
  const root = document.getElementById("game");
  const sync = window.ArdegebiSync;

  function siteHome() {
    const path = location.pathname;
    if (location.hostname.endsWith("github.io") && path.indexOf("/matematika-5") === -1) {
      return "https://bekatev.github.io/matematika-5/";
    }
    if (/\/(winter-holidays|ardegebi)\/?$/.test(path)) return "../index.html";
    return "index.html";
  }

  const stations = [
    {
      id: "nat",
      title: "ნატურალური რიცხვები",
      about: "თანრიგი, შედარება და ჩაწერა",
      questions: [
        { q: "რიცხვში 508 070 რამდენი ათასეულია?", a: "8", w: ["5", "0", "7"] },
        { q: "რომელი რიცხვია უდიდესი?", a: "45 900", w: ["45 090", "45 009", "40 590"] },
        { q: "4 099-ის შემდეგი ნატურალური რიცხვი რომელია?", a: "4 100", w: ["4 098", "4 199", "5 000"] },
        { q: "რომელი ჩანაწერია სწორი?\n3 × 10 000 + 6 × 100 + 4", a: "30 604", w: ["3 604", "36 004", "30 640"] },
      ],
    },
    {
      id: "mul",
      title: "გამრავლება",
      about: "ნამრავლი და მოხერხებული გამოთვლა",
      questions: [
        { q: "24 × 6 =", a: "144", w: ["124", "134", "148"] },
        { q: "125 × 8 =", a: "1 000", w: ["800", "1 250", "925"] },
        { q: "25 × 17 × 4 =", a: "1 700", w: ["1 600", "1 750", "425"] },
        { q: "35 × 12 =", a: "420", w: ["370", "410", "350"] },
      ],
    },
    {
      id: "grid",
      title: "საკოორდინატო ბადე",
      about: "ჯერ მარჯვნივ, მერე ზემოთ",
      questions: [
        { q: "დააჭირე წერტილს (4; 2).", tap: [4, 2] },
        { q: "წერტილი A სად დგას?", a: "(3; 5)", w: ["(5; 3)", "(3; 3)", "(0; 5)"], point: [3, 5] },
        { q: "წერტილიდან (2; 1) წავედით 2 ნაბიჯით მარჯვნივ და 3 ნაბიჯით ზემოთ. სად მივედით?", a: "(4; 4)", w: ["(5; 3)", "(4; 3)", "(3; 4)"] },
        { q: "რომელი წერტილია (1; 3)-დან 2 ერთეულით ზემოთ?", a: "(1; 5)", w: ["(3; 3)", "(1; 1)", "(2; 3)"] },
      ],
    },
    {
      id: "add",
      title: "შეკრება და გამოკლება",
      about: "თვისებები და გამოთვლა",
      questions: [
        { q: "(47 + 28) + 13 = 47 + ?", a: "(28 + 13)", w: ["(47 + 13)", "(28 + 47)", "88"] },
        { q: "356 + 178 =", a: "534", w: ["524", "5340", "434"] },
        { q: "800 − 246 =", a: "554", w: ["654", "564", "546"] },
        { q: "27 + 48 + 73 + 52 =", a: "200", w: ["190", "210", "180"] },
      ],
    },
    {
      id: "line",
      title: "რიცხვითი სხივი",
      about: "მანძილი საწყისიდან და ნაბიჯები",
      questions: [
        { q: "A რიცხვ 6-ზეა. B საწყისიდან ოთხჯერ შორსაა, ვიდრე A.\nB რომელ რიცხვზეა?", a: "24", w: ["10", "12", "18"] },
        { q: "M(8). C საწყისიდან სამჯერ შორსაა, ვიდრე M.\nC რომელ რიცხვზეა?", a: "24", w: ["11", "16", "32"] },
        { q: "რიცხვით სხივზე 36-დან 9 ნაბიჯით მარცხნივ რომელ რიცხვზე მივალთ?", a: "27", w: ["45", "28", "26"] },
        { q: "40-სა და 50-ს შორის რომელი რიცხვია 5-ის ჯერადი?", a: "45", w: ["42", "48", "52"] },
      ],
    },
    {
      id: "prop",
      title: "თვისებები და ქვეშმიწერა",
      about: "გამრავლების წესები",
      questions: [
        { q: "8 × (20 + 3) = 8 × 20 + 8 × ?", a: "3", w: ["20", "23", "8"] },
        { q: "36 × 4 =", a: "144", w: ["124", "136", "148"] },
        { q: "თუ a = 6, მაშინ 5a − 8 =", a: "22", w: ["30", "13", "38"] },
        { q: "47 × 100 =", a: "4 700", w: ["470", "4 070", "47 000"] },
      ],
    },
    {
      id: "expr",
      title: "გამოსახულება",
      about: "რიგი, ფრჩხილები და ასო",
      questions: [
        { q: "36 : 4 + 5 × 2 =", a: "19", w: ["28", "14", "23"] },
        { q: "20 − 4 × 3 =", a: "8", w: ["48", "12", "16"] },
        { q: "თუ a = 7, მაშინ 4a − 5 =", a: "23", w: ["28", "16", "47"] },
        { q: "(□ + 15) × 4 = 100\n□ = ?", a: "10", w: ["25", "40", "85"] },
      ],
    },
    {
      id: "dep",
      title: "დამოკიდებულება",
      about: "ერთი სიდიდე იცვლება, მეორეც იცვლება",
      questions: [
        { q: "1 რვეული 3 ლარი ღირს. 7 რვეული რამდენი ლარი ღირს?", a: "21", w: ["10", "24", "18"] },
        { q: "თუ რვეულების რაოდენობა გაიზარდა და ფასი იგივე დარჩა, ღირებულება როგორ შეიცვლება?", a: "გაიზრდება", w: ["შემცირდება", "არ შეიცვლება", "გახდება 0"] },
        { q: "მანქანა საათში 70 კმ-ს გადის. 4 საათში რამდენ კილომეტრს გაივლის?", a: "280", w: ["74", "140", "210"] },
        { q: "რიცხვს დაემატა 8, შემდეგ გავამრავლეთ 3-ზე და მივიღეთ 42.\nსაწყისი რიცხვი რომელია?", a: "6", w: ["14", "34", "18"] },
      ],
    },
    {
      id: "eq",
      title: "განტოლება",
      about: "იპოვე უცნობი რიცხვი",
      questions: [
        { q: "x + 18 = 45\nx = ?", a: "27", w: ["63", "37", "28"] },
        { q: "4x = 36\nx = ?", a: "9", w: ["32", "40", "8"] },
        { q: "2x + 6 = 20\nx = ?", a: "7", w: ["13", "10", "8"] },
        { q: "2 × (x + 6) − 4 = 20\nx = ?", a: "6", w: ["8", "10", "4"] },
      ],
    },
    {
      id: "pow",
      title: "ხარისხი და რომაული",
      about: "ჩაწერა და მნიშვნელობა",
      questions: [
        { q: "3³ =", a: "27", w: ["9", "6", "33"] },
        { q: "10³ =", a: "1 000", w: ["30", "100", "10 000"] },
        { q: "□² = 64\n□ = ?", a: "8", w: ["32", "16", "6"] },
        { q: "XL რომელი რიცხვია?", a: "40", w: ["60", "90", "15"] },
      ],
    },
    {
      id: "div",
      title: "ჯერადი და გამყოფი",
      about: "ლუწი, კენტი, უნაშთოდ",
      questions: [
        { q: "რომელი რიცხვია 36-ის გამყოფი?", a: "9", w: ["8", "5", "7"] },
        { q: "რომელი რიცხვია 8-ის ჯერადი?", a: "24", w: ["12", "18", "20"] },
        { q: "2 475 იყოფა 3-ზე უნაშთოდ?", a: "დიახ, ციფრთა ჯამი 18-ია", w: ["არა, ნაშთი რჩება", "დიახ, ბოლო ციფრი 3-ია", "არა, 2 475 კენტია"] },
        { q: "20 კენკრა 6 ბავშვზე თანაბრად რომ გავყოთ, რამდენი კენკრა დარჩება?", a: "2", w: ["3", "4", "0"] },
      ],
    },
  ];

  function load() {
    const who = sync.player();
    return who ? sync.progress(who) : {};
  }

  function save(state) {
    const who = sync.player();
    if (who) sync.saveProgress(who, state);
  }

  function starsOf(state) {
    return stations.reduce((sum, station) => sum + (state[station.id] || 0), 0);
  }

  function el(tag, attrs, kids) {
    const node = document.createElement(tag);
    attrs = attrs || {};
    Object.keys(attrs).forEach((key) => {
      const value = attrs[key];
      if (key === "class") node.className = value;
      else if (key === "text") node.textContent = value;
      else if (key.slice(0, 2) === "on" && typeof value === "function") node.addEventListener(key.slice(2), value);
      else if (value != null && value !== false) node.setAttribute(key, value);
    });
    (kids || []).forEach((kid) => {
      if (kid == null || kid === false) return;
      node.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
    });
    return node;
  }

  function shuffle(list) {
    const copy = list.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function topBar(state) {
    return el("div", { class: "top" }, [
      el("a", { href: siteHome() }, ["საიტზე დაბრუნება"]),
      el("div", { class: "stars-pill", text: "★ " + starsOf(state) + " / " + (stations.length * 4) }),
    ]);
  }

  function renderLogin() {
    const first = el("input", { id: "first-name", maxlength: "30", autocomplete: "given-name" });
    const last = el("input", { id: "last-name", maxlength: "40", autocomplete: "family-name" });
    const error = el("p", { class: "form-error" });
    root.replaceChildren(el("div", { class: "shell" }, [
      el("div", { class: "top" }, [
        el("a", { href: siteHome() }, ["საიტზე დაბრუნება"]),
      ]),
      el("section", { class: "card" }, [
        el("p", { class: "kicker", text: "არდადეგები" }),
        el("h1", { text: "თამაშის დაწყება" }),
        el("p", { class: "lead", text: "თამაშის დასაწყებად ჩაწერე შენი სახელი და გვარი." }),
        el("label", { class: "field" }, ["სახელი", first]),
        el("label", { class: "field" }, ["გვარი", last]),
        error,
        el("button", {
          class: "big",
          type: "button",
          text: "შესვლა",
          onclick: () => {
            const name = first.value.trim();
            const surname = last.value.trim();
            if (name.length < 2 || surname.length < 2) {
              error.textContent = "ჩაწერე სახელი და გვარი.";
              return;
            }
            const who = sync.setPlayer({ first: name, last: surname });
            sync.record(who, sync.progress(who), stations);
            renderStart();
          },
        }),
      ]),
    ]));
  }

  function renderStart() {
    const who = sync.player();
    if (!who) {
      renderLogin();
      return;
    }
    const state = load();
    const started = starsOf(state) > 0;
    root.replaceChildren(el("div", { class: "shell" }, [
      topBar(state),
      el("section", { class: "card" }, [
        el("p", { class: "kicker", text: "არდადეგები" }),
        el("h1", { text: "გამარჯობა, " + who.first }),
        el("p", { class: "lead", text: who.first + " " + who.last + ". 11 ნაწილი. თითოზე 4 კითხვა. გაიმეორე პირველი სემესტრი და აიღე ვარსკვლავები." }),
        el("button", { class: "big", type: "button", text: started ? "რუკის გაგრძელება" : "თამაშის დაწყება", onclick: renderMap }),
        started ? el("button", { class: "ghost", type: "button", text: "თავიდან დაწყება", onclick: () => { save({}); renderStart(); } }) : null,
        el("button", { class: "ghost", type: "button", text: "სხვა მოსწავლე", onclick: () => { sync.clearPlayer(); renderLogin(); } }),
      ]),
    ]));
  }

  function renderMap() {
    const state = load();
    const done = stations.every((station) => (state[station.id] || 0) > 0);
    root.replaceChildren(el("div", { class: "shell" }, [
      topBar(state),
      el("section", { class: "card" }, [
        el("p", { class: "kicker", text: "აირჩიე სადგური" }),
        el("h2", { text: "თოვლის რუკა" }),
        el("p", { class: "lead", text: "სადგურზე შედი და უპასუხე. სწორი პასუხი ერთ ვარსკვლავს გაძლევს." }),
        el("div", { class: "map" }, stations.map((station, index) => {
          const score = state[station.id] || 0;
          return el("button", {
            class: "stop" + (score ? " done" : ""),
            type: "button",
            onclick: () => renderStation(station.id),
          }, [
            el("span", { class: "num", text: String(index + 1) }),
            el("span", {}, [station.title, el("small", { text: station.about })]),
            el("span", { class: "mark", text: score ? "★ " + score : "თამაში" }),
          ]);
        })),
        done ? el("button", { class: "big", type: "button", text: "საბოლოო შედეგი", onclick: renderFinish }) : null,
      ]),
    ]));
  }

  function drawGrid(point, onTap) {
    const size = 5;
    const pad = 36;
    const step = 48;
    const dim = pad * 2 + step * size;
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 " + dim + " " + dim);
    svg.setAttribute("class", "grid-board");
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", "საკოორდინატო ბადე");

    function xy(x, y) {
      return [pad + x * step, dim - pad - y * step];
    }

    for (let i = 0; i <= size; i += 1) {
      const [x1, y1] = xy(i, 0);
      const [x2, y2] = xy(i, size);
      const v = document.createElementNS("http://www.w3.org/2000/svg", "line");
      v.setAttribute("x1", x1); v.setAttribute("y1", y1); v.setAttribute("x2", x2); v.setAttribute("y2", y2);
      v.setAttribute("stroke", "#9bb4cc"); v.setAttribute("stroke-width", "1.5");
      svg.append(v);
      const [hx1, hy1] = xy(0, i);
      const [hx2, hy2] = xy(size, i);
      const h = document.createElementNS("http://www.w3.org/2000/svg", "line");
      h.setAttribute("x1", hx1); h.setAttribute("y1", hy1); h.setAttribute("x2", hx2); h.setAttribute("y2", hy2);
      h.setAttribute("stroke", "#9bb4cc"); h.setAttribute("stroke-width", "1.5");
      svg.append(h);
      const tx = document.createElementNS("http://www.w3.org/2000/svg", "text");
      tx.setAttribute("x", x1); tx.setAttribute("y", dim - 10); tx.setAttribute("text-anchor", "middle");
      tx.setAttribute("font-size", "13"); tx.setAttribute("font-weight", "700"); tx.setAttribute("fill", "#123056"); tx.textContent = String(i);
      svg.append(tx);
      const ty = document.createElementNS("http://www.w3.org/2000/svg", "text");
      ty.setAttribute("x", 16); ty.setAttribute("y", hy1 + 5); ty.setAttribute("text-anchor", "middle");
      ty.setAttribute("font-size", "13"); ty.setAttribute("font-weight", "700"); ty.setAttribute("fill", "#123056"); ty.textContent = String(i);
      svg.append(ty);
    }

    if (point) {
      const [cx, cy] = xy(point[0], point[1]);
      const dot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      dot.setAttribute("cx", cx); dot.setAttribute("cy", cy); dot.setAttribute("r", "8");
      dot.setAttribute("fill", "#0f766e");
      svg.append(dot);
      const label = document.createElementNS("http://www.w3.org/2000/svg", "text");
      label.setAttribute("x", cx + 10); label.setAttribute("y", cy - 10);
      label.setAttribute("font-size", "14"); label.setAttribute("font-weight", "700");
      label.setAttribute("fill", "#123056"); label.textContent = "A";
      svg.append(label);
    }

    if (onTap) {
      for (let x = 0; x <= size; x += 1) {
        for (let y = 0; y <= size; y += 1) {
          const [cx, cy] = xy(x, y);
          const hit = document.createElementNS("http://www.w3.org/2000/svg", "circle");
          hit.setAttribute("cx", cx); hit.setAttribute("cy", cy); hit.setAttribute("r", "14");
          hit.setAttribute("fill", "transparent");
          hit.style.cursor = "pointer";
          hit.addEventListener("click", () => onTap(x, y, hit));
          svg.append(hit);
        }
      }
    }
    return svg;
  }

  function drawLine(onTap) {
    const pad = 24;
    const step = 28;
    const width = pad * 2 + step * 10;
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 " + width + " 78");
    svg.setAttribute("class", "line-board");
    const axis = document.createElementNS("http://www.w3.org/2000/svg", "line");
    axis.setAttribute("x1", pad); axis.setAttribute("y1", 28); axis.setAttribute("x2", width - pad); axis.setAttribute("y2", 28);
    axis.setAttribute("stroke", "#123056"); axis.setAttribute("stroke-width", "3");
    svg.append(axis);
    for (let n = 0; n <= 10; n += 1) {
      const x = pad + n * step;
      const tick = document.createElementNS("http://www.w3.org/2000/svg", "line");
      tick.setAttribute("x1", x); tick.setAttribute("y1", 20); tick.setAttribute("x2", x); tick.setAttribute("y2", 36);
      tick.setAttribute("stroke", "#123056"); tick.setAttribute("stroke-width", "2");
      svg.append(tick);
      const label = document.createElementNS("http://www.w3.org/2000/svg", "text");
      label.setAttribute("x", x); label.setAttribute("y", 58); label.setAttribute("text-anchor", "middle");
      label.setAttribute("font-size", "13"); label.setAttribute("font-weight", "700"); label.textContent = String(n);
      svg.append(label);
      if (onTap) {
        const hit = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        hit.setAttribute("cx", x); hit.setAttribute("cy", 28); hit.setAttribute("r", "14");
        hit.setAttribute("fill", "transparent");
        hit.style.cursor = "pointer";
        hit.addEventListener("click", () => onTap(n, hit));
        svg.append(hit);
      }
    }
    return svg;
  }

  function drawArray(rows, cols) {
    const box = el("div", { class: "array" });
    box.style.gridTemplateColumns = "repeat(" + cols + ", 22px)";
    for (let i = 0; i < rows * cols; i += 1) box.append(el("i"));
    return box;
  }

  function renderStation(id) {
    const station = stations.find((item) => item.id === id);
    let index = 0;
    let score = 0;
    let locked = false;

    function paint() {
      const state = load();
      const item = station.questions[index];
      const card = el("section", { class: "card" });
      card.append(
        el("div", { class: "hud" }, [
          el("span", { text: station.title }),
          el("span", { text: (index + 1) + " / " + station.questions.length }),
        ]),
        el("button", { class: "ghost", type: "button", text: "რუკაზე დაბრუნება", onclick: renderMap }),
        el("p", { class: "prompt", text: item.q })
      );

      const visual = el("div", { class: "visual" });
      const feedback = el("p", { class: "feedback" });
      const next = el("button", { class: "big", type: "button", text: index + 1 === station.questions.length ? "სადგურის დასრულება" : "შემდეგი", hidden: true });

      function finishTurn(ok, extra) {
        if (locked) return;
        locked = true;
        if (ok) score += 1;
        feedback.textContent = ok ? "სწორია! ★" : ("სწორი პასუხი: " + extra);
        next.hidden = false;
      }

      if (item.array) visual.append(drawArray(item.array[0], item.array[1]));
      if (item.point) visual.append(drawGrid(item.point));
      if (item.tap) {
        visual.append(drawGrid(null, (x, y) => {
          const ok = x === item.tap[0] && y === item.tap[1];
          finishTurn(ok, "(" + item.tap[0] + "; " + item.tap[1] + ")");
        }));
      } else if (item.tapLine != null) {
        visual.append(drawLine((n) => finishTurn(n === item.tapLine, String(item.tapLine))));
      } else {
        const choices = el("div", { class: "choices" });
        shuffle([item.a].concat(item.w)).forEach((label) => {
          const btn = el("button", { class: "choice", type: "button", text: label });
          btn.addEventListener("click", () => {
            if (locked) return;
            const ok = label === item.a;
            btn.classList.add(ok ? "good" : "bad");
            if (!ok) {
              Array.from(choices.children).forEach((node) => {
                if (node.textContent === item.a) node.classList.add("good");
              });
            }
            finishTurn(ok, item.a);
          });
          choices.append(btn);
        });
        card.append(visual, choices, feedback, next);
        next.addEventListener("click", goNext);
        root.replaceChildren(el("div", { class: "shell" }, [topBar(state), card]));
        return;
      }

      card.append(visual, feedback, next);
      next.addEventListener("click", goNext);
      root.replaceChildren(el("div", { class: "shell" }, [topBar(state), card]));
    }

    function goNext() {
      if (index + 1 < station.questions.length) {
        index += 1;
        locked = false;
        paint();
        return;
      }
      const state = load();
      state[station.id] = Math.max(state[station.id] || 0, score);
      save(state);
      const who = sync.player();
      if (who) sync.record(who, state, stations);
      renderStationDone(station, score);
    }

    paint();
  }

  function renderStationDone(station, score) {
    const state = load();
    root.replaceChildren(el("div", { class: "shell" }, [
      topBar(state),
      el("section", { class: "card" }, [
        el("p", { class: "kicker", text: station.title }),
        el("h2", { text: "სადგური დასრულდა" }),
        el("p", { class: "end-stars", text: "★".repeat(score) + "☆".repeat(4 - score) }),
        el("p", { class: "lead", text: score + " სწორი პასუხი 4-დან." }),
        el("button", { class: "big", type: "button", text: "რუკაზე დაბრუნება", onclick: renderMap }),
        el("button", { class: "ghost", type: "button", text: "თავიდან თამაში", onclick: () => renderStation(station.id) }),
      ]),
    ]));
  }

  function renderFinish() {
    const state = load();
    const total = starsOf(state);
    root.replaceChildren(el("div", { class: "shell" }, [
      topBar(state),
      el("section", { class: "card" }, [
        el("p", { class: "kicker", text: "გილოცავ" }),
        el("h1", { text: "რუკა გაიარე" }),
        el("p", { class: "end-stars", text: "★ " + total + " / 44" }),
        el("p", { class: "lead", text: "პირველი სემესტრი გაიმეორე. შეგიძლია სადგური თავიდან ითამაშო და ვარსკვლავები გაიუმჯობესო." }),
        el("button", { class: "big", type: "button", text: "რუკაზე დაბრუნება", onclick: renderMap }),
      ]),
    ]));
  }

  renderStart();
})();
