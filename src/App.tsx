import { useEffect, useState } from 'react'
import { ArrowDown, ArrowUpRight, Menu, Play, Plus, X } from 'lucide-react'
import { BentoGrid, BlurFade, Marquee, ShimmerButton, TextAnimate } from './components/Magic'

const fallbackHero = 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1800&q=85'
const gallery = [
  { src: '', alt: 'AI 生成的星際科幻場景拼貼', label: 'AI VISUAL ARCHIVE' },
  { src: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1000&q=85', alt: '從太空俯瞰地球', label: 'EARTH FROM SPACE' },
  { src: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=1000&q=85', alt: '地球與太空站景觀', label: 'ORBIT' },
  { src: 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?auto=format&fit=crop&w=1000&q=85', alt: '深空星雲', label: 'DEEP SPACE' },
  { src: 'https://images.unsplash.com/photo-1464802686167-b939a6910659?auto=format&fit=crop&w=1000&q=85', alt: '星空與遙遠星體', label: 'THE UNKNOWN' },
  { src: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1000&q=85', alt: '宇宙星雲與光芒', label: 'BEYOND' },
]
const cast = [
  { name: 'Matthew McConaughey', zh: '馬修・麥康納', role: 'Joseph Cooper', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=85' },
  { name: 'Anne Hathaway', zh: '安・海瑟薇', role: 'Dr. Amelia Brand', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=85' },
  { name: 'Jessica Chastain', zh: '潔西卡・雀絲坦', role: 'Murph Cooper', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=85' },
  { name: 'Michael Caine', zh: '米高・肯恩', role: 'Professor Brand', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=85' },
]
const facts = [['上映日期', '2014.11.07'], ['片長', '168 分鐘'], ['類型', '科幻・冒險・劇情'], ['導演', 'Christopher Nolan'], ['編劇', 'Jonathan Nolan / Christopher Nolan'], ['配樂', 'Hans Zimmer'], ['製作國家', '美國・英國'], ['分級', 'PG-13']]

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [trailerOpen, setTrailerOpen] = useState(false)
  const [selectedImage, setSelectedImage] = useState<number | null>(null)
  const [saved, setSaved] = useState(false)
  const [heroImage, setHeroImage] = useState('')
  const [galleryImage, setGalleryImage] = useState('')

  useEffect(() => {
    let active = true
    const loadArtwork = async (path: string, setter: (value: string) => void) => {
      try {
        const response = await fetch(path)
        if (!response.ok) throw new Error('Artwork unavailable')
        const base64 = (await response.text()).trim()
        if (active && base64) setter(`data:image/webp;base64,${base64}`)
      } catch (error) {
        console.warn('Could not load generated artwork:', path, error)
      }
    }
    void loadArtwork(import.meta.env.BASE_URL + 'images/interstellar-hero-ai.webp.b64', setHeroImage)
    void loadArtwork(import.meta.env.BASE_URL + 'images/interstellar-gallery-ai.webp.b64', setGalleryImage)
    return () => { active = false }
  }, [])

  const galleryItems = gallery.map((item, i) => i === 0 && galleryImage ? { ...item, src: galleryImage } : item)
  const closeMenu = () => setMenuOpen(false)
  const backdrop = heroImage || fallbackHero

  return <main>
    <header className="site-header">
      <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">C</span> CINEMA<span className="brand-light">FILE</span></a>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
        <a href="#story" onClick={closeMenu}>故事簡介</a><a href="#trailer" onClick={closeMenu}>預告片</a><a href="#cast" onClick={closeMenu}>演員陣容</a><a href="#gallery" onClick={closeMenu}>劇照藝廊</a><a href="#info" onClick={closeMenu}>電影資訊</a>
      </nav>
      <button className="mobile-menu" aria-label="切換導覽選單" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
    </header>

    <section id="home" className="hero" style={{ backgroundImage: `linear-gradient(90deg, rgba(5,5,8,.96) 0%, rgba(5,5,8,.72) 43%, rgba(5,5,8,.08) 100%), linear-gradient(0deg, #09090b 0%, transparent 38%), url("${backdrop}")` }}>
      <div className="hero-content">
        <div className="eyebrow"><span className="red-dot" /> CINEMA FILE ORIGINAL · FEATURED FILM</div>
        <TextAnimate><div className="hero-title">星際效應<span>INTERSTELLAR</span></div></TextAnimate>
        <div className="hero-meta"><span className="tag">科幻</span><span>2014</span><span>168 分鐘</span><span className="rating">PG-13</span></div>
        <p className="hero-copy">當地球逐漸失去孕育生命的能力，人類必須穿越星際，尋找下一個家園。一段關於時間、愛與人類存續的旅程，即將展開。</p>
        <div className="hero-actions"><ShimmerButton onClick={() => setTrailerOpen(true)}><Play size={17} fill="currentColor" /> 播放預告片</ShimmerButton><a className="outline-button" href="#story"><Plus size={18} /> 探索電影</a></div>
        <div className="hero-note"><span>DIRECTED BY</span> CHRISTOPHER NOLAN</div>
      </div>
      <a href="#story" className="scroll-cue"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></a>
      <div className="hero-index">01 <span>/ 01</span></div>
    </section>

    <section id="story" className="section story-section">
      <div className="section-kicker">01 / THE STORY</div>
      <div className="story-grid">
        <BlurFade><div><h2 className="section-title">超越星辰，<br /><em>尋找回家的路。</em></h2><p className="section-lead">人類的未來，藏在宇宙的另一端。</p></div></BlurFade>
        <BlurFade delay={.12}><div className="story-text"><p>在不久的未來，地球因環境惡化與作物歉收而逐漸走向枯竭。曾是 NASA 飛行員的庫珀，如今成為農夫，與孩子們生活在這片逐漸失去生機的土地上。</p><p>一次意外的發現，讓他加入一項穿越蟲洞的太空任務。為了替人類尋找新的生存之地，他必須離開家人，踏上未知的星際旅程。</p><p>當時間在不同星球以截然不同的速度流逝，庫珀與女兒之間的距離，也成為這趟旅程最深刻的考驗。</p><div className="story-quote">“Love is the one thing that transcends time and space.”<span>— INTERSTELLAR</span></div></div></BlurFade>
      </div>
    </section>

    <section id="trailer" className="trailer-section">
      <div className="trailer-image" style={{ backgroundImage: `linear-gradient(0deg, rgba(8,8,11,.9), rgba(8,8,11,.15)), url("${backdrop}")` }}>
        <BlurFade><div className="trailer-center"><div className="section-kicker">02 / OFFICIAL TRAILER</div><button className="play-orb" onClick={() => setTrailerOpen(true)} aria-label="播放預告片"><Play fill="currentColor" size={27} /></button><h2>THE JOURNEY BEGINS</h2><p>每一次仰望，都是一次遠行。</p></div></BlurFade>
      </div>
    </section>

    <section id="cast" className="section cast-section">
      <div className="section-heading"><div><div className="section-kicker">03 / THE CAST</div><h2 className="section-title">星際旅程的<span>同行者</span></h2></div><p className="section-aside">A STORY IS ONLY AS POWERFUL<br />AS THE PEOPLE WHO CARRY IT.</p></div>
      <div className="cast-grid">{cast.map((person, i) => <BlurFade key={person.name} delay={i * .08}><article className="cast-card"><div className="cast-photo"><img src={person.image} alt={`${person.zh} 演員示意照片`} loading="lazy" /><span className="cast-number">0{i + 1}</span></div><div className="cast-info"><h3>{person.zh}</h3><p>{person.name}</p><span>{person.role}</span></div></article></BlurFade>)}</div>
      <p className="cast-disclaimer">演員照片為版面示意素材，並非電影官方劇照或演員肖像；演員與角色資訊依片商資料整理。</p>
      <div className="cast-marquee"><Marquee><span>TIME IS RELATIVE　✦　LOVE TRANSCENDS　✦　DO NOT GO GENTLE　✦　STAY CURIOUS　✦　</span></Marquee></div>
    </section>

    <section id="gallery" className="section gallery-section">
      <div className="section-heading"><div><div className="section-kicker">04 / VISUAL ARCHIVE</div><h2 className="section-title">穿越<span>未知</span>的風景</h2></div><p className="section-aside">SIX FRAMES · INFINITE POSSIBILITIES</p></div>
      <div className="gallery-grid">{galleryItems.map((item, i) => <BlurFade key={item.label} delay={i * .06}><button className={`gallery-item gallery-${i + 1}`} onClick={() => setSelectedImage(i)} aria-label={`放大檢視 ${item.label}`}><img src={item.src || backdrop} alt={item.alt} loading="lazy" /><span className="gallery-caption">0{i + 1} <b>{item.label}</b><ArrowUpRight size={16} /></span></button></BlurFade>)}</div>
      <p className="gallery-disclaimer">首頁與藝廊首圖為 AI 原創生成的科幻概念圖，其餘為太空主題示意素材；所有圖片均非《星際效應》官方劇照。</p>
    </section>

    <section id="info" className="section info-section">
      <div className="info-top"><div><div className="section-kicker">05 / FILM DETAILS</div><h2 className="section-title">電影<span>檔案</span></h2></div><div className="info-stamp">CINEMA<br />FILE <b>2014</b></div></div>
      <div className="info-layout"><div className="info-poster"><img src={galleryImage || backdrop} alt="AI 生成的星際科幻概念圖" /><div className="poster-caption">A FILM BY CHRISTOPHER NOLAN</div></div><BentoGrid className="facts-grid">{facts.map(([label, value]) => <div className="fact" key={label}><span>{label}</span><strong>{value}</strong></div>)}<div className="fact fact-wide"><span>官方簡介</span><strong>一群探索者肩負人類存續的任務，穿越星際尋找人類未來。</strong></div></BentoGrid></div>
    </section>

    <section className="closing"><div className="closing-glow" /><div className="section-kicker">THE END IS JUST THE BEGINNING</div><h2>STAY CURIOUS.<br /><span>LOOK BEYOND.</span></h2><button className="save-button" onClick={() => setSaved(!saved)}>{saved ? '已加入片單 ✓' : '加入我的片單'} <Plus size={17} /></button></section>

    <footer className="footer"><a className="brand" href="#home"><span className="brand-mark">C</span> CINEMA<span className="brand-light">FILE</span></a><p>本網站為課堂練習作品，非官方電影網站。電影資訊來源：Paramount Pictures、AFI Catalog。</p><div className="footer-links"><a href="https://www.paramountpictures.com/movies/interstellar" target="_blank" rel="noreferrer">官方電影資訊 <ArrowUpRight size={13} /></a><a href="https://catalog.afi.com/Film/70145-INTERSTELLAR" target="_blank" rel="noreferrer">AFI Catalog <ArrowUpRight size={13} /></a></div><span className="copyright">© 2026 CINEMA FILE · STUDENT PROJECT</span></footer>

    {trailerOpen && <div className="modal" role="dialog" aria-modal="true" aria-label="星際效應預告片"><button className="modal-close" onClick={() => setTrailerOpen(false)} aria-label="關閉"><X /></button><div className="video-frame"><iframe src="https://www.youtube-nocookie.com/embed/zSWdZVtXT7E?autoplay=1" title="Interstellar Official Trailer" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen /></div><p>Interstellar 官方預告片 · YouTube</p></div>}
    {selectedImage !== null && <div className="lightbox" role="dialog" aria-modal="true" aria-label="藝廊圖片"><button className="modal-close" onClick={() => setSelectedImage(null)} aria-label="關閉"><X /></button><img src={galleryItems[selectedImage].src || backdrop} alt={galleryItems[selectedImage].alt} /><span>{galleryItems[selectedImage].label}</span></div>}
  </main>
}
