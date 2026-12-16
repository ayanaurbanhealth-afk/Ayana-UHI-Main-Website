// Copy for the news pages. Heading and introduction are Ayana's own words (Stories of Change, Dec 2026).
import { site } from './site';
import { pageTitle } from '../lib/page-title';

export const newsPage = {
  title: pageTitle('News and articles', site.name),
  label: 'News and articles',
  heading: 'News stories that inspire change',
  tagline: 'Transforming ideas into impact.',
  intro:
    'Explore stories of people, partnerships and locally driven solutions transforming health across Nigeria and Africa. From locally led solutions to stronger health systems, our stories share how collaboration, evidence and practical innovations are helping communities thrive-building a healthier, more resilient future.',
  description:
    'News from Ayana Urban Health Initiative: partnerships, events and ideas for healthier cities and communities across Africa.',
  allNews: 'All news',
  moreStories: 'More stories',
  backToNews: 'All news',
};

export const latestNews = {
  label: 'News and articles',
  title: 'Latest news.',
  /** The homepage strip appears only when at least this many stories exist. */
  minimumStories: 3,
  count: 3,
};
