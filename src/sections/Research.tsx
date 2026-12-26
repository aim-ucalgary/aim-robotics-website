import { useCallback, useEffect, useRef, useState } from "react";
import SectionLabel from "../components/SectionLabel";
import { research } from "../content/loader";
import "./Research.css";

/** Full web addresses open in a new tab; paths like "/research/x" stay on the AIM site. */
const isExternal = (href: string) => /^https?:\/\//i.test(href);

/** Topics repeat in groups: one large card followed by two small ones. */
const GROUP_SIZE = 3;

/** 05 / Research — image cards in groups of three; further groups scroll sideways. */
function Research() {
  const trackRef = useRef<HTMLUListElement | null>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const updateButtons = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    setCanPrev(track.scrollLeft > 4);
    setCanNext(track.scrollLeft + track.clientWidth < track.scrollWidth - 4);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    updateButtons();
    track.addEventListener("scroll", updateButtons, { passive: true });
    window.addEventListener("resize", updateButtons);
    return () => {
      track.removeEventListener("scroll", updateButtons);
      window.removeEventListener("resize", updateButtons);
    };
  }, [updateButtons]);

  const scroll = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    // One group fills the track, so a full step is its width plus the gap.
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    track.scrollBy({ left: (track.clientWidth + gap) * direction, behavior: "smooth" });
  };

  return (
    <section id="research" className="research" aria-labelledby="research-heading">
      <div className="container">
        <SectionLabel>{research.sectionLabel}</SectionLabel>

        <div className="research__top reveal">
          <h2 id="research-heading" className="research__heading">
            {research.heading}
          </h2>
          <p className="research__intro">{research.intro}</p>
        </div>

        <ul ref={trackRef} className="research__track reveal" tabIndex={0} aria-label="Research topics">
          {research.topics.map((topic, index) => {
            const isLarge = index % GROUP_SIZE === 0;
            const external = topic.href ? isExternal(topic.href) : false;

            const card = (
              <>
                {topic.image ? (
                  <img
                    src={topic.image}
                    alt={topic.imageAlt ?? topic.title}
                    className="research__image"
                    loading="lazy"
                  />
                ) : (
                  <span className="research__placeholder">Image coming soon</span>
                )}
                <div className="research__caption">
                  <h3 className="research__title">{topic.title}</h3>
                  {isLarge && topic.description ? (
                    <p className="research__description">{topic.description}</p>
                  ) : null}
                  {topic.href ? (
                    <span className="research__cta">
                      Read the paper <span aria-hidden="true">↗</span>
                    </span>
                  ) : null}
                </div>
              </>
            );

            return (
              <li key={topic.id} className="research__card">
                {topic.href ? (
                  <a
                    className="research__link"
                    href={topic.href}
                    {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                  >
                    {card}
                    {external && <span className="visually-hidden"> (opens in a new tab)</span>}
                  </a>
                ) : (
                  <div className="research__link">{card}</div>
                )}
              </li>
            );
          })}
        </ul>

        {/* Only needed once there are more topics than fit in one group. */}
        {canPrev || canNext ? (
          <div className="research__controls">
            <button
              type="button"
              className="research__arrow"
              onClick={() => scroll(-1)}
              disabled={!canPrev}
              aria-label="Scroll research topics left"
            >
              ←
            </button>
            <button
              type="button"
              className="research__arrow"
              onClick={() => scroll(1)}
              disabled={!canNext}
              aria-label="Scroll research topics right"
            >
              →
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}

export default Research;
