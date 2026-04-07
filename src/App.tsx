import './App.css'

function App() {
  return (
    <div style={{padding: '40px', fontFamily: 'system-ui, sans-serif', maxWidth: '720px', margin: '0 auto'}}>
      <h1>Jascha Web Demo</h1>
      <p>Beispielprojekt auf <code>demo.pdrei.arkturian.com</code></p>
      <ul>
        <li>Vite + React + TypeScript</li>
        <li>Quelle: <a href='https://github.com/Arkturian/jascha-web-demo'>github.com/Arkturian/jascha-web-demo</a></li>
        <li>Deploy via GitHub Actions auf <code>jascha@pdrei.arkturian.com</code></li>
        <li>Build: <code>npm run build</code> &rarr; <code>/var/www/demo.pdrei.arkturian.com/</code></li>
      </ul>
      <p style={{color: '#666', marginTop: '40px', fontSize: '14px'}}>
        Push zum main branch &rarr; GitHub Actions buildt &rarr; rsync nach pdrei &rarr; nginx serviert.
      </p>
    </div>
  )
}

export default App
