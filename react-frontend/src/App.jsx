import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import ArticleDetail from './pages/ArticleDetail'
import Header from './components/Header'

function App() {
  return (
    <div className="app">
      <Header />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/article/:id" element={<ArticleDetail />} />
        </Routes>
      </main>
      <footer className="footer">
        <div className="container">
          <p>© 2024 BeyondChats Article Viewer. Built for Technical Assignment.</p>
        </div>
      </footer>
    </div>
  )
}

export default App


