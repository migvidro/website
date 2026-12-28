/**
 * Makes the stops on the map and the company names in the list clickable.
 * Choosing a job marks its buttons as pressed and moves the light on the map.
 * The look of each state is in Experience.css.
 */
export function setUpTrailMap(section: HTMLElement): void {
  const buttons = section.querySelectorAll<HTMLButtonElement>('button[data-job]');

  function select(jobId: string): void {
    buttons.forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.job === jobId));
    });

    const stop = section.querySelector<HTMLElement>(`.stop[data-job="${jobId}"]`)!;
    section.style.setProperty('--light-x', stop.style.left);
    section.style.setProperty('--light-y', stop.style.top);
  }

  buttons.forEach((button) => {
    button.addEventListener('click', () => select(button.dataset.job!));
  });
}
