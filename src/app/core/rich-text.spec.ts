import { parseRich, plainRich } from './rich-text';

describe('parseRich', () => {
  it('leaves text without links as one plain part', () => {
    expect(parseRich('Just text, with [brackets] and (parens).')).toEqual([{ text: 'Just text, with [brackets] and (parens).' }]);
  });

  it('turns [text](/path) into a site link, keeping surrounding text', () => {
    expect(parseRich('See [what to do during a panic attack](/guides/panic-attack) first.')).toEqual([
      { text: 'See ' },
      { text: 'what to do during a panic attack', path: '/guides/panic-attack' },
      { text: ' first.' },
    ]);
  });

  it('splits off a #fragment', () => {
    expect(parseRich('[your journal](/how-it-works#journal)')).toEqual([{ text: 'your journal', path: '/how-it-works', fragment: 'journal' }]);
  });

  it('treats https:// targets as external links', () => {
    expect(parseRich('[WHO](https://www.who.int/x)')).toEqual([{ text: 'WHO', href: 'https://www.who.int/x' }]);
  });

  it('shows anything else as written', () => {
    expect(parseRich('[bad](ftp://x)')).toEqual([{ text: '[bad](ftp://x)' }]);
  });

  it('handles several links and Urdu text', () => {
    const parts = parseRich('[ہیلپ لائنز](/guides/mental-health-helplines-pakistan) اور [سہارا](/peer-support)');
    expect(parts.map(p => p.path)).toEqual(['/guides/mental-health-helplines-pakistan', undefined, '/peer-support']);
  });
});

describe('plainRich', () => {
  it('keeps only the link text, for meta tags and structured data', () => {
    expect(plainRich('Try [talking to a listener](/how-it-works#listeners) or [WHO](https://who.int).')).toBe('Try talking to a listener or WHO.');
  });

  it('leaves unknown markup alone', () => {
    expect(plainRich('[bad](ftp://x)')).toBe('[bad](ftp://x)');
  });
});
