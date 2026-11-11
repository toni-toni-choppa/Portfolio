import logo from './assets/logo.svg'

function App() {
  return (
    <>
      <div className={"container"}>
        <header>
          <div className={"logo-container"}>
            <img src={logo} alt="Logo" height="32" width="32" />
            <small>Nexel.Dev</small>
          </div>

          <nav className={"nav-container"}>
            <a href="#home">Home</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </nav>
        </header>
      </div>
    </>
  )
}

export default App
