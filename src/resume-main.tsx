import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ResumePage } from './resume/ResumePage';
import './styles/resume.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ResumePage />
  </StrictMode>,
);
