(function () {
  const app = document.getElementById("app");
  const data = window.DATA;
  const sets = Object.fromEntries(data.sets.map((set) => [set.id, set]));

  function el(tag, attrs, kids) {
    const node = document.createElement(tag);
    attrs = attrs || {};
    Object.keys(attrs).forEach((key) => {
      const value = attrs[key];
      if (key === "class") node.className = value;
      else if (key === "text") node.textContent = value;
      else if (key.slice(0, 2) === "on" && typeof value === "function") {
        node.addEventListener(key.slice(2), value);
      } else if (value != null && value !== false) node.setAttribute(key, value);
    });
    (kids || []).forEach((kid) => {
      if (kid == null || kid === false) return;
      node.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
    });
    return node;
  }

  function find(para, level) {
    return sets[para + "-" + level] || null;
  }

  function go(hash) {
    if (location.hash === hash) render();
    else location.hash = hash;
  }

  function printAll(set) {
    sessionStorage.setItem("autoprint", "1");
    go("#/" + set.para + "/" + set.level + "/all");
  }

  function sheet(set, item) {
    const head = el("header", { class: "head" }, [
      el("div", {}, [
        el("p", { class: "brand", text: set.brand || "მათემატიკა · V კლასი" }),
        el("p", { class: "para", text: "§" + set.para + ". " + set.title }),
      ]),
      el("p", { class: "num" }, [
        set.kicker,
        el("b", { text: item.n + " / " + set.items.length }),
      ]),
    ]);

    const meta = el("div", { class: "meta" }, [
      el("div", {}, ["სახელი: ", el("span")]),
      el("div", {}, ["თარიღი: ", el("span")]),
    ]);

    const say = el("p", { class: "say " + set.level, text: item.say });
    const kids = [head, meta, say];

    if (item.task) {
      kids.push(el("div", { class: item.center ? "task center" : "task", text: item.task }));
    }
    if (item.table) kids.push(table(item.table));

    const scratch = el("div", { class: "scratch" });
    for (let i = 0; i < item.lines; i += 1) scratch.append(el("div", { class: "rule" }));
    kids.push(scratch);

    if (item.box) {
      kids.push(el("p", { class: "answer" }, ["პასუხი:", el("i")]));
    }

    if (item.help) {
      kids.splice(item.task ? 4 : 3, 0, el("p", { class: "help" }, [
        el("b", { text: "ახსნა. " }),
        item.help,
      ]));
    }

    return el("article", { class: item.help ? "sheet has-help" : "sheet" }, kids);
  }

  function table(spec) {
    const headRow = el("tr", {}, spec.cols.map((col) => el("th", { text: col })));
    const body = spec.rows.map((row) => el("tr", {}, row.map((cell) => {
      const blank = cell == null || cell === "";
      return el("td", { class: blank ? "gap" : "", text: blank ? "" : String(cell) });
    })));
    return el("table", { class: "grid" }, [
      el("thead", {}, [headRow]),
      el("tbody", {}, body),
    ]);
  }

  function button(label, attrs, onClick) {
    return el("button", Object.assign({ type: "button", text: label, onclick: onClick }, attrs));
  }

  function bar(set, extra) {
    const home = button("მთავარი", {}, () => go("#/"));
    const title = el("span", { class: "where", text: "§" + set.para + " · " + set.kicker });
    return el("div", { class: "bar noprint" }, [
      el("div", { class: "bar-inner" }, [home, title].concat(extra || [])),
    ]);
  }

  function cardsFor(groups) {
    return groups.map((group) => {
      const easy = find(group.para, "easy");
      const hard = find(group.para, "hard");
      const lists = data.sets.filter((set) => set.para === group.para && set.list);
      return el("section", { class: "card" }, [
        el("p", { class: "eyebrow", text: group.eyebrow }),
        el("h2", { text: easy.title }),
        el("p", { class: "about", text: easy.about }),
        levelRow(easy),
        levelRow(hard),
      ].concat(lists.map(listRow)).concat([
        gameRow(group.para),
      ]));
    });
  }

  function renderHome() {
    document.title = "სავარჯიშოები · მათემატიკა";
    const book1 = [
      { para: "10", eyebrow: "I წიგნი · §10 · მათ.V.6" },
      { para: "11", eyebrow: "I წიგნი · §11 · მათ.V.5" },
      { para: "12", eyebrow: "I წიგნი · §12 · მათ.V.6" },
      { para: "13", eyebrow: "I წიგნი · §13 · მათ.V.1" },
    ];
    const book2 = [
      { para: "1", eyebrow: "II წიგნი · §1" },
      { para: "2", eyebrow: "II წიგნი · §2" },
      { para: "3", eyebrow: "II წიგნი · §3" },
    ];

    app.replaceChildren(el("div", { class: "wrap" }, [
      el("p", { class: "eyebrow", text: "მათემატიკა · I და II წიგნი" }),
      el("h1", { text: "სავარჯიშოები" }),
      el("p", { class: "lede", text: "თითო გვერდზე თითო სავარჯიშოა. ინსტრუქცია ერთი მოკლე წინადადებაა. ფურცელი საიტიდანვე იბეჭდება." }),
      el("p", { class: "lede", text: "პირველ ფურცელზე მოსწავლე პირდაპირ აკეთებს ნაბიჯს. მეორეზე შედეგი უკვე წერია და რიცხვამდე ორი ან სამი ნაბიჯით უნდა დაბრუნდეს. რთული ამოცანები ორ სიადაა: მესამე და მესამე+." }),
      el("h2", { text: "I წიგნი" }),
      el("p", { class: "hint" }, [
        "§13-ის პრეზენტაცია: ",
        el("a", { href: "prezentacia-13.html" }, ["ხარისხი და რიცხვების ჩაწერა"]),
      ]),
      el("p", { class: "hint" }, [
        "დამოუკიდებელი სამუშაო: ",
        el("a", { href: "damoukidebeli-2.html" }, ["გამოსახულება, დამოკიდებულება, განტოლება, ხარისხი"]),
      ]),
      el("div", { class: "cards" }, cardsFor(book1)),
      el("h2", { text: "II წიგნი" }),
      el("p", { class: "hint" }, [
        "პრეზენტაციები: ",
        el("a", { href: "prezentacia-II-1.html" }, ["§1 ჯერადი"]),
        " · ",
        el("a", { href: "prezentacia-II-2.html" }, ["§2 მარტივი"]),
        " · ",
        el("a", { href: "prezentacia-II-3.html" }, ["§3 წრეწირი"]),
      ]),
      el("div", { class: "cards" }, cardsFor(book2)),
    ]));
  }

  function clockLabel(total) {
    const minutes = Math.floor(total / 60);
    const seconds = total % 60;
    return minutes + ":" + (seconds < 10 ? "0" : "") + seconds;
  }

  function gameButtons(games) {
    return games.map((game) => button(game.title, {}, () => go("#/play/" + game.id)));
  }

  function gameRow(para) {
    const games = (window.GAME_LIST || []).filter((game) => game.para === para);
    const plain = games.filter((game) => !game.timed);
    const timed = games.filter((game) => game.timed);
    const rows = [
      el("div", { class: "row" }, [
        el("span", { class: "tag play", text: "თამაში" }),
      ].concat(gameButtons(plain))),
    ];
    if (timed.length) {
      rows.push(el("div", { class: "row" }, [
        el("span", { class: "tag play", text: clockLabel(timed[0].seconds) }),
      ].concat(gameButtons(timed))));
    }
    return el("div", {}, rows);
  }

  function levelRow(set) {
    return el("div", { class: "row" }, [
      el("span", { class: "tag " + set.level, text: set.kicker + " · " + set.items.length }),
      button("გახსნა", {}, () => go("#/" + set.para + "/" + set.level + "/1")),
      button("ბეჭდვა", { class: "solid" }, () => printAll(set)),
    ]);
  }

  function listRow(set) {
    return el("div", { class: "row" }, [
      el("span", { class: "tag " + set.level, text: set.kicker + " · სია · " + set.items.length }),
      button("გახსნა", {}, () => go("#/" + set.para + "/" + set.level)),
      button("ბეჭდვა", { class: "solid" }, () => {
        sessionStorage.setItem("autoprint", "1");
        go("#/" + set.para + "/" + set.level);
      }),
    ]);
  }

  function listSheet(set) {
    const head = el("header", { class: "head" }, [
      el("div", {}, [
        el("p", { class: "brand", text: set.brand || "მათემატიკა · V კლასი" }),
        el("p", { class: "para", text: "§" + set.para + ". " + set.title }),
      ]),
      el("p", { class: "num" }, [set.kicker, el("b", { text: String(set.items.length) })]),
    ]);
    const meta = el("div", { class: "meta" }, [
      el("div", {}, ["სახელი: ", el("span")]),
      el("div", {}, ["თარიღი: ", el("span")]),
    ]);
    const items = set.items.map((item) => el("li", {}, [
      el("p", { class: "list-say", text: item.say }),
      item.task ? el("p", { class: "list-task", text: item.task }) : null,
      el("p", { class: "list-answer" }, ["პასუხი:", el("i")]),
    ]));
    return el("article", { class: "list-paper" }, [
      head,
      meta,
      el("ol", { class: "work-list" }, items),
    ]);
  }

  function renderList(set) {
    document.title = "§" + set.para + " " + set.kicker + " · სია";
    const tools = [
      button("ბეჭდვა", { class: "solid" }, () => window.print()),
      el("span", { class: "hint", text: set.items.length + " ამოცანა ერთ სიაშია." }),
    ];
    app.replaceChildren(
      bar(set, tools),
      el("div", { class: "pile" }, [listSheet(set)])
    );
    if (sessionStorage.getItem("autoprint") === "1") {
      sessionStorage.removeItem("autoprint");
      const print = () => setTimeout(() => window.print(), 150);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(print);
      else print();
    }
  }

  function renderOne(set, n) {
    const item = set.items[n - 1];
    document.title = "§" + set.para + " " + set.kicker + " · " + n;
    const jump = el("select", {
      "aria-label": "სავარჯიშოს ნომერი",
      onchange: (event) => go("#/" + set.para + "/" + set.level + "/" + event.target.value),
    }, set.items.map((it) => el("option", {
      value: String(it.n),
      text: String(it.n),
      selected: it.n === n ? "selected" : null,
    })));

    const tools = [
      button("← წინა", { disabled: n === 1 }, () => go("#/" + set.para + "/" + set.level + "/" + (n - 1))),
      jump,
      button("შემდეგი →", { disabled: n === set.items.length }, () => go("#/" + set.para + "/" + set.level + "/" + (n + 1))),
      el("span", { class: "grow" }),
      button("ამ ფურცლის ბეჭდვა", { class: "solid" }, () => window.print()),
      button(set.items.length + " ფურცელი", {}, () => printAll(set)),
    ];

    app.replaceChildren(
      bar(set, tools),
      el("div", { class: "pile" }, [sheet(set, item)])
    );
  }

  function renderAll(set) {
    document.title = "§" + set.para + " " + set.kicker + " · " + set.items.length + " ფურცელი";
    const tools = [
      button("ბეჭდვა", { class: "solid" }, () => window.print()),
      el("span", { class: "hint", text: set.items.length + " გვერდი, თითო სავარჯიშო ცალკე ფურცელზე." }),
    ];
    app.replaceChildren(
      bar(set, tools),
      el("div", { class: "pile" }, set.items.map((item) => sheet(set, item)))
    );
    if (sessionStorage.getItem("autoprint") === "1") {
      sessionStorage.removeItem("autoprint");
      const print = () => setTimeout(() => window.print(), 150);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(print);
      else print();
    }
  }

  function renderMissing() {
    document.title = "სავარჯიშოები";
    app.replaceChildren(el("div", { class: "wrap missing" }, [
      el("h1", { text: "ეს გვერდი ჯერ არ არის" }),
      el("p", { class: "lede", text: "ეს გვერდი სავარჯიშოების სიაში არ არის." }),
      button("მთავარზე დაბრუნება", { class: "solid" }, () => go("#/")),
    ]));
  }

  function render() {
    const parts = (location.hash || "#/").replace(/^#\/?/, "").split("/").filter(Boolean);
    if (parts.length === 0) {
      renderHome();
      return;
    }
    if (parts[0] === "play") {
      const ok = window.mountGame(app, parts[1], { el: el, button: button, go: go });
      if (!ok) renderMissing();
      window.scrollTo(0, 0);
      return;
    }
    const set = find(parts[0], parts[1]);
    if (!set) {
      renderMissing();
      return;
    }
    if (set.list) {
      renderList(set);
      window.scrollTo(0, 0);
      return;
    }
    const mode = parts[2] || "1";
    if (mode === "all") renderAll(set);
    else {
      const n = parseInt(mode, 10);
      if (!n || n < 1 || n > set.items.length) renderMissing();
      else renderOne(set, n);
    }
    window.scrollTo(0, 0);
  }

  document.addEventListener("keydown", (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    if (event.target.closest("input, textarea, select, button")) return;
    const match = (location.hash || "").match(/^#\/(\d+)\/(easy|hard|third)\/(\d+)$/);
    if (!match) return;
    const set = find(match[1], match[2]);
    const n = parseInt(match[3], 10);
    if (event.key === "ArrowRight" && set && n < set.items.length) go("#/" + match[1] + "/" + match[2] + "/" + (n + 1));
    if (event.key === "ArrowLeft" && n > 1) go("#/" + match[1] + "/" + match[2] + "/" + (n - 1));
  });

  window.addEventListener("hashchange", render);
  if (!location.hash) location.hash = "#/";
  render();
})();
