(() => {
  const notes = [
    [
      "How do you fit an underwater robot’s electronics into a sealed hull and still reach them between tests?",
      "Hull design",
      "We compared a cylinder with a rectangular, lunchbox-style enclosure. We chose the rectangular hull because it gives us space for a two-level shelf and lets us reach components from above. That access matters when we need to trace a connection or swap a board.",
      "My role",
      "I work across the mechanical and electrical teams on CAD, cooling, and the kill switch. I also solder connections and help test the assembled vehicle, where a small change in component placement can affect cable routing and access.",
    ],
    [
      "Most 3D printers build a part one flat layer at a time. Our team is exploring whether following a curved surface can reduce the need for supports.",
      "Four axes of motion",
      "Our R–θ–Z–A layout combines radial travel, rotation, vertical motion, and tilt. The challenge is keeping the nozzle aligned with the surface while leaving room for the printhead and bed to move.",
      "My role",
      "I work on the motion system and Bowden extrusion setup. We chose a linkage for vertical travel for its mechanical simplicity. In CAD, I look at how the mechanism fits around the existing hardware and where the feed tube needs clearance as the assembly moves.",
    ],
    [
      "In the Autonomous Systems Lab at Texas A&M, I use ROS to help test robotic systems with undergraduate and graduate researchers.",
      "Tracking down a camera issue",
      "During drone testing, the camera and drone weren’t synchronizing as expected. I isolated the components in controlled tests to narrow down the calibration issue and distinguish it from problems elsewhere in the system.",
      "Making tests repeatable",
      "I documented the test procedure so teammates could reproduce the setup, compare observations, and pick up the investigation without repeating the same troubleshooting steps.",
    ],
    [
      "How closely did the people who answered a Pittsburgh transit survey reflect the people who actually used transit?",
      "Building a comparison group",
      "I used American Community Survey public-use microdata to build a demographic reference table. I examined how Census reporting areas overlapped Pittsburgh and compared the survey’s geographic and income distributions with the benchmarks.",
      "Reading the results",
      "I found an approximately 18% discrepancy in the comparison. That gap raised a question about which riders the survey reached and how much weight to give its findings when drawing conclusions about the wider rider population.",
    ],
  ];
  const designs = [...document.querySelectorAll("#designs a")];
  const cards = [...document.querySelectorAll("#engineering .cards .card")];
  const art = [...document.querySelectorAll("#instagram-gallery a")];
  const $ = (s) => document.querySelector(s),
    d = $(".viewer"),
    panel = $("#piece");
  let items, index;
  function show(list, i) {
    items = list;
    index = (i + list.length) % list.length;
    const element = list[index],
      isArt = list !== cards;
    $("#countView").textContent =
      (list === designs
        ? "GRAPHIC DESIGN"
        : isArt
          ? "EDIT GALLERY"
          : "PROJECTS") +
      "   /   0" +
      (index + 1) +
      " OF 0" +
      list.length;
    panel.className = isArt ? "art" : "";
    panel.replaceChildren();
    function put(tag, str) {
      const node = document.createElement(tag);
      node.textContent = str;
      panel.append(node);
      return node;
    }
    if (isArt) {
      const img = element.querySelector("img").cloneNode();
      img.loading = "eager";
      panel.append(img);
      d.setAttribute("aria-labelledby", "countView");
      const link = put("a", "View on Instagram ↗");
      link.href = element.href;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    } else {
      d.setAttribute("aria-labelledby", "pieceTitle");
      put("small", element.querySelector(".tag").textContent);
      put("h3", element.querySelector("h3").textContent).id = "pieceTitle";
      notes[index].forEach((s, j) => put(j % 2 ? "h4" : "p", s));
    }
    if (!d.open) d.showModal();
    d.scrollTop = 0;
  }
  cards.forEach((card, i) => {
    const b = document.createElement("button");
    b.className = "more";
    b.textContent = "View project  ↗";
    b.setAttribute(
      "aria-label",
      "View project — " + card.querySelector("h3").textContent,
    );
    b.onclick = () => show(cards, i);
    card.append(b);
  });
  for (const collection of [art, designs])
    collection.forEach((a, i) => {
      if (collection === art)
        a.querySelector("img").alt = [
          "Dark portrait of a masked figure",
          "Two figures connected by a red thread",
          "Two characters facing each other in bed",
          "Black and white manga close-up",
          "Red-eyed portrait framed by manga panels",
          "Green-haired figure against orange flames",
        ][i];
      a.setAttribute("aria-label", "Enlarge " + a.querySelector("img").alt);
      a.onclick = (e) => {
        if (e.ctrlKey || e.metaKey || e.shiftKey) return;
        e.preventDefault();
        show(collection, i);
      };
    });
  $("#exitView").onclick = () => d.close();
  $("#prevView").onclick = () => show(items, index - 1);
  $("#nextView").onclick = () => show(items, index + 1);
  d.onkeydown = (e) => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight")
      show(items, index + (e.key === "ArrowRight" ? 1 : -1));
  };
  d.onclick = (e) => {
    if (e.target === d) d.close();
  };
})();
