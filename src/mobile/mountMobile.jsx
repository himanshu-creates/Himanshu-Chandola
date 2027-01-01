import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import MobileExperience from './MobileExperience.jsx';
import './MobileExperience.css';

export function mountMobile(root) {
  // Keep desktop SEO fallback inert on mobile interactive app
  document.querySelector('#seo-content')?.setAttribute('inert', '');
  document.documentElement.classList.add('m-root-active');
  document.body.classList.add('m-body-active');

  createRoot(root).render(
    <StrictMode>
      <MobileExperience />
    </StrictMode>
  );
}
