import styles from './pages.module.css'
import { Button } from 'ui-kit-react'
import { useNavigate, Link } from 'react-router'
import { DisplayCard } from '../components/display-card'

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

        <div className={styles.projectSection}>
          <DisplayCard>
            <DisplayCard.Banner>
              <div className={styles.displayCardBanner}>
              </div>
            </DisplayCard.Banner>
            <DisplayCard.TitleContainer>
              <DisplayCard.Icon>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
                </svg>
              </DisplayCard.Icon>
              <DisplayCard.TitleText>
                <DisplayCard.Title>
                  Encoder App
                </DisplayCard.Title>
                <DisplayCard.Tag>
                  C++
                </DisplayCard.Tag>
              </DisplayCard.TitleText>
            </DisplayCard.TitleContainer>
            <DisplayCard.Description>
              An open source multimedia encoder application built in C++. Implimenting various encoding algorithms for audio and video files.
            </DisplayCard.Description>

            <div className={styles.displayCardActions}>
              <Button variant="primary" label="View Project" onClick={() => navigate('/projects')}/>
              <Button variant="secondary" label="View on GitHub" onClick={() => window.open('https://github.com/toni-toni-choppa', '_blank')}/>
            </div>
          </DisplayCard>
          <DisplayCard>
            <DisplayCard.Banner>
              <div className={styles.displayCardBanner}>
              </div>
            </DisplayCard.Banner>
            <DisplayCard.TitleContainer>
              <DisplayCard.Icon>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
                </svg>
              </DisplayCard.Icon>
              <DisplayCard.TitleText>
                <DisplayCard.Title>
                  UI Kit
                </DisplayCard.Title>
                <DisplayCard.Tag>
                  TypeScript
                </DisplayCard.Tag>
              </DisplayCard.TitleText>
            </DisplayCard.TitleContainer>
            <DisplayCard.Description>
              A reusable UI Kit built with TypeScript, providing a set of pre-designed components for rapid development of web applications.
            </DisplayCard.Description>

            <div className={styles.displayCardActions}>
              <Button variant="primary" label="View Project" onClick={() => navigate('/projects')}/>
              <Button variant="secondary" label="View on GitHub" onClick={() => window.open('https://github.com/toni-toni-choppa', '_blank')}/>
            </div>
          </DisplayCard>
        </div>
      </div>
    </>
  )
}