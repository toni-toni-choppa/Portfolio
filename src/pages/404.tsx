import styles from './pages.module.css'

export default function NotFound() {
  return (
    <>
      <div className={styles.headerContainer}>
        <div className={styles.header}>
          <small>Error 404</small>
          <h1>This page does not exist</h1>
          <p>In a world where lots of things exist, this page isn't one of them</p>
        </div>
      </div>
    </>
  )
}