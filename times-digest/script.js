(() => {
  const nodes = document.querySelectorAll(
    ".brief, .story, .closing, .pulse li, .note"
  );

  nodes.forEach((node) => node.classList.add("reveal"));

  if (!("IntersectionObserver" in window)) {
    nodes.forEach((node) => node.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    {
      threshold: 0.18,
      rootMargin: "0px 0px -8% 0px",
    }
  );

  nodes.forEach((node) => observer.observe(node));
})();
