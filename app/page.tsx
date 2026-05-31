const candidate = {
  name: "Arpita",
  initials: "AR",
  registration: "RA2411026040052",
  dateOfBirth: "25 Oct 2005",
  programme: "Cohort Internship",
  interviewDate: "25 June 2025",
  interviewDay: "Wednesday",
  region: "Kerala",
  zone: "South India Zone",
  centres: [
    { city: "Thrissur", state: "Kerala, India" },
    { city: "Kochi", state: "Kerala, India" },
  ],
};

const details = [
  ["Candidate", candidate.name],
  ["Date of Birth", candidate.dateOfBirth],
  ["Programme", candidate.programme],
  ["Registration No.", candidate.registration],
];

const benefits = [
  "10-day structured internship after interview clearance",
  "Project-based exposure with industry mentors",
  "Certificate-ready completion pathway",
  "Interview centres assigned within Kerala region",
];

export default function Home() {
  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Candidate portal home">
          <span className="brandMark">TE</span>
          <span>
            <strong>Technical Education Support</strong>
            <small>Candidate Services Portal</small>
          </span>
        </a>

        <nav className="nav" aria-label="Primary navigation">
          <a href="#candidate">Candidate</a>
          <a href="#centres">Centres</a>
          <a href="#programme">Programme</a>
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="heroCopy">
          <p className="eyebrow">2025 Cohort Internship Interview</p>
          <h1>Candidate interview call letter and internship pathway</h1>
          <p className="heroText">
            View the verified candidate summary, assigned interview centres, and
            next steps for the cohort internship selection process.
          </p>
          <div className="heroActions" aria-label="Important interview status">
            <a className="primaryButton" href="#candidate">
              View admit card
            </a>
            <span className="statusPill">
              <span className="statusDot" />
              Interview scheduled
            </span>
          </div>
        </div>

        <aside className="noticePanel" aria-label="Interview summary">
          <p>Interview Date</p>
          <strong>{candidate.interviewDate}</strong>
          <span>{candidate.interviewDay} · {candidate.region}</span>
        </aside>
      </section>

      <section className="contentGrid" id="candidate">
        <article className="candidateCard">
          <div className="sectionHeader">
            <span className="sectionIcon">ID</span>
            <div>
              <p>Student Admit Card</p>
              <h2>Candidate Details</h2>
            </div>
          </div>

          <div className="candidateIntro">
            <div className="avatar">{candidate.initials}</div>
            <div>
              <h3>{candidate.name}</h3>
              <p>B.Tech Candidate · Internship 2025 Cohort</p>
            </div>
          </div>

          <dl className="detailGrid">
            {details.map(([label, value]) => (
              <div className="detailItem" key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </article>

        <aside className="timelineCard">
          <p className="eyebrow">Selection Status</p>
          <h2>Interview round is scheduled</h2>
          <ol className="timeline">
            <li className="done">Application received</li>
            <li className="active">Centre interview</li>
            <li>Internship confirmation</li>
            <li>Certificate issuance</li>
          </ol>
        </aside>
      </section>

      <section className="splitSection" id="centres">
        <div>
          <p className="eyebrow">Assigned Interview Centres</p>
          <h2>Report to either allotted centre</h2>
          <p>
            The candidate may attend the interview at one of the listed centres
            within the allocated Kerala region. Carry a valid identity proof and
            a copy of this call letter.
          </p>
        </div>

        <div className="centreList">
          {candidate.centres.map((centre) => (
            <article className="centreCard" key={centre.city}>
              <span className="pin" />
              <h3>{centre.city}</h3>
              <p>{centre.state}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="programmeBand" id="programme">
        <div className="durationBadge">
          <strong>10</strong>
          <span>Days</span>
        </div>
        <div>
          <p className="eyebrow">Programme Overview</p>
          <h2>Expert-led internship after interview clearance</h2>
          <p>
            Upon clearing the interview, the candidate enters a focused
            internship track designed around hands-on learning, mentor feedback,
            and project-based evaluation.
          </p>
        </div>
      </section>

      <section className="benefitsGrid" aria-label="Internship benefits">
        {benefits.map((benefit) => (
          <article key={benefit}>
            <span>✓</span>
            <p>{benefit}</p>
          </article>
        ))}
      </section>

      <footer className="footer">
        <p>
          Candidate services page for internship interview information. Keep a
          printed or digital copy for your records.
        </p>
        <div>
          <a href="#top">Back to top</a>
          <a href="#candidate">Admit card</a>
          <a href="#programme">Programme</a>
        </div>
      </footer>
    </main>
  );
}
