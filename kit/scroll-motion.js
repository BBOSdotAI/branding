// GSAP motion for marketing pages. Product UI uses CSS transitions instead.
// Both helpers animate from hidden to the page's normal state, so the content stays readable when GSAP does not load.
// Each returns a cleanup function; in React: useGSAP(() => heroEntrance(gsap, ref.current), { scope: ref })

// opacity and not autoAlpha: visibility: hidden would take the content away from keyboards and screen readers.
const FROM = { y: 24, opacity: 0, duration: 0.8, ease: 'power2.out', stagger: 0.08, clearProps: 'transform,opacity' }

function animate(gsap, root, setup) {
  const media = gsap.matchMedia(root)
  media.add('(prefers-reduced-motion: no-preference)', setup)
  return () => media.revert()
}

/** Elements with data-enter rise in, one after another, in page order. */
export function heroEntrance(gsap, root = document.body) {
  return animate(gsap, root, () => {
    const targets = root.querySelectorAll('[data-enter]')
    if (targets.length) gsap.from(targets, FROM)
  })
}

/** The children of each data-reveal element rise in, staggered, when it scrolls into view. */
export function revealOnScroll(gsap, root = document.body) {
  return animate(gsap, root, () => {
    const tweens = new Map()
    // An observer and not ScrollTrigger: it also works in inner scrollers and after the page changes height.
    const observer = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue
        observer.unobserve(target)
        tweens.get(target).play()
      }
    })
    for (const group of root.querySelectorAll('[data-reveal]')) {
      if (!group.children.length) continue
      tweens.set(group, gsap.from(group.children, { ...FROM, delay: 0.15, paused: true }))
      observer.observe(group)
    }
    return () => observer.disconnect()
  })
}
