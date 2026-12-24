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

  function tile(text, tone) {
    return el("span", { class: "tile" + (tone ? " " + tone : ""), text: text == null ? "" : String(text) });
  }

  function numberTiles(text, lastTone) {
    const chars = String(text).split("");
    return el("span", { class: "digits" }, chars.map((char, index) => tile(char, index === chars.length - 1 ? lastTone : "")));
  }

  function swatch(tone, label) {
    return el("span", { class: "swatch " + tone }, [el("i"), label]);
  }

  function figure(kids) {
    return el("div", { class: "figure" }, kids);
  }

  function cueBox(cue) {
    const marked = cue.mark == null ? "" : String(cue.mark);
    const evenTone = "02468".includes(marked) ? "teal" : "coral";
    let body = null;
    if (cue.kind === "beads" && cue.show) {
      body = figure([
        numberTiles(cue.show, evenTone),
        swatch("teal", "ლუწი"),
        swatch("coral", "კენტი"),
      ]);
    } else if (cue.kind === "beads" && cue.slot === "even") {
      body = figure([
        el("span", { class: "digits" }, [tile(""), tile("", "teal")]),
        swatch("teal", "მეორე ციფრი ლუწია"),
      ]);
    } else if (cue.kind === "beads" && cue.slot === "odd") {
      body = figure([
        tile("", "coral"),
        swatch("coral", "კენტი"),
        el("span", { class: "digits" }, ["9", "7", "5", "3", "1"].map((digit) => tile(digit, "coral"))),
      ]);
    } else if (cue.kind === "chips" && marked) {
      const allowed = cue.digits.map(String);
      body = figure([
        el("span", { class: "fig-label", text: "ბოლო" }),
        tile(marked, allowed.includes(marked) ? "gold" : "coral"),
        el("span", { class: "fig-label", text: "შეიძლება" }),
        el("span", { class: "digits" }, cue.digits.map((digit) => tile(digit, "gold"))),
      ]);
    } else if (cue.kind === "chips") {
      body = figure([
        el("span", { class: "fig-label", text: "ბოლო ციფრი" }),
        el("span", { class: "digits" }, cue.digits.map((digit) => tile(digit, "gold"))),
      ]);
    } else if (cue.kind === "tiles") {
      const bits = [];
      cue.digits.forEach((digit, index) => {
        if (index) bits.push(el("span", { class: "sign", text: "+" }));
        bits.push(tile(digit, index % 2 ? "coral" : "teal"));
      });
      bits.push(el("span", { class: "sign", text: "→" }));
      bits.push(tile("?", "blank"));
      body = figure([el("span", { class: "fig-label", text: "შეკრიბე" }), el("span", { class: "digits" }, bits)]);
    } else if (cue.kind === "dots") {
      const stones = [];
      for (let n = 1; n <= cue.n; n += 1) stones.push(tile(n, "plain"));
      body = figure([el("span", { class: "fig-label", text: cue.tag || "1-იდან ნახე" }), el("span", { class: "digits" }, stones)]);
    } else if (cue.kind === "words") {
      body = figure(cue.words.map((word, index) => el("span", { class: "ticket " + (index % 2 ? "coral" : "teal"), text: word })));
    } else if (cue.kind === "arrow") {
      body = figure([
        tile(cue.from, "ink"),
        el("span", { class: "sign", text: "→" }),
        tile("", "blank"),
      ]);
    } else if (cue.kind === "groups") {
      const colors = ["teal", "coral", "gold", "violet", "blue"];
      const packs = [];
      for (let group = 0; group < cue.groups; group += 1) {
        const dots = [];
        for (let n = 0; n < cue.each; n += 1) dots.push(el("i"));
        packs.push(el("span", { class: "bunch " + colors[group % colors.length] }, dots));
      }
      body = figure([el("span", { class: "fig-label", text: "დათვალე" }), el("span", { class: "bunches" }, packs)]);
    } else if (cue.kind === "pair") {
      body = figure([
        el("span", { class: "ticket teal", text: cue.left }),
        el("span", { class: "sign", text: "?" }),
        el("span", { class: "ticket coral", text: cue.right }),
      ]);
    } else if (cue.kind === "parts") {
      body = figure([el("span", { class: "digits" }, cue.parts.map((part, index) => tile(part, ["teal", "gold", "coral", "ink"][index % 4])))]);
    } else if (cue.kind === "cards") {
      body = figure([
        el("span", { class: "fig-label", text: "პატარიდან" }),
        el("span", { class: "digits" }, cue.digits.map((digit, index) => tile(digit, ["coral", "gold", "teal", "violet"][index % 4]))),
      ]);
    } else if (cue.kind === "ends") {
      body = figure([
        el("span", { class: "ball small" }, [el("b", { text: "პატარა" })]),
        el("span", { class: "ball big" }, [el("b", { text: "დიდი" })]),
      ]);
    } else if (cue.kind === "sums") {
      const rows = cue.rows.map((digits, rowIndex) => {
        const bits = [el("span", { class: "fig-label", text: cue.names[rowIndex] })];
        digits.forEach((digit, index) => {
          if (index) bits.push(el("span", { class: "sign", text: "+" }));
          bits.push(tile(digit, rowIndex % 2 ? "coral" : "teal"));
        });
        bits.push(el("span", { class: "sign", text: "→" }));
        bits.push(tile("?", "blank"));
        return el("span", { class: "digits" }, bits);
      });
      body = figure(rows);
    } else if (cue.kind === "half") {
      body = figure([
        el("span", { class: "fig-label", text: "შუაზე" }),
        el("span", { class: "split" }, [el("i"), el("b", { text: "÷2" }), el("i")]),
      ]);
    }
    return el("div", { class: "cue" }, [body]);
  }

  function pupilSheet(set, item) {
    const face = el("div", { class: "face" }, [
      item.tag ? el("p", { class: "scene-tag", text: item.tag }) : null,
      item.task ? el("div", { class: "task", text: item.task }) : null,
      item.say ? el("p", { class: "clue", text: item.say }) : null,
      item.cue ? cueBox(item.cue) : null,
      el("div", { class: "one-answer" }, [
        el("div", { class: "one-rect" }),
      ]),
    ]);
    const scenes = {
      night: "assets/gf-night.jpg",
      falls: "assets/gf-falls.jpg",
      autumn: "assets/gf-autumn.jpg",
      lake: "assets/gf-lake.jpg",
      meadow: "assets/gf-meadow.jpg",
    };
    const order = ["night", "falls", "autumn", "lake", "meadow"];
    const key = scenes[item.scene] ? item.scene : order[(item.n - 1) % order.length];
    const src = item.art || scenes[key];
    return el("article", { class: "sheet pupil " + key }, [
      el("img", { class: "banner", src: src, alt: "" }),
      face,
      el("img", { class: "banner flip", src: src, alt: "" }),
    ]);
  }

  function ink(markup, className) {
    const wrap = el("div", { class: className });
    wrap.innerHTML = markup;
    return wrap;
  }

  function journalSketch(item) {
    return el("div", { class: "sketch" }, [
      el("img", { src: item.art, alt: "" }),
    ]);
  }

  function journalSheet(set, item) {
    const grainId = "grain" + item.n;
    return el("article", { class: "sheet journal stain-" + ((item.n % 3) + 1) }, [
      ink(
        "<svg viewBox='0 0 120 120' preserveAspectRatio='none'><filter id='" + grainId + "'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/></filter><rect width='120' height='120' filter='url(#" + grainId + ")'/></svg>",
        "grain"
      ),
      el("p", { class: "journal-kicker", text: "ჩანაწერი " + item.n }),
      el("h2", { class: "journal-title", text: item.title }),
      journalSketch(item),
      item.caption ? el("p", { class: "sketch-caption", text: item.caption }) : null,
      el("div", { class: "task", text: item.task }),
      item.say ? el("p", { class: "journal-note", text: item.say }) : null,
      el("div", { class: "journal-write" }, [
        el("i"),
      ]),
    ]);
  }

  function sheet(set, item) {
    if (set.journal) return journalSheet(set, item);
    if (set.pupil) return pupilSheet(set, item);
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
    const title = el("span", { class: "where", text: set.intro ? "II წიგნი · " + set.kicker : "§" + set.para + " · " + set.kicker });
    return el("div", { class: "bar noprint" }, [
      el("div", { class: "bar-inner" }, [home, title].concat(extra || [])),
    ]);
  }

  function siteHead() {
    return el("header", { class: "site-head noprint" }, [
      el("div", { class: "site-head-inner" }, [
        el("a", { class: "brand-link", href: "#/" }, [
          el("span", { class: "brand-mark", text: "V" }),
          "მათემატიკა · V კლასი",
        ]),
        el("a", { class: "holiday-link", href: "ardegebi.html" }, ["თამაში"]),
      ]),
    ]);
  }

  function cardsFor(groups) {
    return groups.map((group) => {
      const easy = find(group.para, "easy");
      const hard = find(group.para, "hard");
      const lists = data.sets.filter((set) => set.para === group.para && set.list);
      const pupils = data.sets.filter((set) => set.para === group.para && set.pupil);
      return el("section", { class: "card" }, [
        el("p", { class: "eyebrow", text: group.eyebrow }),
        el("h2", { text: easy.title }),
        el("p", { class: "about", text: easy.about }),
        levelRow(easy),
        levelRow(hard),
      ].concat(pupils.map(levelRow)).concat(lists.map(listRow)).concat([
        gameRow(group.para),
      ]));
    });
  }

  function renderHome() {
    document.title = "სავარჯიშოები · მათემატიკა";
    const book1 = [
      { para: "10", eyebrow: "I წიგნი · §10" },
      { para: "11", eyebrow: "I წიგნი · §11" },
      { para: "12", eyebrow: "I წიგნი · §12" },
      { para: "13", eyebrow: "I წიგნი · §13" },
    ];
    const book2 = [
      { para: "1", eyebrow: "II წიგნი · §1" },
      { para: "2", eyebrow: "II წიგნი · §2" },
      { para: "3", eyebrow: "II წიგნი · §3" },
    ];

    app.replaceChildren(
      siteHead(),
      el("div", { class: "wrap" }, [
        el("section", { class: "hero" }, [
          el("div", { class: "hero-copy" }, [
            el("p", { class: "eyebrow", text: "I და II წიგნი" }),
            el("h1", { text: "სავარჯიშოები" }),
            el("p", { class: "lede", text: "აირჩიე თემა, გახსენი ფურცელი ან ითამაშე. არდადეგებზე მთელი სემესტრი ერთ თამაშში გაიმეორე." }),
            el("div", { class: "hero-actions" }, [
              el("a", { class: "play-now", href: "ardegebi.html" }, ["თამაშის დაწყება"]),
              el("a", { class: "ghost", href: "prezentacia-intro.html" }, ["60 სავარჯიშო დაფაზე"]),
            ]),
          ]),
          el("a", { class: "hero-game", href: "ardegebi.html" }, [
            el("small", { text: "არდადეგები" }),
            el("strong", { text: "ზამთრის რუკა" }),
            el("span", { text: "11 ნაწილი · 44 ვარსკვლავი" }),
          ]),
        ]),
        el("div", { class: "tool-grid" }, [
          el("a", { href: "prezentacia-13.html" }, [el("b", { text: "§13 პრეზენტაცია" }), el("span", { text: "ხარისხი და ჩაწერა" })]),
          el("a", { href: "damoukidebeli-2.html" }, [el("b", { text: "დამოუკიდებელი" }), el("span", { text: "ოთხი თემა ერთად" })]),
          el("a", { href: "prezentacia-II-1.html" }, [el("b", { text: "II წიგნი · §1" }), el("span", { text: "ჯერადი და გამყოფი" })]),
          el("a", { href: "#/0/homework" }, [el("b", { text: "დავალება" }), el("span", { text: "ერთი ფურცელი, 10 სავარჯიშო" })]),
        ]),
        el("h2", { class: "book-title", text: "I წიგნი" }),
        el("div", { class: "cards two-col" }, cardsFor(book1)),
        el("h2", { class: "book-title", text: "II წიგნი" }),
        el("div", { class: "cards two-col" }, [introCard(), homeworkCard()]),
        el("p", { class: "hint" }, [
          "პრეზენტაციები: ",
          el("a", { href: "prezentacia-II-1.html" }, ["§1 ჯერადი"]),
          " · ",
          el("a", { href: "prezentacia-II-2.html" }, ["§2 მარტივი"]),
          " · ",
          el("a", { href: "prezentacia-II-3.html" }, ["§3 წრეწირი"]),
        ]),
        el("div", { class: "cards two-col" }, cardsFor(book2)),
      ])
    );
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
    if (!games.length) return null;
    const plain = games.filter((game) => !game.timed);
    const timed = games.filter((game) => game.timed);
    const rows = [];
    if (plain.length) {
      rows.push(el("div", { class: "row" }, [
        el("span", { class: "tag play", text: "თამაში" }),
      ].concat(gameButtons(plain))));
    }
    if (timed.length) {
      rows.push(el("div", { class: "row" }, [
        el("span", { class: "tag play", text: clockLabel(timed[0].seconds) }),
      ].concat(gameButtons(timed))));
    }
    return el("details", { class: "games-fold" }, [
      el("summary", { text: "თამაშები · " + games.length }),
    ].concat(rows));
  }

  function introCard() {
    const set = find("0", "intro");
    if (!set) return null;
    return el("section", { class: "card" }, [
      el("p", { class: "eyebrow", text: "II წიგნი · შესავალი" }),
      el("h2", { text: "შესავალი" }),
      el("p", { class: "about", text: "ერთი ფურცელი. ზემოთ სახელი, გვარი და თარიღი." }),
      el("div", { class: "row" }, [
        el("span", { class: "tag easy", text: "1 ფურცელი" }),
        button("გახსნა", {}, () => go("#/0/intro")),
        button("ბეჭდვა", { class: "solid" }, () => {
          sessionStorage.setItem("autoprint", "1");
          go("#/0/intro");
        }),
      ]),
    ]);
  }

  function homeworkCard() {
    const set = find("0", "homework");
    if (!set) return null;
    return el("section", { class: "card" }, [
      el("p", { class: "eyebrow", text: "II წიგნი · დავალება" }),
      el("h2", { text: "დავალება" }),
      el("p", { class: "about", text: "ერთი ფურცელი. ზემოთ სახელი, გვარი და თარიღი. 10 სავარჯიშო." }),
      el("div", { class: "row" }, [
        el("span", { class: "tag easy", text: "1 ფურცელი" }),
        button("გახსნა", {}, () => go("#/0/homework")),
        button("ბეჭდვა", { class: "solid" }, () => {
          sessionStorage.setItem("autoprint", "1");
          go("#/0/homework");
        }),
      ]),
    ]);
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

  function lined(count, className) {
    const box = el("div", { class: className || "scratch" });
    for (let i = 0; i < count; i += 1) box.append(el("div", { class: "rule" }));
    return box;
  }

  function introSheet(set) {
    const letters = ["ა", "ბ", "გ", "დ", "ე"];
    const meta = el("div", { class: "intro-meta" }, [
      el("div", {}, ["სახელი", el("span")]),
      el("div", {}, ["გვარი", el("span")]),
      el("div", {}, ["თარიღი", el("span")]),
    ]);
    const blocks = set.items.map((item) => {
      const kids = [el("h2", {}, [item.n + ". " + item.say])];
      if (item.parts) {
        item.parts.forEach((part, index) => {
          kids.push(el("div", { class: "intro-part" }, [
            el("p", { class: "intro-expr" }, [letters[index] + ") " + part]),
            lined(item.lines, "scratch intro-scratch"),
          ]));
        });
      } else if (item.task) {
        kids.push(el("p", { class: "intro-expr" }, [item.task]));
        kids.push(lined(item.lines, "scratch intro-scratch"));
      }
      return el("section", { class: "intro-item" }, kids);
    });
    return el("article", { class: "sheet intro-sheet" + (set.compact ? " intro-compact" : "") }, [meta].concat(blocks));
  }

  function renderIntro(set) {
    document.title = "II წიგნი · " + set.kicker;
    const tools = [
      button("ბეჭდვა", { class: "solid" }, () => window.print()),
    ];
    app.replaceChildren(
      bar(set, tools),
      el("div", { class: "pile" }, [introSheet(set)])
    );
    if (sessionStorage.getItem("autoprint") === "1") {
      sessionStorage.removeItem("autoprint");
      const print = () => setTimeout(() => window.print(), 150);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(print);
      else print();
    }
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
    if (set.intro) {
      renderIntro(set);
      window.scrollTo(0, 0);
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
    const match = (location.hash || "").match(/^#\/(\d+)\/(easy|hard|third|shota|journal)\/(\d+)$/);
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
