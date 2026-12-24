(function () {
  const root = document.getElementById("results");
  const sync = window.ArdegebiSync;
  const OPEN_KEY = "ardegebi-teacher-open";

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

  function opened() {
    return sessionStorage.getItem(OPEN_KEY) === "1";
  }

  function renderLock() {
    const input = el("input", { id: "code", type: "password", autocomplete: "off" });
    const error = el("p", { class: "form-error" });
    root.replaceChildren(el("div", { class: "shell" }, [
      el("div", { class: "top" }, [
        el("a", { href: "index.html" }, ["საიტზე დაბრუნება"]),
      ]),
      el("section", { class: "card" }, [
        el("p", { class: "kicker", text: "მასწავლებელი" }),
        el("h1", { text: "შედეგები" }),
        el("p", { class: "lead", text: "შეიყვანე მასწავლებლის კოდი." }),
        el("label", { class: "field" }, ["კოდი", input]),
        error,
        el("button", {
          class: "big",
          type: "button",
          text: "სიის გახსნა",
          onclick: () => {
            if (input.value.trim() !== sync.teacherCode()) {
              error.textContent = "კოდი არასწორია.";
              return;
            }
            sessionStorage.setItem(OPEN_KEY, "1");
            renderList();
          },
        }),
      ]),
    ]));
  }

  function table(rows) {
    if (!rows.length) {
      return el("p", { class: "lead", text: "ჯერ არცერთი მოსწავლე არ ჩანს." });
    }
    const list = el("div", { class: "score-list" });
    rows.forEach((row, index) => {
      list.append(el("div", { class: "score-row" }, [
        el("span", { class: "score-num", text: String(index + 1) }),
        el("span", { class: "score-name", text: row.first + " " + row.last }),
        el("span", { class: "score-stars", text: "★ " + row.stars + " / 44" }),
        el("span", { class: "score-stations", text: row.stations + " / 11 სადგური" }),
      ]));
    });
    return list;
  }

  async function renderList() {
    const note = el("p", { class: "lead", text: "სია იტვირთება..." });
    const box = el("div");
    root.replaceChildren(el("div", { class: "shell" }, [
      el("div", { class: "top" }, [
        el("a", { href: "index.html" }, ["საიტზე დაბრუნება"]),
        el("a", { href: "ardegebi.html" }, ["თამაში"]),
      ]),
      el("section", { class: "card" }, [
        el("p", { class: "kicker", text: "მასწავლებელი" }),
        el("h1", { text: "ვინ რამდენი აიღო" }),
        note,
        box,
        el("button", { class: "big", type: "button", text: "განახლება", onclick: renderList }),
      ]),
    ]));

    let rows = sync.classList();
    if (sync.sheetUrl()) {
      try {
        const remote = await sync.loadRemote();
        if (remote && remote.length) rows = remote.slice().sort((a, b) => b.stars - a.stars);
        note.textContent = "სია Google Sheet-იდანაა. აქ ჩანს ყველა მოსწავლე, ვინც თამაში დაასრულა ან სადგური გაიარა.";
      } catch (err) {
        note.textContent = "საერთო სია ვერ ჩაიტვირთა. ქვემოთ ამ მოწყობილობის შედეგებია.";
      }
    } else {
      note.textContent = "ახლა ჩანს მხოლოდ ამ მოწყობილობაზე ნათამაშები შედეგები. ტელეფონებიდან რომ ჩანდეს, Google Sheet უნდა ჩაირთოს.";
    }
    box.replaceChildren(table(rows));
  }

  if (opened()) renderList();
  else renderLock();
})();
