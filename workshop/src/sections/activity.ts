import type { Section } from './section';
import { copyControls, svg } from './shared';

const askIcon = svg('<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>');

const line = (attrs: string, label: string, time: string, button = '') => `<div class="ui-activity"${attrs}>
  <progress class="ui-progress" data-size="sm" aria-hidden="true"></progress>
  <span class="ui-activity-label" role="status">${label}</span>
  <span class="ui-activity-trail"><span aria-hidden="true">${time}</span>${button ? `<button class="ui-btn" data-size="sm" data-variant="ghost">${button}</button>` : ''}</span>
</div>`;

const waiting = line('', 'Writing the summary', '0:04', 'Stop');
const quiet = line(' data-variant="quiet"', 'Looking for dates to add', '');

export const activitySection: Section = {
  html: `    <!-- Activity Section -->
    <section class="ws-section">
      <h2 class="ws-section-title">Activity line (.ui-activity)</h2>
      <p class="ws-section-desc">Says in words what is running, with a small moving mark and room for a time and a button. Three levels: the default is work someone is waiting for, <code>data-variant="quiet"</code> is work nobody has to wait for, and <code>data-intent="warning"</code> is work taking longer than it should. Each is one small button high, and so is a quiet note.</p>

      <div class="ws-preview-block">
        <div class="ws-preview-header">
          <span class="ws-preview-title">The three levels</span>
          ${copyControls(waiting)}
        </div>
        <div class="ws-preview-canvas ws-canvas-col">
          ${waiting}
          ${quiet}
          ${line(' data-intent="warning"', 'Taking longer than usual', '1:32', 'Stop')}
        </div>
      </div>

      <div class="ws-preview-block" id="ws-activity-flow">
        <div class="ws-preview-header">
          <span class="ws-preview-title">In the text — the result takes its place, then a note does, or it fades</span>
          <button class="ui-btn" data-size="sm" id="ws-activity-next">Next step</button>
        </div>
        <div class="ws-preview-canvas ws-canvas-col">
          <p style="margin: 0;">What did we settle about the trip?</p>
        </div>
      </div>
    </section>`,

  // Demo wiring: each press moves the exchange one step on, then starts over.
  wire(root) {
    const canvas = root.querySelector<HTMLElement>('#ws-activity-flow .ws-preview-canvas');
    const question = canvas?.innerHTML ?? '';
    const summary = '<p style="margin: 0;">You leave on Friday after work, and Sam brings the keys.</p>';
    const note = `<div class="ui-note" role="note"><span class="ui-note-icon">${askIcon}</span><div class="ui-note-content">Add Friday to the calendar?</div><div class="ui-note-actions"><button class="ui-btn" data-size="sm" data-variant="ghost">Add it</button></div></div>`;
    const steps = [
      question + waiting,
      question + summary + quiet,
      question + summary + note,
      question + summary + quiet,
      null,
    ];
    let step = 0;
    const show = () => {
      const html = steps[step];
      if (html === null) canvas!.querySelector<HTMLElement>('.ui-activity')!.dataset.state = 'closing';
      else canvas!.innerHTML = html;
      step = (step + 1) % steps.length;
    };
    if (canvas) show();
    root.querySelector('#ws-activity-next')?.addEventListener('click', show);
  },
};
