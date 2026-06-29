(function(){
  if (!window.gsap) return;
  const els = document.querySelectorAll('.bento-card, .compare-card, .media-frame');
  els.forEach((el, i) => {
    gsap.from(el, {
      opacity: 0,
      y: 20,
      duration: 0.6,
      delay: i * 0.05,
      scrollTrigger: {
        trigger: el,
        start: 'top 85%'
      }
    });
  });
})();