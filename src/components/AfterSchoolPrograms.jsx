
import React, { useMemo, useRef, useState } from "react";
import "../css/AfterSchoolPrograms.css";
import { afterSchoolPrograms } from "../data/afterSchoolProjects";

/* Public After-School Programs showcase — project cards without video controls. */

const LEVEL_DESCRIPTIONS = [
  "Discover how components, circuits and technology work by building your first real-world projects.",
  "Build confidence with sensors, practical electronics and creative problem-solving challenges.",
  "Bring your ideas together through more ambitious projects and real-world applications.",
];

function ProjectIcon({ size = 30 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <rect x="8" y="8" width="8" height="8" rx="1.6" stroke="currentColor" strokeWidth="1.7" />
      <path
        d="M10 3v5m4-5v5M10 16v5m4-5v5M3 10h5m-5 4h5m8-4h5m-5 4h5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" />
    </svg>
  );
}

function ArrowIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ChevronIcon({ up = false }) {
  return (
    <svg className={up ? "asp-chevron asp-chevron--up" : "asp-chevron"} width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const countProjects = (levels) => levels.reduce((sum, level) => sum + level.projects.length, 0);

export default function AfterSchoolPrograms() {
  const [activeAge, setActiveAge] = useState(afterSchoolPrograms[0].id);
  const [expandedLevel, setExpandedLevel] = useState(1);
  const [query, setQuery] = useState("");
  const ageTabRefs = useRef([]);

  const program = afterSchoolPrograms.find((item) => item.id === activeAge) || afterSchoolPrograms[0];

  const totalProjects = useMemo(
    () => afterSchoolPrograms.reduce((sum, item) => sum + countProjects(item.levels), 0),
    [],
  );

  const normalizedQuery = query.trim().toLowerCase();

  const filteredLevels = program.levels.map((level) => ({
    ...level,
    projects: level.projects.filter(
      (project) =>
        !normalizedQuery ||
        project.title.toLowerCase().includes(normalizedQuery)
    ),
  }));

  const foundProjects = countProjects(filteredLevels);

  const changeAge = (age) => {
    setActiveAge(age);
    setExpandedLevel(1);
    setQuery("");
  };

  const onTabKeyDown = (event, index) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;

    event.preventDefault();

    const length = afterSchoolPrograms.length;

    const nextIndex = event.key === "Home"
      ? 0
      : event.key === "End"
        ? length - 1
        : event.key === "ArrowRight"
          ? (index + 1) % length
          : (index - 1 + length) % length;

    changeAge(afterSchoolPrograms[nextIndex].id);
    ageTabRefs.current[nextIndex]?.focus();
  };

  return (
    <main className="asp-page" id="main-content">
      <section className="asp-hero" aria-labelledby="asp-page-title">
        <div className="asp-shell asp-hero-layout">
          <div className="asp-hero-copy">
            <div className="asp-eyebrow">
              <span className="asp-eyebrow-dot" /> MINDSPARK EDUTECH · AFTER-SCHOOL LEARNING
            </div>

            <h1 id="asp-page-title">
              Little discoveries.
              <br />
              <em>Big possibilities.</em>
            </h1>

            <p>
              Explore a world of Science, Electronics, Robotics,
              Coding and Technology through exciting, hands-on projects
              designed for every stage of learning.
            </p>

            <div className="asp-hero-actions">
              <a
                href="#asp-programs"
                className="asp-button asp-button--primary"
              >
                Explore projects <ArrowIcon />
              </a>

              <a
                href="tel:+919356214544"
                className="asp-button asp-button--outline"
              >
                Enquire about the program
              </a>
            </div>

            <div
              className="asp-hero-proof"
              aria-label="Learning experience features"
            >
              <span>✦ Hands-on learning</span>
              <span>✦ Three age groups</span>
              <span>✦ Real projects</span>
            </div>
          </div>

          <div className="asp-hero-art" aria-hidden="true">
            <div className="asp-art-grid" />
            <div className="asp-orbit asp-orbit--one" />
            <div className="asp-orbit asp-orbit--two" />

            <div className="asp-art-chip asp-art-chip--top">
              LEARN • BUILD • EXPLORE
            </div>

            <div className="asp-art-main">
              <div className="asp-art-face">
                <span className="asp-art-eye" />
                <span className="asp-art-eye" />
                <span className="asp-art-mouth" />
              </div>

              <div className="asp-art-body">
                <span />
                <span />
                <span />
              </div>

              <div className="asp-art-arm asp-art-arm--left" />
              <div className="asp-art-arm asp-art-arm--right" />
              <div className="asp-art-antenna" />
            </div>

            <div className="asp-art-chip asp-art-chip--bottom">
              <span className="asp-art-glow" /> CURIOSITY IN ACTION
            </div>
          </div>
        </div>
      </section>

      <section className="asp-stats" aria-label="Program at a glance">
        <div className="asp-shell asp-stats-grid">
          <div>
            <strong>03</strong>
            <span>Age groups</span>
          </div>

          <div>
            <strong>09</strong>
            <span>Learning levels</span>
          </div>

          <div>
            <strong>{String(totalProjects).padStart(2, "0")}</strong>
            <span>Projects in the brochure</span>
          </div>

          <div>
            <strong>Hands-on</strong>
            <span>Creative STEM learning</span>
          </div>
        </div>
      </section>

      <section
        className="asp-programs"
        id="asp-programs"
        aria-labelledby="asp-programs-title"
      >
        <div className="asp-shell">
          <div className="asp-section-heading">
            <span className="asp-section-kicker">
              THE LEARNING JOURNEY
            </span>

            <h2 id="asp-programs-title">
              Find the right projects for <em>your age.</em>
            </h2>

            <p>
              Choose an age group and explore hands-on projects
              across three learning levels.
            </p>
          </div>

          <div
            className="asp-tabs"
            role="tablist"
            aria-label="Select an age group"
          >
            {afterSchoolPrograms.map((item, index) => (
              <button
                key={item.id}
                ref={(element) => {
                  ageTabRefs.current[index] = element;
                }}
                type="button"
                id={`asp-tab-${item.id}`}
                className={`asp-tab ${
                  activeAge === item.id ? "asp-tab--active" : ""
                }`}
                role="tab"
                aria-selected={activeAge === item.id}
                aria-controls="asp-active-panel"
                tabIndex={activeAge === item.id ? 0 : -1}
                onClick={() => changeAge(item.id)}
                onKeyDown={(event) => onTabKeyDown(event, index)}
              >
                <span className="asp-tab-caption">
                  AGE GROUP {String(index + 1).padStart(2, "0")}
                </span>

                <strong>{item.age}</strong>

                <small>
                  {countProjects(item.levels)} Projects · 3 Levels
                </small>
              </button>
            ))}
          </div>

          <div
            id="asp-active-panel"
            className="asp-tabpanel"
            role="tabpanel"
            aria-labelledby={`asp-tab-${program.id}`}
            tabIndex={0}
          >
            <div className="asp-panel-intro">
              <div>
                <span className="asp-pill">
                  AGE {program.age}
                </span>

                <h3>A world of projects to explore.</h3>

                <p>
                  From the first circuit to ambitious builds,
                  each level introduces something new.
                </p>
              </div>

              <label className="asp-search">
                <span className="asp-visually-hidden">
                  Search projects in this age group
                </span>

                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  aria-hidden="true"
                >
                  <circle
                    cx="11"
                    cy="11"
                    r="7"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                  />

                  <path
                    d="m16 16 5 5"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                  />
                </svg>

                <input
                  type="search"
                  placeholder="Search projects..."
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                />
              </label>
            </div>

            {normalizedQuery && (
              <p className="asp-search-results" role="status">
                {foundProjects} matching project
                {foundProjects === 1 ? "" : "s"} found.
              </p>
            )}

            {filteredLevels.map((level) => {
              const isExpanded = normalizedQuery
                ? level.projects.length > 0
                : expandedLevel === level.number;

              return (
                <section
                  className="asp-level"
                  key={level.id}
                  aria-labelledby={`asp-heading-${level.id}`}
                >
                  <h4
                    className="asp-level-heading"
                    id={`asp-heading-${level.id}`}
                  >
                    <button
                      type="button"
                      className="asp-level-toggle"
                      aria-expanded={isExpanded}
                      aria-controls={`asp-level-content-${level.id}`}
                      onClick={() => {
                        setQuery("");
                        setExpandedLevel(
                          isExpanded ? 0 : level.number
                        );
                      }}
                    >
                      <span className="asp-level-number">
                        {String(level.number).padStart(2, "0")}
                      </span>

                      <span className="asp-level-heading-text">
                        <small>LEVEL {level.number}</small>
                        <strong>{level.title}</strong>
                      </span>

                      <span className="asp-level-count">
                        {level.projects.length} Projects
                      </span>

                      <span className="asp-level-chevron">
                        <ChevronIcon up={isExpanded} />
                      </span>
                    </button>
                  </h4>

                  <div
                    className="asp-level-content"
                    id={`asp-level-content-${level.id}`}
                    hidden={!isExpanded}
                  >
                    <p className="asp-level-description">
                      {LEVEL_DESCRIPTIONS[level.number - 1]}
                    </p>

                    <div className="asp-project-grid">
                      {level.projects.map((project, index) => (
                        <article
                          className="asp-project-card"
                          key={project.id}
                        >
                          <div
                            className={`asp-project-media asp-project-media--${
                              (index % 4) + 1
                            }`}
                          >
                            <div
                              className="asp-project-media-rings"
                              aria-hidden="true"
                            />

                            <div className="asp-project-media-icon">
                              <ProjectIcon size={30} />
                            </div>

                            <span className="asp-project-media-number">
                              PROJECT {String(index + 1).padStart(2, "0")}
                            </span>
                          </div>

                          <div className="asp-project-body">
                            <h5>{project.title}</h5>

                            <p>Hands-on STEM project</p>
                          </div>
                        </article>
                      ))}
                    </div>

                    {level.projects.length === 0 && (
                      <p className="asp-no-results">
                        No matching projects in this level.
                      </p>
                    )}
                  </div>
                </section>
              );
            })}

            {foundProjects === 0 && (
              <div className="asp-empty-state">
                No projects match that search.
                Try a different keyword.
              </div>
            )}
          </div>
        </div>
      </section>

      <section
        className="asp-benefits"
        aria-labelledby="asp-benefits-title"
      >
        <div className="asp-shell asp-benefits-layout">
          <div>
            <span className="asp-section-kicker">
              WHY MINDSPARK?
            </span>

            <h2 id="asp-benefits-title">
              Less memorizing.
              <br />
              <em>More creating.</em>
            </h2>
          </div>

          <div className="asp-benefits-list">
            <div>
              <span>01</span>
              <strong>Learn by doing</strong>
              <p>
                Explore new ideas through hands-on,
                project-based activities.
              </p>
            </div>

            <div>
              <span>02</span>
              <strong>Guided by experts</strong>
              <p>
                Get practical guidance as you build,
                discover and experiment.
              </p>
            </div>

            <div>
              <span>03</span>
              <strong>Grow real skills</strong>
              <p>
                Develop problem-solving, creativity
                and critical thinking.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="asp-cta" aria-labelledby="asp-cta-title">
        <div className="asp-shell asp-cta-inner">
          <span className="asp-section-kicker">
            BRING LEARNING TO LIFE
          </span>

          <h2 id="asp-cta-title">
            Let's spark the next big idea.
          </h2>

          <p>
            Interested in the After-School Program for your
            school or child? Connect with the MindSpark team.
          </p>

          <a
            className="asp-button asp-button--primary"
            href="tel:+919356214544"
          >
            Call MindSpark <ArrowIcon />
          </a>
        </div>
      </section>
    </main>
  );
}
