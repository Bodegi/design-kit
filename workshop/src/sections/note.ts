import type { Section } from './section';
import { copyControls, svg } from './shared';

const askIcon = svg('<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>');
const flagIcon = svg('<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><path d="M4 22v-7"/>');

const noteSnippet = `<div class="ui-note" role="note">
  <span class="ui-note-icon"><!-- svg --></span>
  <div class="ui-note-content">Two photos were added to the album.</div>
  <div class="ui-note-actions">
    <button class="ui-btn" data-size="sm" data-variant="ghost">Undo</button>
  </div>
</div>`;

const ask = (id: string, icon: string) => `<div class="ui-note" data-variant="ask" role="group" aria-labelledby="${id}">
  <span class="ui-note-icon">${icon}</span>
  <div class="ui-note-content">
    <p class="ui-note-title" id="${id}">Add these to the packing list?</p>
    <span>A torch, two blankets and the spare key.</span>
  </div>
  <div class="ui-note-actions">
    <button class="ui-btn" data-size="sm" data-variant="ghost">No</button>
    <button class="ui-btn" data-size="sm" data-intent="primary">Add them</button>
  </div>
</div>`;

const intents = ['primary', 'accent', 'success', 'warning', 'danger', 'info'];

export const noteSection: Section = {
  html: `    <!-- Note Section -->
    <section class="ws-section">
      <h2 class="ws-section-title">Note (.ui-note)</h2>
      <p class="ws-section-desc">A light row attached to the content above it: one quiet line for something that happened, or <code>data-variant="ask"</code> for something waiting on an answer. For a message that should interrupt, use the alert.</p>

      <div class="ws-preview-block">
        <div class="ws-preview-header">
          <span class="ws-preview-title">Quiet, with and without an action</span>
          ${copyControls(noteSnippet)}
        </div>
        <div class="ws-preview-canvas ws-canvas-col">
          <p style="margin: 0;">We got to the cabin after dark and took a few pictures of the lake.</p>
          ${noteSnippet.replace('<!-- svg -->', flagIcon)}
          <div class="ui-note" role="note"><span class="ui-note-icon">${flagIcon}</span><div class="ui-note-content">Saved to the trip journal.</div></div>
          <div class="ui-note" role="note"><div class="ui-note-content">No icon, only words.</div></div>
        </div>
      </div>

      <div class="ws-preview-block" id="ws-note-ask">
        <div class="ws-preview-header">
          <span class="ws-preview-title">Ask — answer it and it settles into a quiet line</span>
          ${copyControls(ask('note-1', '<!-- svg -->'))}
        </div>
        <div class="ws-preview-canvas ws-canvas-col">
          <p style="margin: 0;">The power may be out when we arrive, so bring a light and something warm.</p>
          ${ask('ws-note-1', askIcon)}
        </div>
      </div>

      <div class="ws-preview-block">
        <div class="ws-preview-header">
          <span class="ws-preview-title">Intents, and an error under the actions</span>
        </div>
        <div class="ws-preview-canvas ws-canvas-col">
          ${intents.map((intent) => `<div class="ui-note" data-intent="${intent}" role="note"><span class="ui-note-icon">${flagIcon}</span><div class="ui-note-content">data-intent="${intent}"</div></div>`).join('\n          ')}
          <div class="ui-note" data-variant="ask" data-intent="warning" role="group" aria-labelledby="ws-note-2">
            <span class="ui-note-icon">${askIcon}</span>
            <div class="ui-note-content"><p class="ui-note-title" id="ws-note-2">Two versions of this page. Keep yours?</p></div>
            <div class="ui-note-actions"><button class="ui-btn" data-size="sm" data-variant="ghost">Keep theirs</button><button class="ui-btn" data-size="sm">Keep mine</button></div>
            <span class="ui-error-text">That didn't save. Try again.</span>
          </div>
        </div>
      </div>
    </section>`,

  // Demo wiring: answering drops the variant, the group role and the actions.
  wire(root) {
    const note = root.querySelector<HTMLElement>('#ws-note-ask .ui-note');
    note?.querySelectorAll<HTMLButtonElement>('.ui-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const added = btn.dataset.intent === 'primary';
        note.removeAttribute('data-variant');
        note.removeAttribute('aria-labelledby');
        note.setAttribute('role', 'note');
        note.querySelector('.ui-note-content')!.textContent = added ? 'Added to the packing list.' : 'Left off the packing list.';
        note.querySelector('.ui-note-actions')!.remove();
      });
    });
  },
};
