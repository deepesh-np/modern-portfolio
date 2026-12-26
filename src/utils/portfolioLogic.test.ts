import test from 'node:test';
import assert from 'node:assert/strict';
import { PROJECTS } from '../data/portfolio';
import {
  buildMailtoUrl,
  computeCardTilt,
  damp,
  filterProjects,
  getActiveSectionId,
  stepSpotlightState,
  validateContactForm,
} from './portfolioLogic';

test('filterProjects returns all 9 projects for All and 4 for Featured', () => {
  assert.equal(filterProjects(PROJECTS, 'All').length, 9);
  assert.equal(filterProjects(PROJECTS, 'Featured').length, 4);
});

test('filterProjects filters accurately by category', () => {
  const aiProjects = filterProjects(PROJECTS, 'AI');
  assert.ok(aiProjects.every((p) => p.categories.includes('AI')));
  assert.ok(aiProjects.some((p) => p.id === 'copyforge'));
  assert.ok(aiProjects.some((p) => p.id === 'amiap'));

  const dsaProjects = filterProjects(PROJECTS, 'DSA');
  assert.equal(dsaProjects.length, 1);
  assert.equal(dsaProjects[0].id, 'dsa-java');
});

test('validateContactForm flags missing or invalid fields', () => {
  const emptyErrors = validateContactForm({
    name: '',
    email: 'invalid-email',
    subject: '',
    message: 'short',
  });
  assert.ok(emptyErrors.name);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.message);

  const validErrors = validateContactForm({
    name: 'Aarav Sharma',
    email: 'aarav@example.com',
    subject: 'SDE Role',
    message: 'We would love to schedule a technical interview next week.',
  });
  assert.deepEqual(validErrors, {});
});

test('buildMailtoUrl encodes subject and body properly', () => {
  const url = buildMailtoUrl(
    {
      name: 'Priya Verma',
      email: 'priya@company.com',
      subject: 'Backend Engineer Opportunity',
      message: 'Hi Deepesh, reaching out about our SDE role.',
    },
    'nrndpsh@gmail.com'
  );
  assert.ok(url.startsWith('mailto:nrndpsh@gmail.com?'));
  assert.ok(url.includes('Backend%20Engineer%20Opportunity'));
  assert.ok(url.includes('priya%40company.com'));
});

test('damp and stepSpotlightState interpolate smoothly without overshooting', () => {
  const mid = damp(0, 100, 10, 0.05);
  assert.ok(mid > 0 && mid < 100);

  const next = stepSpotlightState(
    { x: 50, y: 50, radius: 0, opacity: 0 },
    { x: 200, y: 180, radius: 130, opacity: 1 },
    0.04,
    true
  );
  assert.ok(next.x > 50 && next.x < 200);
  assert.ok(next.y > 50 && next.y < 180);
  assert.ok(next.radius > 0 && next.radius < 130);
  assert.ok(next.opacity > 0 && next.opacity < 1);
});

test('computeCardTilt clamps extremes and centers at zero', () => {
  const rect = { left: 100, top: 100, width: 200, height: 200 };
  const center = computeCardTilt(200, 200, rect, 8);
  assert.equal(center.rotateX, 0);
  assert.equal(center.rotateY, 0);

  const corner = computeCardTilt(999, -50, rect, 8);
  assert.equal(corner.rotateX, 8);
  assert.equal(corner.rotateY, 8);
  assert.equal(corner.glareX, 100);
  assert.equal(corner.glareY, 0);
});

test('getActiveSectionId follows scroll position cleanly', () => {
  const sections = [
    { id: 'home', top: 0 },
    { id: 'about', top: 820 },
    { id: 'skills', top: 1680 },
    { id: 'projects', top: 2540 },
  ];
  assert.equal(getActiveSectionId(0, sections, 900), 'home');
  assert.equal(getActiveSectionId(700, sections, 900), 'about');
  assert.equal(getActiveSectionId(2350, sections, 900), 'projects');
});
