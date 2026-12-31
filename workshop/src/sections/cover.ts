import type { Section } from './section';
import { copyControls, svg } from './shared';

const lockIcon = svg('<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>');

const action = `<span class="ui-cover-action" aria-hidden="true"><span data-when="closed">Show</span><span data-when="open">Hide</span></span>`;

const cover = (label: string, words: string, icon = '', attrs = '') => `<details class="ui-cover"${attrs}>
  <summary class="ui-cover-label">${icon ? `<span class="ui-cover-icon">${icon}</span>` : ''}<span>${label}</span>${action}</summary>
  <div class="ui-cover-body">${words}</div>
</details>`;

const coverSnippet = cover('How it ends', 'The lighthouse was empty the whole time.');

export const coverSection: Section = {
  html: `    <!-- Cover Section -->
    <section class="ws-section">
      <h2 class="ws-section-title">Cover (.ui-cover)</h2>
      <p class="ws-section-desc">Hides words until the reader asks for them, on a native <code>&lt;details&gt;</code>. The label says what kind of thing is underneath without giving it away. While it's closed the words are kept from screen readers and from find-in-page too. The browser does the opening; to close a cover again, the app removes <code>open</code>.</p>

      <div class="ws-preview-block">
        <div class="ws-preview-header">
          <span class="ws-preview-title">Closed, with an icon, and open</span>
          ${copyControls(coverSnippet)}
        </div>
        <div class="ws-preview-canvas ws-canvas-col">
          ${cover('How it ends', 'The lighthouse was empty the whole time.')}
          ${cover('Answer to question 3', 'Forty-two miles, by the coast road.', lockIcon)}
          ${cover('A hint', 'Try the smallest key first.', lockIcon, ' open')}
        </div>
      </div>

      <div class="ws-preview-block">
        <div class="ws-preview-header">
          <span class="ws-preview-title">Buttons outside the cover work while it's closed</span>
        </div>
        <div class="ws-preview-canvas ws-canvas-col">
          ${cover('A comment that gives away the ending', 'I guessed it was the lighthouse keeper from chapter two.', lockIcon)}
          <div style="display: flex; justify-content: flex-end; gap: var(--space-2);">
            <button class="ui-btn" data-size="sm" data-variant="ghost">Remove</button>
            <button class="ui-btn" data-size="sm" data-intent="primary">Approve</button>
          </div>
        </div>
      </div>
    </section>`,
};
