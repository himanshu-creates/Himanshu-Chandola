import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'


// --- Console Signature ---
if (typeof window !== 'undefined') {
  console.log(
    '%c HIMANSHU CHANDOLA %c PRODUCT DESIGNER %c',
    'background: #111; color: #fff; padding: 5px 10px; font-weight: bold; border-radius: 3px 0 0 3px;',
    'background: #2563eb; color: #fff; padding: 5px 10px; font-weight: bold; border-radius: 0 3px 3px 0;',
    'background: transparent'
  );
  console.log(
    '%cWelcome! %cCrafting user-centered digital products & experiences. 🚀',
    'font-weight: bold; color: #2563eb; font-size: 14px;',
    'color: #666; font-size: 14px;'
  );
}


const root = document.getElementById('root')
const compact = matchMedia('(max-width: 820px), (pointer: coarse) and (max-width: 1180px)')
const params = new URLSearchParams(location.search)
const mobile = params.get('view') === 'mobile' || (compact.matches && params.get('view') !== 'desktop')

// Pick once per visit, so rotating a phone never resets the current room.
function supportsWebGL() {
  try {
    const context = document.createElement('canvas').getContext('webgl2')
    if (!context) return false
    context.getExtension('WEBGL_lose_context')?.loseContext()
    return true
  } catch {
    return false
  }
}

if (mobile || !supportsWebGL()) {
  import('./mobile/mountMobile.jsx').then(({ mountMobile }) => mountMobile(root))
} else {
  import('./App.jsx').then(({ default: App }) => {
    createRoot(root).render(<StrictMode><App /></StrictMode>)
  })
}
