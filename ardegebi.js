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
      about: "შემდეგი, წინა და თანრიგი",
      questions: [
        { q: "407-ის შემდეგი ნატურალური რიცხვი რომელია?", a: "408", w: ["406", "417", "400"] },
        { q: "500-ის წინა ნატურალური რიცხვი რომელია?", a: "499", w: ["501", "490", "400"] },
        { q: "რიცხვში 3 052 ასეულების ციფრი რომელია?", a: "0", w: ["5", "3", "2"] },
        { q: "რომელი რიცხვია უდიდესი?", a: "908", w: ["890", "889", "809"] },
      ],
    },
    {
      id: "mul",
      title: "გამრავლება",
      about: "ნამრავლი და თანაბარი ჯგუფები",
      questions: [
        { q: "7 × 8 =", a: "56", w: ["54", "48", "64"] },
        { q: "რომელი ჯამია 6 × 4?", a: "4 + 4 + 4 + 4 + 4 + 4", w: ["6 + 6 + 6 + 6", "6 + 4", "4 + 4 + 4 + 4"] },
        { q: "9 × 0 =", a: "0", w: ["9", "1", "90"] },
        {
          q: "რამდენი წერტილია სულ?",
          a: "15",
          w: ["12", "18", "8"],
          array: [3, 5],
        },
      ],
    },
    {
      id: "grid",
      title: "საკოორდინატო ბადე",
      about: "ჯერ მარჯვნივ, მერე ზემოთ",
      questions: [
        { q: "დააჭირე წერტილს (2; 3).", tap: [2, 3] },
        { q: "წერტილი A სად დგას?", a: "(4; 1)", w: ["(1; 4)", "(4; 4)", "(0; 1)"], point: [4, 1] },
        { q: "სათავე რომელ წერტილს ჰქვია?", a: "(0; 0)", w: ["(1; 1)", "(0; 1)", "(1; 0)"] },
        { q: "წერტილიდან (1; 1) წავედით 3 ნაბიჯით მარჯვნივ და 2 ნაბიჯით ზემოთ. სად მივედით?", a: "(4; 3)", w: ["(3; 4)", "(4; 2)", "(2; 3)"] },
      ],
    },
    {
      id: "add",
      title: "შეკრება და გამოკლება",
      about: "თვისებები და გამოთვლა",
      questions: [
        { q: "27 + 15 = 15 + ?", a: "27", w: ["15", "42", "12"] },
        { q: "(8 + 5) + 7 = 8 + ?", a: "(5 + 7)", w: ["(8 + 7)", "(5 + 8)", "12"] },
        { q: "46 + 0 =", a: "46", w: ["0", "47", "45"] },
        { q: "100 − 36 =", a: "64", w: ["74", "66", "54"] },
      ],
    },
    {
      id: "line",
      title: "რიცხვითი სხივი",
      about: "ნაბიჯები მარჯვნივ და მარცხნივ",
      questions: [
        { q: "დააჭირე რიცხვს, რომელიც 4-დან 3 ნაბიჯით მარჯვნივაა.", tapLine: 7 },
        { q: "10-სა და 14-ს შორის რომელი რიცხვია?", a: "12", w: ["9", "15", "10"] },
        { q: "9-დან 4 ნაბიჯით მარცხნივ რომელ რიცხვზე მივალთ?", a: "5", w: ["13", "4", "6"] },
        { q: "რომელი რიცხვია 0-ის მარჯვნივ ყველაზე ახლოს?", a: "1", w: ["0", "2", "10"] },
      ],
    },
    {
      id: "prop",
      title: "თვისებები და ქვეშმიწერა",
      about: "გამრავლების წესები",
      questions: [
        { q: "6 × 9 = 9 × ?", a: "6", w: ["9", "54", "3"] },
        { q: "4 × (5 + 2) = 4 × 5 + 4 × ?", a: "2", w: ["5", "4", "7"] },
        { q: "23 × 4 =", a: "92", w: ["82", "96", "27"] },
        { q: "15 × 10 =", a: "150", w: ["25", "105", "1500"] },
      ],
    },
    {
      id: "expr",
      title: "გამოსახულება",
      about: "ჯერ გამრავლება, მერე შეკრება",
      questions: [
        { q: "8 + 4 × 2 =", a: "16", w: ["24", "14", "10"] },
        { q: "(15 − 7) × 3 =", a: "24", w: ["21", "8", "45"] },
        { q: "თუ a = 5, მაშინ 3a =", a: "15", w: ["8", "35", "53"] },
        { q: "2 × (6 + 4) =", a: "20", w: ["16", "12", "24"] },
      ],
    },
    {
      id: "dep",
      title: "დამოკიდებულება",
      about: "ერთი სიდიდე იცვლება, მეორეც იცვლება",
      questions: [
        { q: "1 რვეული 2 ლარი ღირს. 5 რვეული რამდენი ლარი ღირს?", a: "10", w: ["7", "8", "25"] },
        { q: "თუ რვეულების რაოდენობა გაიზარდა და ფასი იგივე დარჩა, ღირებულება როგორ შეიცვლება?", a: "გაიზრდება", w: ["შემცირდება", "არ შეიცვლება", "გახდება 0"] },
        { q: "მანქანა საათში 60 კმ-ს გადის. 3 საათში რამდენ კილომეტრს გაივლის?", a: "180", w: ["63", "120", "90"] },
        { q: "4 ყუთში თითო 6 ვაშლია. სულ რამდენი ვაშლია?", a: "24", w: ["10", "20", "46"] },
      ],
    },
    {
      id: "eq",
      title: "განტოლება",
      about: "იპოვე უცნობი რიცხვი",
      questions: [
        { q: "x + 7 = 12\nx = ?", a: "5", w: ["19", "7", "4"] },
        { q: "3x = 18\nx = ?", a: "6", w: ["15", "21", "3"] },
        { q: "x − 4 = 9\nx = ?", a: "13", w: ["5", "9", "14"] },
        { q: "x : 5 = 4\nx = ?", a: "20", w: ["9", "1", "15"] },
      ],
    },
    {
      id: "pow",
      title: "ხარისხი და რომაული",
      about: "ჩაწერა და მნიშვნელობა",
      questions: [
        { q: "2³ =", a: "8", w: ["6", "9", "5"] },
        { q: "5² =", a: "25", w: ["10", "7", "52"] },
        { q: "XIV რომელი რიცხვია?", a: "14", w: ["16", "6", "41"] },
        { q: "10² =", a: "100", w: ["20", "12", "1000"] },
      ],
    },
    {
      id: "div",
      title: "ჯერადი და გამყოფი",
      about: "ლუწი, კენტი, უნაშთოდ",
      questions: [
        { q: "რომელი რიცხვია 12-ის ჯერადი?", a: "24", w: ["18", "8", "15"] },
        { q: "რომელი რიცხვია 18-ის გამყოფი?", a: "6", w: ["8", "5", "7"] },
        { q: "15 ლუწია თუ კენტი?", a: "კენტი", w: ["ლუწი", "არცერთი", "ორივე"] },
        { q: "24 იყოფა 3-ზე უნაშთოდ?", a: "დიახ, ციფრთა ჯამი 6-ია", w: ["არა, ნაშთი რჩება", "დიახ, ბოლო ციფრი 3-ია", "არა, 24 კენტია"] },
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
            sync.setPlayer({ first: name, last: surname });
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
