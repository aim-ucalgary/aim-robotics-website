import SectionLabel from "../components/SectionLabel";
import TechnicalLabel from "../components/TechnicalLabel";
import TeamGallery from "../components/TeamGallery";
import { teams } from "../content/loader";
import "./SubTeams.css";

/** 06 / Teams — communicates interdisciplinary integration around one system. */
function SubTeams() {
  return (
    <section id="teams" className="subteams" aria-labelledby="subteams-heading">
      <div className="container">
        <SectionLabel>{teams.sectionLabel}</SectionLabel>
        <h2 id="subteams-heading" className="subteams__heading reveal">
          {teams.heading}
        </h2>
        <p className="subteams__intro reveal">{teams.intro}</p>

        <div className="subteams__diagram">
          <div className="subteams__row">
            {teams.subteams.slice(0, 2).map((team, index) => (
              <div key={team.id} className="subteams__card reveal" style={{ transitionDelay: `${index * 80}ms` }}>
                <TechnicalLabel accent>{team.tag}</TechnicalLabel>
                <h3 className="subteams__card-title">{team.title}</h3>
                <p className="subteams__card-description">{team.description}</p>
              </div>
            ))}
          </div>

          <div className="subteams__center">
            <span className="subteams__center-label">{teams.centerLabel}</span>
          </div>

          <div className="subteams__row">
            {teams.subteams.slice(2, 4).map((team, index) => (
              <div key={team.id} className="subteams__card reveal" style={{ transitionDelay: `${index * 80}ms` }}>
                <TechnicalLabel accent>{team.tag}</TechnicalLabel>
                <h3 className="subteams__card-title">{team.title}</h3>
                <p className="subteams__card-description">{team.description}</p>
              </div>
            ))}
          </div>
        </div>

        <TeamGallery
          fullTeam={teams.fullTeam}
          executives={teams.executives}
          subteamSlides={teams.subteamSlides}
        />
      </div>
    </section>
  );
}

export default SubTeams;
