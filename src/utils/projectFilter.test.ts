import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ACHIEVEMENTS,
  CP_JUDGE_PROFILES,
  EXPERIENCES,
  GLOBAL_COMMUNITIES,
  PERSONAL_SPACE_CARDS,
  PROFILE,
  PROJECTS,
  TOP_HIGHLIGHTS,
  VERIFIED_CREDENTIALS,
} from '../data/portfolio';
import {
  countProjectsByCategory,
  filterProjects,
  getAdjacentProject,
  getProjectById,
} from './projectFilter';
import { evaluatePayKavachGate, NAVCORE_QUERY_PRESETS } from './deterministicLab';

test('filterProjects returns all projects for "all" category with empty query', () => {
  const results = filterProjects(PROJECTS, 'all', '');
  assert.equal(results.length, PROJECTS.length);
});

test('filterProjects orders and filters exact 5 flagship projects', () => {
  const flagship = filterProjects(PROJECTS, 'flagship');
  assert.equal(flagship.length, 5);
  assert.deepEqual(
    flagship.map((p) => p.id),
    ['certifypro', 'drillwise', 'paykavach', 'inboxiq', 'navcore'],
  );
});

test('filterProjects filters accurately by category', () => {
  const research = filterProjects(PROJECTS, 'research');
  assert.equal(research.length, 2);
  assert.deepEqual(
    research.map((p) => p.id),
    ['navcore', 'sentinel'],
  );

  const hackathons = filterProjects(PROJECTS, 'hackathons');
  assert.equal(hackathons.length, 4);
  assert.deepEqual(
    hackathons.map((p) => p.id),
    ['drillwise', 'paykavach', 'sentinel', 'anumaan'],
  );
});

test('filterProjects matches search query across stack and description case-insensitively', () => {
  const qdrant = filterProjects(PROJECTS, 'all', 'QDRANT');
  assert.equal(qdrant.length, 1);
  assert.equal(qdrant[0].id, 'navcore');

  const xgboost = filterProjects(PROJECTS, 'all', 'xgboost');
  assert.equal(xgboost.length, 1);
  assert.equal(xgboost[0].id, 'drillwise');
});

test('getProjectById locates existing projects and returns undefined for missing ids', () => {
  assert.equal(getProjectById('paykavach')?.title, 'PayKavach');
  assert.equal(getProjectById('nonexistent'), undefined);
  assert.equal(getProjectById(null), undefined);
});

test('countProjectsByCategory matches filtered lengths', () => {
  const counts = countProjectsByCategory(PROJECTS);
  assert.equal(counts.all, PROJECTS.length);
  assert.equal(counts.flagship, 5);
  assert.equal(counts.research, filterProjects(PROJECTS, 'research').length);
  assert.equal(counts.solo, filterProjects(PROJECTS, 'solo').length);
});

test('getAdjacentProject wraps cleanly in both directions', () => {
  assert.equal(getAdjacentProject(PROJECTS, PROJECTS[0].id, 'next')?.id, PROJECTS[1].id);
  assert.equal(
    getAdjacentProject(PROJECTS, PROJECTS[0].id, 'prev')?.id,
    PROJECTS[PROJECTS.length - 1].id,
  );
  assert.equal(
    getAdjacentProject(PROJECTS, PROJECTS[PROJECTS.length - 1].id, 'next')?.id,
    PROJECTS[0].id,
  );
});

test('portfolio data enforces factual integrity, knownLimits, and zero fake links', () => {
  assert.equal(PROFILE.displayName, 'Laukik Rathod');
  assert.equal(PROFILE.katakana, 'ラウキック');
  assert.equal(PROFILE.education.cgpa, '8.58');
  assert.equal(TOP_HIGHLIGHTS.length, 2);
  assert.ok(ACHIEVEMENTS.length >= 10);

  for (const project of PROJECTS) {
    assert.ok(project.title.length > 0);
    assert.ok(project.oneLiner.length > 0);
    assert.ok(project.knownLimits.length > 0, `${project.id} must publish knownLimits`);
    for (const link of project.links) {
      assert.ok(link.url.startsWith('https://'));
    }
  }
});

test('journey timeline, competitive judge profiles, credentials, and communities are complete', () => {
  assert.equal(EXPERIENCES.length, 7);
  assert.ok(EXPERIENCES.some((exp) => exp.id === 'freelance'));
  assert.ok(EXPERIENCES.every((exp) => exp.richDetails.length > 0));
  assert.ok(EXPERIENCES.some((exp) => exp.id === 'nvidia-6g' && exp.organization.includes('NVIDIA')));
  assert.ok(!EXPERIENCES.some((exp) => exp.organization.toLowerCase().includes('amazon')));
  assert.equal(CP_JUDGE_PROFILES.length, 5);
  assert.ok(CP_JUDGE_PROFILES.every((tab) => tab.metrics.length === 4));
  assert.equal(PERSONAL_SPACE_CARDS.length, 4);
  assert.ok(VERIFIED_CREDENTIALS.length >= 3);
  for (const cred of VERIFIED_CREDENTIALS) {
    assert.ok(cred.title.length > 0 && cred.issuer.length > 0);
  }
  assert.equal(GLOBAL_COMMUNITIES.length, 4);
  for (const community of GLOBAL_COMMUNITIES) {
    assert.ok(community.status.length > 0 && community.organization.length > 0);
    assert.ok(community.url.startsWith('https://'));
  }
});

test('deterministicLab simulates PayKavach ALLOW, CHALLENGE, and BLOCK gates cleanly', () => {
  const allow = evaluatePayKavachGate({
    unfamiliarPayee: false,
    screenShareCall: false,
    amountSpike: false,
    routineMerchant: true,
  });
  assert.equal(allow.verdict, 'ALLOW');
  assert.equal(allow.llmAuthority, '0% · Excluded from decision');

  const challenge = evaluatePayKavachGate({
    unfamiliarPayee: true,
    screenShareCall: false,
    amountSpike: false,
    routineMerchant: false,
  });
  assert.equal(challenge.verdict, 'CHALLENGE');

  const block = evaluatePayKavachGate({
    unfamiliarPayee: true,
    screenShareCall: true,
    amountSpike: false,
    routineMerchant: false,
  });
  assert.equal(block.verdict, 'BLOCK');

  assert.equal(NAVCORE_QUERY_PRESETS.length, 4);
  assert.equal(NAVCORE_QUERY_PRESETS.find((q) => q.id === 'mr')?.keywordResult.matched, false);
  assert.equal(NAVCORE_QUERY_PRESETS.find((q) => q.id === 'mr')?.navCoreResult.matched, true);
});
