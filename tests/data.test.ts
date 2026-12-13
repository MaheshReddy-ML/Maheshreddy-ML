import { existsSync, readFileSync } from 'node:fs';
import { profile, projects, publications, publicRepos, repos, repoUrl } from '../src/data';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  classify,
  normalize,
  safeUrl,
  type RawRepo,
} from '../src/lib/projects/normalize';
import snapshot from '../src/data/github-snapshot.json';
import { studies } from '../src/data/studies';
void test('All documented studies map to discovered repositories, including renamed sign-language repo', () => {
  const projects = (snapshot.repos as RawRepo[]).map(normalize);
  for (const study of studies)
    assert.equal(
      projects.filter((p) => p.studySlug === study.slug).length,
      1,
      study.slug,
    );
});
void test('Homepage links reject executable and invalid schemes', () => {
  for (const value of [
    'javascript:alert(1)',
    'data:text/html,<script>alert(1)</script>',
    'file:///tmp/x',
    '//evil.test',
    'not-a-url',
  ])
    assert.equal(safeUrl(value), null);
  assert.equal(safeUrl('https://example.com/demo'), 'https://example.com/demo');
});
void test('Normalization preserves real GitHub counts and fork status', () => {
  for (const r of snapshot.repos as RawRepo[]) {
    const p = normalize(r);
    assert.equal(p.stargazers_count, r.stargazers_count);
    assert.equal(p.forks_count, r.forks_count);
    assert.equal(p.fork, r.fork);
    assert.equal(p.html_url, r.html_url);
  }
});
void test('Classifier uses repository signals; unfamiliar projects remain experiments', () => {
  const base = snapshot.repos[0] as RawRepo;
  assert.deepEqual(
    classify({ ...base, name: 'untitled', description: null, topics: [] }),
    ['Experiments'],
  );
  assert.ok(
    classify({
      ...base,
      name: 'sign-language',
      description: 'CNN computer vision',
      topics: [],
    }).includes('Computer Vision'),
  );
  assert.ok(
    classify({
      ...base,
      name: 'SentinelAI',
      description: 'AI governance',
      topics: [],
    }).includes('AI Systems'),
  );
});
void test('Résumé measurements retain evaluation qualifications', () => {
  const minigpt = studies.find((s) => s.slug === 'minigpt')!;
  assert.ok(minigpt.evidence.some((e) => e.label.includes('internal')));
  assert.ok(
    studies.find((s) => s.slug === 'emora')!.limits.includes('snapshot'),
  );
  assert.ok(
    studies
      .find((s) => s.slug === 'logistic-regression')!
      .limits.includes('illustrative'),
  );
});

void test('All previous studies and repository entries are reachable in the new portfolio', () => {
  const bySlug = new Map(projects.map((project) => [project.slug, project]));
  assert.equal(bySlug.size, projects.length);
  for (const study of studies) assert.ok(bySlug.has(study.slug), study.slug);
  assert.ok(bySlug.has('lstm-chatbot-word2vec'));
  assert.deepEqual(
    repos.map(({ name }) => name).sort(),
    snapshot.repos.map(({ name }) => name).sort(),
  );
  for (const repo of repos) {
    if (repo.slug) assert.equal(bySlug.get(repo.slug)?.repo, repoUrl(repo.name));
  }
});

void test('Research entries open a matching case study and retain their local PDFs', () => {
  for (const publication of publications) {
    const project = projects.find(({ slug }) => slug === publication.project);
    assert.ok(project, publication.title);
    assert.equal(project.doi ?? null, publication.doi);
    if (publication.pdf) {
      assert.ok(existsSync(new URL(`../public${publication.pdf}`, import.meta.url)));
    }
  }
  assert.ok(existsSync(new URL(`../public${profile.links.resume}`, import.meta.url)));
});

void test('Published case studies have matching repository data, README previews and sitemap routes', () => {
  const sitemap = readFileSync(new URL('../public/sitemap.xml', import.meta.url), 'utf8');
  for (const project of projects) {
    const repo = publicRepos.find((item) => item.slug === project.slug);
    assert.ok(repo, project.slug);
    assert.ok(repo.name in snapshot.readmes, repo.name);
    assert.ok(sitemap.includes(`<loc>${profile.links.site}/lab/${project.slug}</loc>`), project.slug);
  }
  for (const repo of repos) {
    const saved = snapshot.repos.find((item) => item.name === repo.name)!;
    assert.equal(repo.pushed, saved.pushed_at.slice(0, 10), repo.name);
    if (repo.kind === 'fork') assert.match(repoUrl(repo.name), /\/pull\/\d+$/);
  }
});

void test('The profile links to current projects and keeps both contribution snakes', () => {
  const readme = readFileSync(new URL('../Readme.md', import.meta.url), 'utf8');
  assert.equal(snapshot.readmes['Maheshreddy-ML'].text, readme);
  for (const project of projects.filter((item) => item.featured)) {
    assert.ok(readme.includes(`(${project.repo})`), project.slug);
  }
  for (const match of readme.matchAll(/\(https:\/\/github\.com\/MaheshReddy-ML\/([\w.-]+)/g)) {
    assert.ok(publicRepos.some(({ name }) => name === match[1]), match[1]);
  }
  for (const theme of ['', '-dark']) {
    assert.ok(readme.includes(`/output/github-contribution-grid-snake${theme}.svg`));
  }
});
