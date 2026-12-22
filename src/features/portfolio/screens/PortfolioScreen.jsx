import { Header } from '../../../shared/layouts/Header'
import { Footer } from '../../../shared/layouts/Footer'
import { About } from '../components/About'
import { Contact } from '../components/Contact'
import { Experience } from '../components/Experience'
import { Hero } from '../components/Hero'
import { Projects } from '../components/Projects'
import { portfolioData } from '../data/portfolioData'
import { usePortfolioUI } from '../hooks/usePortfolioUI'

export function PortfolioScreen() {
  const ui = usePortfolioUI()
  const { profile, metrics, focus, projects, experiments, skills } = portfolioData

  return <>
    <Header theme={ui.theme} menuOpen={ui.menuOpen} onTheme={ui.toggleTheme} onMenu={ui.toggleMenu} onNavigate={ui.closeMenu} />
    <main id="main" tabIndex={-1}>
      <Hero profile={profile} metrics={metrics} />
      <About focus={focus} skills={skills} />
      <Projects projects={projects} experiments={experiments} />
      <Experience />
      <Contact profile={profile} />
    </main>
    <Footer profile={profile} />
  </>
}
