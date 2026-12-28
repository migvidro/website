import assert from 'node:assert/strict';
import { test } from 'node:test';
import { JSDOM } from 'jsdom';
import { jobs } from '../data/jobs.ts';
import { stops } from '../data/trail.ts';
import { setUpTrailMap } from './trail-map.ts';

function createSection(): HTMLElement {
  const { document } = new JSDOM(`
    <section>
      <button class="stop" data-job="new" style="left: 60%; top: 30%" aria-pressed="true"></button>
      <button class="stop" data-job="old" style="left: 10%; top: 80%" aria-pressed="false"></button>
      <button class="name" data-job="new" aria-pressed="true"></button>
      <button class="name" data-job="old" aria-pressed="false"></button>
    </section>
  `).window;
  const section = document.querySelector('section')!;
  setUpTrailMap(section);
  return section;
}

function pressedJobs(section: HTMLElement): string[] {
  const pressed = section.querySelectorAll<HTMLElement>('[aria-pressed="true"]');
  return [...pressed].map((button) => button.dataset.job!);
}

for (const kind of ['stop', 'name']) {
  test(`clicking a ${kind} selects that job on the map and in the list`, () => {
    const section = createSection();
    section.querySelector<HTMLElement>(`.${kind}[data-job="old"]`)!.click();

    assert.deepEqual(pressedJobs(section), ['old', 'old']);
    assert.equal(section.style.getPropertyValue('--light-x'), '10%');
    assert.equal(section.style.getPropertyValue('--light-y'), '80%');
  });
}

test('every job has a stop on the map', () => {
  assert.deepEqual(jobs.map((job) => job.id).sort(), Object.keys(stops).sort());
});
