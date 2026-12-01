import { useEffect, useState } from "react";
import TechnicalLabel from "./TechnicalLabel";
import type { ExecutivesBlock, SubteamSlides, TeamPhotoBlock } from "../content/types";
import "./TeamGallery.css";

/** A photo that falls back to a placeholder when the path is empty or fails to load. */
function Photo({ src, alt, className }: { src?: string; alt: string; className: string }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className={`${className} team-gallery__placeholder`} role="img" aria-label={`${alt} (photo coming soon)`}>
        <span>Photo coming soon</span>
      </div>
    );
  }

  return <img className={className} src={src} alt={alt} loading="lazy" decoding="async" onError={() => setFailed(true)} />;
}

/** One subteam photo at a time, moving to the next every few seconds. */
function SubteamSlideshow({ label, slides, interval = 3000 }: SubteamSlides) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    // Hold still for people who have asked for reduced motion; the dots still work.
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (paused || reduceMotion || slides.length < 2) return;

    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, interval);
    return () => window.clearInterval(timer);
  }, [paused, interval, slides.length]);

  if (slides.length === 0) return null;

  return (
    <div className="team-gallery__block reveal">
      <TechnicalLabel className="team-gallery__label">{label}</TechnicalLabel>

      <figure
        className="team-gallery__slideshow"
        aria-roledescription="carousel"
        aria-label="Subteam photos"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        <div className="team-gallery__frame team-gallery__frame--wide team-gallery__slides">
          {slides.map((slide, index) => (
            <div
              key={slide.name}
              className={`team-gallery__slide${index === active ? " is-active" : ""}`}
              aria-hidden={index !== active}
            >
              <Photo src={slide.photo} alt={`${slide.name} subteam`} className="team-gallery__image" />
            </div>
          ))}
        </div>

        <figcaption className="team-gallery__slide-caption">
          {slides.map((slide, index) => (
            <span
              key={slide.name}
              className={`team-gallery__slide-name${index === active ? " is-active" : ""}`}
              aria-hidden={index !== active}
            >
              {slide.name}
            </span>
          ))}
        </figcaption>

        <div className="team-gallery__dots">
          {slides.map((slide, index) => (
            <button
              key={slide.name}
              type="button"
              className={`team-gallery__dot${index === active ? " is-active" : ""}`}
              aria-label={`Show ${slide.name}`}
              aria-current={index === active || undefined}
              onClick={() => setActive(index)}
            />
          ))}
        </div>
      </figure>
    </div>
  );
}

interface TeamGalleryProps {
  fullTeam?: TeamPhotoBlock;
  executives?: ExecutivesBlock;
  subteamSlides?: SubteamSlides;
}

/** Full-team photo, then the executives (group photo + portraits), then the subteam slideshow. */
function TeamGallery({ fullTeam, executives, subteamSlides }: TeamGalleryProps) {
  return (
    <div className="team-gallery">
      {fullTeam ? (
        <figure className="team-gallery__block reveal">
          <TechnicalLabel className="team-gallery__label">{fullTeam.label}</TechnicalLabel>
          <div className="team-gallery__frame team-gallery__frame--full">
            <Photo src={fullTeam.photo} alt={fullTeam.alt ?? fullTeam.label} className="team-gallery__image" />
          </div>
        </figure>
      ) : null}

      {executives ? (
        <div className="team-gallery__block">
          <figure className="reveal">
            <TechnicalLabel className="team-gallery__label">{executives.label}</TechnicalLabel>
            <div className="team-gallery__frame team-gallery__frame--wide">
              <Photo src={executives.photo} alt={executives.alt ?? executives.label} className="team-gallery__image" />
            </div>
          </figure>

          <ul className="team-gallery__execs">
            {executives.members.map((member, index) => (
              <li
                key={`${member.name}-${index}`}
                className="team-gallery__exec reveal"
                style={{ transitionDelay: `${(index % 7) * 60}ms` }}
              >
                <div className="team-gallery__frame team-gallery__frame--portrait">
                  <Photo src={member.photo} alt={member.name} className="team-gallery__image" />
                </div>
                <span className="team-gallery__name">{member.name}</span>
                {member.role ? <span className="team-gallery__role">{member.role}</span> : null}
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {subteamSlides ? <SubteamSlideshow {...subteamSlides} /> : null}
    </div>
  );
}

export default TeamGallery;
