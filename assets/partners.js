(() => {
  const partners = [
    {
      name: "PT Greenfields Indonesia",
      logo: "assets/images/mitra/Greenfields.svg",
      evidence: "https://polije.ac.id/tefa-milk-polije-perkuat-komitmen-kampus-dukung-target-sdgs/",
    },
    {
      name: "PT Mitra Tani 27",
      logo: "assets/images/mitra/mitra27.png",
      evidence: "https://polije.ac.id/tefa-milk-polije-perkuat-komitmen-kampus-dukung-target-sdgs/",
    },
    {
      name: "BFH HAFL Switzerland",
      logo: "assets/images/mitra/BFH.png",
      evidence: "https://polije.ac.id/polije-perkuat-pembelajaran-berbasis-praktik-melalui-implementasi-tefa-learning-centre-bersama-hafl/",
    },
    {
      name: "PT Nuart Jidoka Utama",
      logo: "assets/images/mitra/NJU.png",
      evidence: "https://polije.ac.id/pt-nuart-gandeng-polije-kembangkan-santan-cair/",
    },
    {
      name: "PT Tabura Gentri Nusantara",
      logo: "assets/images/mitra/TGN.avif",
      evidence: "https://polije.ac.id/tefa-uht-polije-jadi-lokasi-uji-coba-produk-bersama-pt-nju-dan-tabura/",
    },
    {
      name: "PT Mirota KSM",
      logo: "assets/images/mitra/Mirota.png",
    },
    {
      name: "PT Brenntag",
      logo: "assets/images/mitra/Brenntag.svg",
    },
    {
      name: "Jember State Polytechnic",
      logo: "assets/images/mitra/Polije.png",
    },
    {
      name: "Polije Commercial",
      logo: "assets/images/mitra/Polije%20Commercial.png",
    },
    {
      name: "Information Technology Department, Polije",
      logo: "assets/images/mitra/Jurusan-TI-Polije.jpeg",
    },
  ];

  const marquee = document.getElementById("partner-marquee");
  const track = document.getElementById("partner-track");
  if (!marquee || !track) return;

  function createPartnerCard(partner, isDuplicate) {
    const card = document.createElement(partner.evidence && !isDuplicate ? "a" : "div");
    card.className =
      "flex shrink-0 items-center justify-center px-4 py-2 opacity-90 transition hover:opacity-100 focus:opacity-100 focus:outline-none sm:px-6";
    if (partner.evidence && !isDuplicate) {
      card.href = partner.evidence;
      card.target = "_blank";
      card.rel = "noopener noreferrer";
    }
    card.setAttribute("role", isDuplicate ? "presentation" : "listitem");
    if (isDuplicate) {
      card.setAttribute("aria-hidden", "true");
    } else {
      card.setAttribute("aria-label", partner.name);
      card.title = partner.name;
    }

    const img = document.createElement("img");
    img.src = partner.logo;
    img.alt = isDuplicate ? "" : `${partner.name} logo`;
    img.loading = "eager";
    img.decoding = "async";
    img.className = "h-14 w-auto max-w-none object-contain sm:h-16 md:h-20";
    card.appendChild(img);

    return card;
  }

  track.innerHTML = "";
  partners.forEach((p) => track.appendChild(createPartnerCard(p, false)));
  partners.forEach((p) => track.appendChild(createPartnerCard(p, true)));

  let offset = 0;
  let paused = false;
  let lastTime = performance.now();
  const SPEED_PX_PER_SEC = 48;

  marquee.addEventListener("mouseenter", () => {
    paused = true;
  });
  marquee.addEventListener("mouseleave", () => {
    paused = false;
    lastTime = performance.now();
  });
  marquee.addEventListener("focusin", () => {
    paused = true;
  });
  marquee.addEventListener("focusout", () => {
    paused = false;
    lastTime = performance.now();
  });

  function tick(now) {
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;
    if (!paused) {
      const halfWidth = track.scrollWidth / 2;
      if (halfWidth > 0) {
        offset -= SPEED_PX_PER_SEC * dt;
        if (Math.abs(offset) >= halfWidth) {
          offset += halfWidth;
        }
        track.style.transform = `translate3d(${offset}px, 0, 0)`;
      }
    }
    requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
})();
