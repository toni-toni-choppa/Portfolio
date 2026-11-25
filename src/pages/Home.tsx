import styles from './pages.module.css'
import { Button } from 'ui-kit-react'
import { useNavigate, Link } from 'react-router'

export default function Home() {
  const navigate = useNavigate()

  return (
    <>
      <div className={styles.heroContainer}>
        <div className={styles.heroText}>
            <small>Hey, I'm Clayton <span role="img" aria-label="waving hand">{"\u{1F44B}"}</span></small>
            <h1>I build software that just works</h1>
            <p>
                From web applications to native tools, I enjoy turning random ideas into real things.
            </p>
        </div>

        <div className={styles.heroActions}>
            <Button variant="primary" size="large" label="Explore Projects" onClick={() => navigate('/projects')}/>
            <Button variant="secondary" size="large" label="View on GitHub" onClick={() => window.open('https://github.com/toni-toni-choppa', '_blank')}/>
        </div>
      </div>

      <div className={styles.section}>
        <div className={styles.sectionHeading}>
          <h2>Latest Projects</h2>
          <Link to="/projects">View All</Link>
        </div>

      </div>
    </>
  )
}