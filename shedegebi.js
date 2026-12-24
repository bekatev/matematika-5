(function () {
  const root = document.getElementById("results");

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

  root.replaceChildren(el("div", { class: "shell" }, [
    el("div", { class: "top" }, [
      el("a", { href: "index.html" }, ["საიტზე დაბრუნება"]),
    ]),
    el("section", { class: "card" }, [
      el("p", { class: "kicker", text: "მასწავლებელი" }),
      el("h1", { text: "შედეგები" }),
      el("p", { class: "lead", text: "მოსწავლეების სია საიტზე არ ჩანს. სახელები და ქულები ინახება მხოლოდ შენს Google Sheet-ში." }),
    ]),
  ]));
})();
