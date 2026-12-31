import type { Section } from './section';
import { copyControls } from './shared';

const scrollbarsSnippet = `<html class="ui-scrollbars">`;

const lines = Array.from({ length: 14 }, (_, i) => `<p style="margin: 0 0 var(--space-3);">Paragraph ${i + 1}. Scroll this box, then move the pointer in and out of it.</p>`).join('');

const box = (label: string, attrs = '') => `<div style="flex: 1; min-width: 220px;">
            <strong>${label}</strong>
            <div${attrs} tabindex="0" role="region" aria-label="${label}" style="height: 180px; margin-top: var(--space-2); padding: var(--space-3); overflow: auto; border: 1px solid var(--color-border-subtle); border-radius: var(--radius-base);">${lines}</div>
          </div>`;

export const scrollbarsSection: Section = {
  html: `    <!-- Scrollbars Section -->
    <section class="ws-section">
      <h2 class="ws-section-title">Scrollbars (.ui-scrollbars)</h2>
      <p class="ws-section-desc">Thin scrollbars in the theme's colors, for an app that asks for them: put the class on <code>&lt;html&gt;</code> for the whole app, or on one region. The bar stays faintly in view and strengthens while the pointer is over its area. This page doesn't use it, so the first box shows the browser's own.</p>

      <div class="ws-preview-block">
        <div class="ws-preview-header">
          <span class="ws-preview-title">Without and with the class</span>
          ${copyControls(scrollbarsSnippet)}
        </div>
        <div class="ws-preview-canvas" style="align-items: flex-start;">
          ${box('Without')}
          ${box('With .ui-scrollbars', ' class="ui-scrollbars"')}
        </div>
      </div>
    </section>`,
};
