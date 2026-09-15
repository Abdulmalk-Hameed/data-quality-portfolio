import { DashboardImage } from '@/components/dashboard-image';

export const dynamic = 'force-static';

const linkedin = 'https://www.linkedin.com/in/abdulmalik-hameed-cs';

function Metrics({
  items,
  tone,
}: {
  items: [string, string][];
  tone: 'negative' | 'positive';
}) {
  return (
    <dl className={`metrics ${tone}`}>
      {items.map(([value, label]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

const sqlExamples = [
  {
    title: 'Detecting data-quality issues',
    description:
      'Review missing values and invalid markers before cleaning. This example profiles Item.',
    code: `SELECT [Transaction ID], [Item]\nFROM cafe_transactions\nWHERE [Item] IS NULL\n   OR UPPER(LTRIM(RTRIM([Item])))\n      IN ('', 'ERROR', 'UNKNOWN');`,
  },
  {
    title: 'Standardizing categorical values',
    description:
      'Keep unavailable information explicit in the categorical fields.',
    code: `SELECT\n  CASE WHEN COALESCE(UPPER(LTRIM(RTRIM([Payment Method]))), '')\n    IN ('', 'ERROR', 'UNKNOWN') THEN 'Not Specified'\n    ELSE [Payment Method] END AS [Payment Method],\n  CASE WHEN COALESCE(UPPER(LTRIM(RTRIM([Location]))), '')\n    IN ('', 'ERROR', 'UNKNOWN') THEN 'Unknown Location'\n    ELSE [Location] END AS [Location],\n  CASE WHEN COALESCE(UPPER(LTRIM(RTRIM([Item]))), '')\n    IN ('', 'ERROR', 'UNKNOWN') THEN 'Not Specified'\n    ELSE [Item] END AS [Item]\nFROM cafe_transactions;`,
  },
  {
    title: 'Checking Transaction ID uniqueness',
    description: 'Identify IDs that occur more than once.',
    code: `SELECT [Transaction ID], COUNT(*) AS occurrences\nFROM cafe_transactions\nGROUP BY [Transaction ID]\nHAVING COUNT(*) > 1;`,
  },
];

function ContactLinks() {
  return (
    <div className="contact-links">
      <a href={linkedin} target="_blank" rel="noreferrer">
        LinkedIn <span aria-hidden="true">↗</span>
      </a>
      <a href="mailto:A.Hameed4701@gmail.com">
        Email <span aria-hidden="true">↗</span>
      </a>
      <a href="/data-quality-portfolio/downloads/Abdulmalik_Alhumaid_CV.pdf" download>
        Download CV <span aria-hidden="true">↓</span>
      </a>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#about">
        Skip to content
      </a>
      <header className="site-header">
        <a className="wordmark" href="#about">
          Abdulmalik Alhumaid<span>Data Analyst</span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#project">Project</a>
          <a href="#before">Before</a>
          <a href="#after">After</a>
          <a href="#audit">Audit</a>
          <a href="#sql">SQL</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>
      <main className="site-main">
        <section id="about" className="about section">
          <div className="about-copy">
            <p className="eyebrow">About me</p>
            <h1>
              Abdulmalik
              <br />
              Alhumaid<span>Data Analyst</span>
            </h1>
            <p className="lead">
              Computer Science graduate with hands-on experience in data
              management and Power BI, supported by Microsoft PL-300
              certification and SDAIA’s Data Quality Program.
            </p>
            <ContactLinks />
          </div>
          <aside
            className="credentials"
            aria-label="Education and certifications"
          >
            <h2>Education & certifications</h2>
            <dl>
              <div>
                <dt>Education</dt>
                <dd>
                  B.S. in Computer Science<span>Qassim University</span>
                </dd>
              </div>
              <div>
                <dt>Certification</dt>
                <dd>
                  Microsoft Power BI Data Analyst Associate<span>PL-300</span>
                </dd>
              </div>
              <div>
                <dt>Program</dt>
                <dd>
                  Data Quality Program<span>SDAIA</span>
                </dd>
              </div>
            </dl>
          </aside>
          <a className="featured-project" href="#project">
            <span>Featured project</span>
            <p>
              Data quality analysis of 10,000 café transactions using SQL and
              Power BI.
            </p>
            <span aria-hidden="true">↓</span>
          </a>
        </section>
        <section id="project" className="section project">
          <p className="section-index">01 / The project</p>
          <h2>Cafe Data Quality Analysis</h2>
          <p className="section-intro">
            This project focuses on assessing and improving the quality of
            10,000 café transaction records. The dataset was reviewed for
            missing, invalid, and inconsistent values, cleaned using SQL and
            data transformation logic, then validated and visualized in Power
            BI.
          </p>
          <dl className="project-facts">
            <div>
              <dt>Dataset</dt>
              <dd>10,000 transactions</dd>
            </div>
            <div>
              <dt>Scope</dt>
              <dd>8 data fields</dd>
            </div>
            <div>
              <dt>Tools</dt>
              <dd>SQL + Power BI</dd>
            </div>
            <div>
              <dt>Comparison</dt>
              <dd>Before / After</dd>
            </div>
          </dl>
          <ol className="workflow" aria-label="Project workflow">
            <li>
              <span>1</span>Profile
            </li>
            <li>
              <span>2</span>Clean
            </li>
            <li>
              <span>3</span>Validate
            </li>
            <li>
              <span>4</span>Audit
            </li>
          </ol>
        </section>
        <section id="before" className="section">
          <p className="section-index">02 / Initial findings</p>
          <h2>Before Cleaning</h2>
          <p className="section-intro">
            Initial profiling showed that the dataset contained more than simple
            missing values. Some transactions had multiple quality issues across
            different fields, including invalid categories, missing numeric
            values, and unavailable transaction dates.
          </p>
          <Metrics
            tone="negative"
            items={[
              ['6,911', 'Rows with at least one issue'],
              ['10,082', 'Failed field checks'],
              ['2,242', 'Validity errors'],
              ['87.4%', 'Data Quality Score'],
            ]}
          />
          <DashboardImage
            stage="Before Cleaning"
            src="/data-quality-portfolio/assets/before.png"
            alt="Before Cleaning: 10,000 records, 87.4% Data Quality Score, 6,911 rows with issues. Issues by Field includes seven fields, with red cells in Issue Preview."
          />
          <p className="report-note">
            <strong>Rows and checks measure different things.</strong> A single
            transaction can fail more than one field-level check, which is why
            the number of failed checks is higher than the number of affected
            rows.
          </p>
        </section>
        <section id="after" className="section">
          <p className="section-index">03 / Cleaning decisions</p>
          <h2>After Cleaning</h2>
          <p className="section-intro">
            Cleaning decisions were based on defined data-quality rules. Invalid
            categorical values were standardized, recoverable values were
            populated, and cases without enough evidence were kept unresolved
            rather than replaced with unsupported assumptions.
          </p>
          <Metrics
            tone="positive"
            items={[
              ['99.4%', 'Data Quality Score'],
              ['9,514', 'Rows passing the defined rules'],
              ['512', 'Remaining failed field checks'],
              ['0', 'Validity errors'],
              ['10,000', 'Source records retained'],
            ]}
          />
          <DashboardImage
            stage="After Cleaning"
            src="/data-quality-portfolio/assets/after.png"
            alt="After Cleaning: 99.4% Data Quality Score, 9,514 passing rows and zero validity errors. Remaining field checks: Quantity 23, Price Per Unit 6, Total Spent 23, Transaction Date 460."
          />
          <p className="report-note">
            The goal was to improve consistency without hiding uncertainty or
            inventing missing information.
          </p>
        </section>
        <section id="audit" className="section">
          <p className="section-index">04 / Traceable changes</p>
          <h2>Quality Audit</h2>
          <p className="section-intro">
            The Quality Audit makes every cleaning decision traceable by linking
            each affected value to its transaction, field, original value,
            cleaned value, and final outcome.
          </p>
          <div className="audit-outcomes">
            <div>
              <span className="outcome-dot populated" />
              <strong>1,462</strong>
              <span>Populated</span>
            </div>
            <div>
              <span className="outcome-dot accepted" />
              <strong>8,108</strong>
              <span>Standardized & Accepted</span>
            </div>
            <div>
              <span className="outcome-dot unresolved" />
              <strong>512</strong>
              <span>Still Unresolved</span>
            </div>
          </div>
          <p className="audit-total">
            <strong>9,570 of 10,082</strong> failed field checks resolved.
          </p>
          <DashboardImage
            stage="Quality Audit"
            src="/data-quality-portfolio/assets/audit.png"
            alt="Quality Audit dashboard showing cleaning outcomes and an audit trail with transaction ID, field, original value, cleaned value and outcome. Filters allow inspection by field, outcome and transaction."
          />
          <p className="report-note">
            Standardized values such as “Not Specified” and “Unknown Location”
            preserve the fact that the original information is unavailable
            instead of pretending it was recovered.
          </p>
        </section>
        <section id="sql" className="section">
          <p className="section-index">05 / The method</p>
          <h2>Representative SQL Cleaning Logic</h2>
          <p className="section-intro">
            SQL was used to profile the source data, identify invalid values,
            standardize categorical fields, and validate key data-quality
            conditions before comparison in Power BI.
          </p>
          <div className="sql-examples">
            {sqlExamples.map((example, index) => (
              <article className="sql-example" key={example.title}>
                <div className="sql-caption">
                  <span className="sql-number">0{index + 1}</span>
                  <h3>{example.title}</h3>
                  <p>{example.description}</p>
                </div>
                <pre aria-label={example.title}>
                  <code>{example.code}</code>
                </pre>
              </article>
            ))}
          </div>
          <p className="sql-disclaimer">
            Representative examples of the cleaning logic, not the original
            complete SQL script. Syntax shown uses SQL Server-style identifiers.
          </p>
        </section>
        <section id="contact" className="section contact-section">
          <p className="section-index">06 / Key takeaways & contact</p>
          <h2>What this project demonstrates</h2>
          <p className="section-intro">
            The project improved data consistency and traceability while
            retaining all 10,000 source records. Most identified issues were
            resolved, while values that could not be reliably recovered remained
            visible for future correction.
          </p>
          <ul className="takeaways">
            <li>9,570 field-level issues resolved</li>
            <li>All 10,000 source records retained</li>
            <li>Unresolved values remained visible instead of being guessed</li>
          </ul>
          <div className="contact-footer">
            <div>
              <h3>Abdulmalik Alhumaid</h3>
              <p>Data Analyst</p>
            </div>
            <ContactLinks />
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <span>Abdulmalik Alhumaid</span>
        <a href="#about">Back to top ↑</a>
      </footer>
    </>
  );
}
