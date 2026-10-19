// This file is the whole reason you can push() into the data arrays and never
// touch layout code. It turns your data into an ordered list of single pages,
// then groups pages into left/right spreads.

import hsbcImage from '../assets/images/hsbc1.jpg';
import amazonImage from '../assets/images/amazon1.jpg';
import techstack1 from '../assets/images/techstack1.jpg';
import techstack2 from '../assets/images/techstack2.jpg';
import achievement1 from '../assets/images/jpmc.jpg';
import achievement2 from '../assets/images/leetcode.png';
import extra1 from '../assets/images/extra1.jpg';
import extra2 from '../assets/images/extra2.jpg';

export function chunk(arr, size) {
  if (!arr || !arr.length) return [];
  const out = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}

// Groups tech-stack items by category into pages without ever splitting a
// category across two pages, up to `maxPerPage` items per page.
function chunkByCategory(items, maxPerPage = 16) {
  const categories = [...new Set(items.map((i) => i.category))];
  const pages = [];
  let current = [];
  let count = 0;
  categories.forEach((cat) => {
    const catItems = items.filter((i) => i.category === cat);
    if (count > 0 && count + catItems.length > maxPerPage) {
      pages.push(current);
      current = [];
      count = 0;
    }
    current.push(...catItems);
    count += catItems.length;
  });
  if (current.length) pages.push(current);
  return pages;
}

export function buildFlatPages({ experiences, techStack, projects, achievements, extracurriculars }) {
  const pages = [];
  const push = (p) => pages.push(p);
  const balance = () => {
    if (pages.length % 2 !== 0) push({ type: 'spacer' });
  };

  push({ type: 'intro-left' });
  push({ type: 'intro-right' });

  if (experiences?.length) {
    balance();
    push({
  type: 'section-title',
  section: 'experience',
  heading: "My work journey",
  emoji: '💼✨',
  images: [
    {
      src: hsbcImage,
      alt: 'HSBC office',
      caption: 'HSBC · internship'
    },
    {
      src: amazonImage,
      alt: 'Amazon office',
      caption: 'Amazon · internship'
    }
  ]
});
    chunk(experiences, 2).forEach((items) => push({ type: 'experience-list', items }));
  }

  if (techStack?.length) {
    balance();
    push({
  type: 'section-title',
  section: 'techstack',
  heading: "My Skillset",
      emoji: '🧰</>🛠️',
  
      images: [
    {
      src: techstack1,
      alt: 'cat with laptop',
      caption: 'this is prolly easy for me'
    },
    {
      src: techstack2,
      alt: 'laptop with code',
      caption: 'i can do it'
    }
  ]
  
});
    chunkByCategory(techStack, 22).forEach((items) => push({ type: 'techstack-grid', items }));
  }

  if (projects?.length) {
  balance();

  const projectPages = chunk(projects, 2);

  projectPages.forEach((items, pageIndex) => {
    push({
    type: 'project-notes',
    items,
    startIndex: pageIndex * 2,

    showMainHeading: pageIndex === 0,
    showSmallHeading: pageIndex > 0,
    isLastPage: pageIndex === projectPages.length - 1,
  });
  });
}
if (achievements?.length) {
    balance();
    push({
  type: 'section-title',
  section: 'achievements',
  heading: "Things I'm proud of",
      emoji: '⭐❤️',
  
      images: [
    {
      src: achievement1,
      alt: 'Jp Morgan Chase & Co. Code for Good Hackathon 2025',
      caption: 'my first overnight offline hackathon'
    },
    {
      src: achievement2,
      alt: 'LeetCode',
      caption: 'atleast something is maintained'
    }
  ]
  
});
    chunk(achievements, 6).forEach((items) => push({ type: 'achievement-grid', items }));
}
  
  
  if (extracurriculars?.length) {
    balance();

    push({
  type: 'section-title',
  section: 'techstack',
  heading: "Outside the laptop",
      emoji: '🌷🌍',
  
      images: [
    {
      src: extra1,
      alt: 'lettrboxd',
      caption: 'ps i love kdramas'
    },
    {
      src: extra2,
      alt: 'book with a headphones and phone',
      caption: 'you look so sad for a girl so in love'
    }
  ]
  
});


    chunk(extracurriculars, 6).forEach((items) =>
      push({ type: 'extracurricular-grid', items })
    );
  }

  balance();

  push({ type: 'contact-left' });
  push({ type: 'contact-right' });
  return pages;
}

export function buildSpreads(flatPages) {
  const spreads = [];
  for (let i = 0; i < flatPages.length; i += 2) {
    spreads.push({ left: flatPages[i], right: flatPages[i + 1] || { type: 'blank' } });
  }
  return spreads;
}
