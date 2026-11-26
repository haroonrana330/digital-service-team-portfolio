import './App.css';

const projects = [
  {
    number: '01',
    name: 'Spice Garden',
    type: 'Restaurant Website',
    description:
      'A modern, responsive restaurant website featuring menu items, restaurant information and contact details.',
    tags: ['React', 'CSS', 'Responsive Design'],
    link: 'https://spice-garden-restaurant-theta.vercel.app/',
  },
  {
    number: '02',
    name: 'STYLEHUB',
    type: 'Clothing E-commerce Store',
    description:
      'A stylish online clothing store with product cards, shopping cart, checkout form and order confirmation demo.',
    tags: ['React', 'E-commerce UI', 'CSS'],
    link: 'https://stylehub-clothing-store-pearl.vercel.app/',
  },
  {
    number: '03',
    name: 'INSIGHT PRO',
    type: 'Business Analytics Dashboard',
    description:
      'An interactive business dashboard with revenue charts, sales analytics, category filters and product insights.',
    tags: ['React', 'Recharts', 'Data Visualization'],
    link: 'https://insight-pro-dashboard.vercel.app/',
  },
];

const services = [
  {
    icon: '🌐',
    title: 'Website Development',
    description:
      'Professional, responsive websites for businesses, restaurants and personal brands.',
  },
  {
    icon: '🛍️',
    title: 'E-commerce Websites',
    description:
      'Modern online stores designed to showcase products and create a smooth shopping experience.',
  },
  {
    icon: '📊',
    title: 'Business Dashboards',
    description:
      'Interactive dashboards that help businesses understand sales, revenue and performance.',
  },
  {
    icon: '⚙️',
    title: 'Digital Solutions',
    description:
      'Practical technology solutions to help businesses improve their online presence.',
  },
];

function App() {
  const whatsappLink =
    'https://wa.me/923042201841?text=Hello%20Digital%20Service%20Team%2C%20I%20am%20interested%20in%20your%20digital%20services.';

  return (
    <div className="website">
      <header className="navbar">
        <a href="#home" className="logo">
          DIGITAL<span>TEAM.</span>
        </a>

        <nav>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#portfolio">Portfolio</a>
          <a href="#contact" className="nav-contact">
            Contact Us
          </a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <div className="hero-label">
              <span className="status-dot"></span>
              YOUR DIGITAL GROWTH PARTNER
            </div>

            <h1>
              We Build Digital
              <span> Experiences</span>
              That Grow Businesses.
            </h1>

            <p>
              We help businesses grow online with modern websites,
              e-commerce solutions and powerful business dashboards.
            </p>

            <div className="hero-buttons">
              <a href="#portfolio" className="btn btn-primary">
                Explore Our Work ↗
              </a>
              <a href="#contact" className="btn btn-outline">
                Let's Talk
              </a>
            </div>

            <div className="hero-note">
              <span>✓</span> Creative solutions. Professional results.
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-card main-visual">
              <div className="visual-top">
                <span>✦ DIGITAL SOLUTIONS</span>
                <span className="visual-live">● ONLINE</span>
              </div>

              <div className="visual-symbol">D.</div>
              <h3>Build. Grow. Succeed.</h3>
              <p>Turning ideas into digital experiences.</p>

              <div className="visual-bars">
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>

            <div className="floating-card floating-one">
              <span>🌐</span>
              <div>
                <strong>Web Development</strong>
                <small>Modern & Responsive</small>
              </div>
            </div>

            <div className="floating-card floating-two">
              <span>📈</span>
              <div>
                <strong>Business Growth</strong>
                <small>Data-driven solutions</small>
              </div>
            </div>
          </div>
        </section>

        <section className="stats">
          <div>
            <strong>03</strong>
            <span>Portfolio Projects</span>
          </div>

          <div>
            <strong>04</strong>
            <span>Digital Services</span>
          </div>

          <div>
            <strong>100%</strong>
            <span>Commitment</span>
          </div>
        </section>

        <section className="section about" id="about">
          <div className="section-heading">
            <span className="eyebrow">WHO WE ARE</span>
            <h2>Technology That Moves Your Business Forward.</h2>
          </div>

          <div className="about-content">
            <p>
              Digital Service Team is a digital solutions studio focused
              on helping businesses establish and improve their online
              presence. We combine modern web technologies with
              thoughtful design to create useful digital experiences.
            </p>

            <p>
              From business websites to online stores and analytics
              dashboards, our goal is to deliver practical solutions
              that support business growth.
            </p>
          </div>
        </section>

        <section className="section services" id="services">
          <div className="section-heading centered">
            <span className="eyebrow">WHAT WE DO</span>
            <h2>Our Digital Services</h2>
            <p>
              Everything your business needs to build a stronger online presence.
            </p>
          </div>

          <div className="service-grid">
            {services.map((service) => (
              <article className="service-card" key={service.title}>
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <a href="#contact">Discuss your project ↗</a>
              </article>
            ))}
          </div>
        </section>

        <section className="section portfolio" id="portfolio">
          <div className="section-heading">
            <span className="eyebrow">OUR SELECTED WORK</span>
            <h2>Projects That Show What We Can Build.</h2>
            <p>
              Explore our demonstration projects and the digital
              experiences we've created.
            </p>
          </div>

          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className={`project-preview preview-${project.number}`}>
                  <span className="project-number">{project.number}</span>

                  <div className="preview-content">
                    <span>FEATURED PROJECT</span>
                    <strong>{project.name}</strong>
                    <small>{project.type}</small>
                  </div>

                  <span className="preview-decoration">✦</span>
                </div>

                <div className="project-info">
                  <span className="project-type">{project.type}</span>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>

                  <div className="tags">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>

                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="project-link"
                  >
                    View Live Website ↗
                  </a>
                </div>
              </article>
            ))}
          </div>

          <p className="portfolio-note">
            These are demonstration projects created to showcase our
            design and development capabilities.
          </p>
        </section>

        <section className="why-us">
          <div className="section-heading centered">
            <span className="eyebrow">WHY CHOOSE US</span>
            <h2>Small Team. Big Ideas.</h2>
            <p>
              We focus on quality, communication and solutions that make sense.
            </p>
          </div>

          <div className="benefits">
            <div><span>✓</span> Modern and responsive design</div>
            <div><span>✓</span> Clear communication</div>
            <div><span>✓</span> Business-focused solutions</div>
            <div><span>✓</span> Attention to detail</div>
          </div>
        </section>

        <section className="contact section" id="contact">
          <div className="contact-box">
            <span className="eyebrow">LET'S WORK TOGETHER</span>

            <h2>Have a Project in Mind?</h2>

            <p>
              Tell us about your business and what you want to build.
              Let's discuss how we can help.
            </p>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
            >
              Chat With Us on WhatsApp ↗
            </a>

            <small>
              We would love to discuss your next project.
            </small>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a href="#home" className="logo">
          DIGITAL<span>TEAM.</span>
        </a>

        <p>
          Building useful digital experiences for growing businesses.
        </p>

        <span>
          © {new Date().getFullYear()} Digital Service Team. All rights reserved.
        </span>
      </footer>
    </div>
  );
}

export default App;