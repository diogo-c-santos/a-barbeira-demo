(() => {
  const blocks = document.querySelectorAll(".schedule-block[data-days]");
  if (!blocks.length) {
    return;
  }

  const lisbonDay = new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    timeZone: "Europe/Lisbon",
  }).format(new Date());

  const dayMap = {
    Sun: "0",
    Mon: "1",
    Tue: "2",
    Wed: "3",
    Thu: "4",
    Fri: "5",
    Sat: "6",
  };

  const todayCode = dayMap[lisbonDay];
  if (!todayCode) {
    return;
  }

  blocks.forEach((block) => {
    const days = block.getAttribute("data-days")?.split(",") || [];
    if (days.includes(todayCode)) {
      block.setAttribute("data-today", "true");
      const badge = block.querySelector(".today-badge");
      if (badge) {
        badge.hidden = false;
      }
    }
  });
})();
