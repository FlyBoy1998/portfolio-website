// Fades content in as it scrolls into view and out again as it leaves.
// - data-reveal: the element fades on its own.
// - data-reveal-group: the element's children fade in one after another.
// Set either to "visible" for content that is already shown on page load (e.g. the
// hero, which has its own CSS entrance), so it only fades once scrolled away.
const STAGGER_DELAY = 120;
const FADE_DURATION = 800;
const FADE_OUT_SPEED = 1.6; // Fading out is this many times faster than fading in
const SLIDE_DISTANCE = "3rem";

const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

const navbarHeight = document.querySelector(".navbar").offsetHeight;
const animations = new WeakMap();
const visibleElements = new WeakSet();

function startsVisible(element) {
  return (
    element.dataset.reveal === "visible" ||
    element.dataset.revealGroup === "visible"
  );
}

function getRevealItems(element) {
  return element.hasAttribute("data-reveal-group")
    ? [...element.children]
    : [element];
}

// Only the hidden state is defined, so items settle into their own styles
function getHiddenKeyframes(isAbove) {
  const offset = isAbove ? `-${SLIDE_DISTANCE}` : SLIDE_DISTANCE;

  return [{ opacity: 0, transform: `translateY(${offset})`, offset: 0 }];
}

function getAnimation(item) {
  if (!animations.has(item)) {
    const animation = item.animate(getHiddenKeyframes(false), {
      duration: FADE_DURATION,
      easing: "ease-out",
      fill: "backwards",
    });

    animation.pause();
    animations.set(item, animation);
  }

  return animations.get(item);
}

function fadeIn(item, index) {
  const animation = getAnimation(item);

  // Skip the stagger if the item is still part way through fading out
  if (animation.currentTime === 0) {
    animation.effect.updateTiming({ delay: index * STAGGER_DELAY });
  }

  animation.playbackRate = 1;
  animation.play();
}

function fadeOut(item, isAbove) {
  // Items without an animation yet (the hero, a new projects page) are fully visible
  const isNewItem = !animations.has(item);
  const animation = getAnimation(item);

  if (isNewItem) animation.finish();

  // Items leave towards the nearest edge. Sliding back into view instead would
  // trigger the observer again and make them flicker.
  animation.effect.setKeyframes(getHiddenKeyframes(isAbove));
  animation.playbackRate = -FADE_OUT_SPEED;
  animation.play();
}

function handleIntersections(entries) {
  const enteringItems = [];

  entries.forEach(
    ({ target, isIntersecting, boundingClientRect, rootBounds }) => {
      if (isIntersecting === visibleElements.has(target)) return;

      if (isIntersecting) {
        visibleElements.add(target);
        enteringItems.push(...getRevealItems(target));
      } else {
        const isAbove = boundingClientRect.top < rootBounds.top;

        visibleElements.delete(target);
        getRevealItems(target).forEach((item) => fadeOut(item, isAbove));
      }
    },
  );

  enteringItems.forEach(fadeIn);
}

function initReveal() {
  const observer = new IntersectionObserver(handleIntersections, {
    // Start fading out before elements are fully gone or behind the navbar
    rootMargin: `-${navbarHeight}px 0px -8% 0px`,
    threshold: 0.2,
  });

  document
    .querySelectorAll("[data-reveal], [data-reveal-group]")
    .forEach((element) => {
      if (startsVisible(element)) {
        visibleElements.add(element);
      } else {
        getRevealItems(element).forEach(getAnimation);
      }

      observer.observe(element);
    });
}

if (!prefersReducedMotion) initReveal();
