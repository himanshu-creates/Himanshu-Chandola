import './walk.css'
import { projects } from './projects.js'

const routes = ['/', '/projects', '/about', '/contact']
const names = ['Home', 'Projects', 'About', 'Contact']
const external = (url, text) =>
  `<a href="${url}" target="_blank" rel="noopener noreferrer">${text} ↗</a>`

function card(project, i) {
  return `<article aria-label="${i+1} of ${projects.length}">
    <img alt="" src="${project.front}" width="80" height="160">
    <div><small>PROJECT ${String(i + 1).padStart(2, '0')} / ${String(projects.length).padStart(2, '0')}</small>
    <h3>${project.title}</h3>
    <p>${project.description}</p>
    <div class="actions">
      ${project.caseStudyUrl ? external(project.caseStudyUrl, 'Case study') : ''}
      ${external(project.url, project.action || 'Live site')}
    </div></div>
  </article>`
}

export function startWalk(root) {
  document.querySelector('#seo-content')?.setAttribute('inert', '')
  root.innerHTML = `
    <header><strong>HC ✎</strong>${external('/resume.pdf','Résumé')}</header>
    <div class="lens" aria-hidden="true">
      <div class="track">
        ${routes.map((_,i)=>`<div class="arch" style="transform:translateZ(${-i*920}px)">
          <i></i><i></i><i></i><i></i></div>`).join('')}
      </div>
    </div>
    <main>
      <section><div class="sheet intro">
        <small>PRODUCT DESIGNER · UI/UX</small>
        <h1>Himanshu <br>Chandola</h1>
        <img class="cloud" alt="" src="/textures/about/awatarnachmurce.webp">
        <p>I design digital products and build the interfaces that bring them to life.</p>
        <button data-room="1">Explore my work ↓</button>
      </div></section>
      <section><div class="sheet work">
        <h2>Selected work</h2>
        <div class="rail" aria-label="Projects">${projects.map(card).join('')}</div>
        <div class="steps"><button aria-label="Previous project">←</button>
          <output aria-live="polite"></output>
          <button aria-label="Next project">→</button></div>
      </div></section>
      <section><div class="sheet about">
        <h2>Experience</h2>
        <small>15 JAN 2026 – 25 DEC 2026 · FULL-TIME</small>
        <h3>Pahadi Bhula Production</h3>
        <strong>UI/UX &amp; Product Designer</strong>
        <p>Designed user flows, wireframes, and responsive interfaces using Figma, focusing on visual hierarchy, interaction design, and design-to-development collaboration.</p>
        <small>15 JUL 2025 – 5 JAN 2026 · INTERNSHIP</small>
        <h3>TransOrg Analytics</h3>
        <strong>Junior Product Designer</strong>
        <p>Contributed to product design, interface design, wireframing, and UX improvements across iterations.</p>
        <small>BCA · 2023 – 2026</small>
        <p>Dev Bhoomi Uttarakhand University</p>
        <details><summary>Skills &amp; beyond design</summary>
        <p>Prototyping, design systems, Figma, FigJam, Framer, React and Tailwind CSS. Outside work, I enjoy sketching, cricket, gaming and the mountains.</p></details>
      </div></section>
      <section><div class="sheet contact">
        <small>GURUGRAM · INDIA</small>
        <h2>Let's talk</h2>
        <img alt="" src="/textures/gallery/domki.webp">
        <a href="mailto:himanshuchandola61@gmail.com">himanshuchandola61@gmail.com</a>
        <div class="actions">${external('https://www.linkedin.com/in/himanshu-chandola-1b80a3292/', 'LinkedIn')}
        ${external('https://wa.me/918171182424','WhatsApp')}</div>
        <a download="Himanshu-Chandola-Resume.pdf" href="/resume.pdf">Download résumé ↓</a>
      </div></section>
    </main>
    <nav aria-label="Rooms">${names.map((n,i)=>`<button data-room="${i}">${n}</button>`).join('')}</nav>`

  const main = root.querySelector('main')
  const rail = root.querySelector('.rail')
  const pages = [...main.children]
  const track = root.querySelector('.track')
  const nav = [...root.querySelectorAll('nav button')]
  const [prev, next] = root.querySelectorAll('.steps button')
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  let room = -1
  let slide = 0
  function refresh() {
    const t = main.scrollTop / main.clientHeight
    const nearest = Math.max(0, Math.min(pages.length-1, Math.round(t)))
    if (!motion.matches) {
      track.style.transform = `translateZ(${t * 920}px)`
      pages.forEach((page, i) => {
        const distance = Math.min(1, Math.abs(t-i))
        page.firstElementChild.style.transform = `perspective(760px) translateZ(${-distance*570}px) rotateY(${(t-i)*8}deg)`
      })
    }
    if (nearest !== room) {
      room = nearest
      nav.forEach((button,i) => button.setAttribute('aria-current',i===room?'page':'false'))
      document.title = names[room] + ' — Himanshu Chandola · Product Designer'
    }
  }
  function updateSlide() {
    const index = Math.max(0,Math.min(projects.length-1,Math.round(rail.scrollLeft/rail.clientWidth)))
    if (index === slide && root.querySelector('output').textContent) return
    slide = index
    prev.disabled = slide === 0
    next.disabled = slide === projects.length-1
    root.querySelector('output').textContent = (slide+1)+' / '+projects.length
  }
  function go(i, instant=false) {
    main.scrollTo({top: i*main.clientHeight, behavior: instant || motion.matches ? 'instant' : 'smooth'})
  }
  function followRoute() {
    const path = location.pathname.replace(/\/$/,'') || '/'
    go(path === '/studio' ? 2 : path === '/gallery' ? 1 : Math.max(0,routes.indexOf(path)), true)
    if (path === '/studio') root.querySelector('details').open = true
    refresh()
  }
  root.querySelectorAll('[data-room]').forEach(button => button.onclick = () => {
    const i = Number(button.dataset.room)
    if (location.pathname !== routes[i]) history.pushState(null,'',routes[i]+location.search)
    go(i)
  })
  ;[prev,next].forEach((button,i) => button.onclick = () => {
    rail.scrollTo({left:(slide+(i?1:-1))*rail.clientWidth,behavior:motion.matches?'instant':'smooth'})
  })
  main.onscroll = refresh
  main.addEventListener('scrollend', () => {
    if (room >= 0 && location.pathname !== routes[room]) history.replaceState(null,'',routes[room]+location.search)
  })
  rail.onscroll = updateSlide
  window.addEventListener('popstate',followRoute)
  window.addEventListener('resize',()=> {
    go(room,true)
    rail.scrollLeft = rail.clientWidth*slide
  })
  followRoute()
  updateSlide()
}
