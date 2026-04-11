const { Marp } = require('@marp-team/marp-core');
const mermaid = require('markdown-it-mermaid').default;

module.exports = (opts) => {
  const marp = new Marp(opts);
  marp.use((md) => {
    const defaultFence = md.renderer.rules.fence;
    md.renderer.rules.fence = (tokens, idx, options, env, self) => {
      const token = tokens[idx];
      if (token.info === 'mermaid') {
        const content = token.content.trim();
        return `<div class="mermaid">${content}</div>`;
      }
      return defaultFence(tokens, idx, options, env, self);
    };
  });
  return marp;
};
