import { useMemo, useState } from 'react'
import { CalendarDays, ChevronRight, Menu, Search } from 'lucide-react'
import bannerImage from './assets/banner2.jfif'
import './App.css'
import './polished.css'

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('ทั้งหมด')

  const streamSites = [
    { name: 'Dooball', category: 'พรีเมียร์ลีก / ลาลีกา', status: 'ใช้งานได้', tags: ['พรีเมียร์ลีก', 'ลาลีกา'], url: 'https://dooballtuntee.com/' },
    { name: 'GoalDady', category: 'ทุกลีกยอดนิยม', status: 'ใช้งานได้', tags: ['ทั้งหมด'], url: 'https://www.gddlivenow.com/' },
    { name: 'Dooball66', category: 'ฟุตบอลนานาชาติ', status: 'ใช้งานได้', tags: ['แชมเปียนส์ลีก', 'นานาชาติ'], url: 'https://dooball66s.co/' },
    { name: 'ดูบอลฟรี', category: 'ซีรีย์ อา / ลีกเอิง', status: 'กำลังอัปเดต', tags: ['ซีรีย์ อา', 'ลีกเอิง'], url: 'https://dooballfree.online/' },
    { name: 'ดูม่วน', category: 'ไทยลีก', status: 'ใช้งานได้', tags: ['ไทยลีก'], url: 'https://doomuan4.live/' },
    { name: 'Dooballleague', category: 'ไทยลีก', status: 'ใช้งานได้', tags: ['ไทยลีก'], url: 'https://dooballleague.com/live.php' },
    { name: 'AppDooball', category: 'ฟุตบอลนานาชาติ', status: 'ใช้งานได้', tags: ['แชมเปียนส์ลีก', 'นานาชาติ'], url: 'https://appdooball.com/' },
    { name: 'Dooball Near', category: 'ฟุตบอลนานาชาติ', status: 'ใช้งานได้มั้ง', tags: ['แชมเปียนส์ลีก', 'นานาชาติ'], url: 'https://dooballnear.com/' },
    { name: 'ดูบอลสดดด', category: 'ทุกลีกยอดนิยม', status: 'ใช้งานได้', tags: ['ทั้งหมด'], url: 'https://dooballsod7m.com/' },

    { name: 'น้ำขึ้นให้รีบแตก!', category: 'ทุกลีกยอดนิยม', status: 'ใช้งานได้', tags: ['ทั้งหมด'], url: 'https://www.youtube.com/watch?v=P2SFP-SNW0g' },

  ]

  const filteredSites = useMemo(() => streamSites.filter((site) => {
    const matchesQuery = `${site.name} ${site.category}`.toLowerCase().includes(query.toLowerCase())
    const matchesCategory = activeCategory === 'ทั้งหมด' || site.tags.includes(activeCategory)
    return matchesQuery && matchesCategory
  }), [query, activeCategory])

  return (
    <div className="app-shell">
      <header className="topbar">
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="เปิดเมนู">
          <Menu size={22} />
        </button>
        <a className="brand" href="#" aria-label="DoBall หน้าแรก">
          <span className="brand-ball">⚽</span>
          <span>DOO<span>BALL</span></span>
        </a>
        <nav className={menuOpen ? 'nav-links nav-links--open' : 'nav-links'}>
          <a className="active" href="#live">ดูบอลสด</a>
          <a href="#news">ข่าวสารฟุตบอล</a>
        </nav>
      </header>

      <main>
        <section className="hero-banner" id="live">
          <img className="banner-image" src={bannerImage} alt="ฟุตบอลออนไลน์ครบทุกลีก" />
        </section>

        <section className="links-section">
          <div className="links-heading">
            <div>
              <span>รายชื่อแหล่งดูบอลสด</span>
              <h2>รวมเว็บดูบอลออนไลน์</h2>
            </div>
            <div className="today-label"><CalendarDays size={16} /> อัปเดต 7 ธันวาคม 2026</div>
          </div>

          <div className="directory-toolbar">
            <label className="search-box">
              <Search size={17} />
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="ค้นหาเว็บดูบอลสด" />
            </label>
            <div className="category-tabs" aria-label="ตัวกรองลีก">
              {['ทั้งหมด', 'พรีเมียร์ลีก', 'ลาลีกา', 'แชมเปียนส์ลีก', 'ไทยลีก'].map((category) => (
                <button key={category} className={activeCategory === category ? 'active' : ''} onClick={() => setActiveCategory(category)}>
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="directory-list" aria-label="รายชื่อเว็บดูบอลสด">
            {filteredSites.map((site, index) => (
              <article className="directory-row" key={site.name}>
                <div className="directory-rank"><strong>{String(index + 1).padStart(2, '0')}</strong></div>
                <div className="directory-name">
                  <span className="site-avatar">{site.name.charAt(0)}</span>
                  <div>
                    <strong>{site.name}</strong>
                    <small>{site.category}</small>
                  </div>
                </div>
                <div className="directory-category">
                  <span>ประเภทการแข่งขัน</span>
                  <strong>{site.category}</strong>
                </div>
                <div className="directory-status">
                  <span className={site.status === 'ใช้งานได้' ? 'status-dot status-online' : 'status-dot status-update'} />
                  {site.status}
                </div>
                <a className="site-link" href={site.url} target="_blank" rel="noopener noreferrer">
                  <span>เข้าสู่เว็บ</span>
                  <ChevronRight size={17} />
                </a>
              </article>
            ))}
            {filteredSites.length === 0 && <div className="empty-state">ไม่พบเว็บไซต์ที่ค้นหา</div>}
          </div>
        </section>
      </main>

      <footer>
        <a className="brand footer-brand" href="#"><span className="brand-ball">⚽</span><span>DO<span>BALL</span></span></a>
        <p>รวมลิงก์ดูบอลไว้ที่เดียว</p>
      </footer>
    </div>
  )
}

export default App
