import SectionTitlePage from './SectionTitlePage.jsx';

import {
  IntroLeft,
  IntroRight,
} from './IntroPage.jsx';

import ExperiencePage from './ExperiencePage.jsx';

import TechStackPage from './TechStackPage.jsx';

import {
  ProjectNotesPage,
} from './ProjectPage.jsx';

import AchievementPage from './AchievementPage.jsx';

import ExtracurricularPage from './ExtracurricularPage.jsx';

import {
  ContactLeft,
  ContactRight,
} from './ContactPage.jsx';


export default function PageRenderer({ page, profile }) {

  if (!page || page.type === 'blank') {
    return (
      <div className="page page--blank" />
    );
  }

  switch (page.type) {

    case 'spacer':
      return (
        <div className="page page--spacer" />
      );

    case 'section-title':
      return (
        <SectionTitlePage page={page} />
      );

    case 'intro-left':
      return (
        <IntroLeft profile={profile} />
      );

    case 'intro-right':
      return (
        <IntroRight profile={profile} />
      );

    case 'experience-list':
      return (
        <ExperiencePage page={page} />
      );

    case 'techstack-grid':
      return (
        <TechStackPage page={page} />
      );

    case 'project-notes':
      return (
        <ProjectNotesPage page={page} />
      );

    case 'achievement-grid':
      return (
        <AchievementPage page={page} />
      );

    /* =========================
       EXTRACURRICULARS
       ========================= */

    case 'extracurricular-right':
      return (
        <ExtracurricularPage page={page} />
      );

    case 'extracurricular-grid':
      return (
        <ExtracurricularPage page={page} />
      );

    /* =========================
       CONTACT
       ========================= */

    case 'contact-left':
      return (
        <ContactLeft />
      );

    case 'contact-right':
      return (
        <ContactRight profile={profile} />
      );

    default:
      return (
        <div className="page" />
      );
  }
}