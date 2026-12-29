(() => {
  const dataNode = document.getElementById('thp-citation-data');
  const bibliography = document.getElementById('thp-bibliography');
  if (!dataNode || !bibliography) return;

  const note = (message, kind = 'info') => {
    const p = document.createElement('p');
    p.className = 'citation-status citation-status-' + kind;
    p.textContent = message;
    bibliography.replaceChildren(p);
  };

  const toCslItem = source => {
    const item = { id: source.id, type: source.type || 'webpage', title: source.title || '' };
    if (Array.isArray(source.author) && source.author.length) {
      item.author = source.author.filter(person => person.family).map(person => ({
        family: person.family,
        ...(person.given ? { given: person.given } : {})
      }));
    }
    if (source.issued && source.issued.year) {
      const date = [Number(source.issued.year)];
      if (source.issued.month) date.push(Number(source.issued.month));
      if (source.issued.day) date.push(Number(source.issued.day));
      item.issued = { 'date-parts': [date] };
    }
    if (source.accessed && source.accessed.year) {
      const date = [Number(source.accessed.year)];
      if (source.accessed.month) date.push(Number(source.accessed.month));
      if (source.accessed.day) date.push(Number(source.accessed.day));
      item.accessed = { 'date-parts': [date] };
    }
    if (Array.isArray(source.editor) && source.editor.length) {
      item.editor = source.editor.filter(person => person.family).map(person => ({
        family: person.family,
        ...(person.given ? { given: person.given } : {})
      }));
    }
    if (source.container_title) item['container-title'] = source.container_title;
    if (source.edition) item.edition = String(source.edition);
    if (source.publisher) item.publisher = source.publisher;
    if (source.volume) item.volume = String(source.volume);
    if (source.issue) item.issue = String(source.issue);
    if (source.page) item.page = String(source.page);
    if (source.DOI) item.DOI = String(source.DOI).replace(/^https?:\/\/(dx\.)?doi\.org\//i, '');
    if (source.URL) item.URL = source.URL;
    return item;
  };

  const render = async () => {
    let sources;
    try { sources = JSON.parse(dataNode.textContent || '[]'); }
    catch { note('The source records could not be read. Please review the citation entries.', 'error'); return; }
    if (!Array.isArray(sources) || !sources.length) { note('No structured sources have been added yet.'); return; }
    const ids = new Set();
    for (const source of sources) {
      if (!source.id || ids.has(source.id)) { note('Citation keys must be present and unique. Please correct the source records.', 'error'); return; }
      ids.add(source.id);
    }
    if (!window.CSL || !window.CSL.Engine) { note('APA formatting could not load. Check the connection and reload this article.', 'error'); return; }

    try {
      const [styleResponse, localeResponse] = await Promise.all([
        fetch(dataNode.dataset.style),
        fetch(dataNode.dataset.locale)
      ]);
      if (!styleResponse.ok || !localeResponse.ok) throw new Error('Citation style files unavailable');
      const [style, locale] = await Promise.all([styleResponse.text(), localeResponse.text()]);
      const items = Object.fromEntries(sources.map(source => [source.id, toCslItem(source)]));
      const sys = {
        retrieveLocale: () => locale,
        retrieveItem: id => items[id]
      };
      const engine = new window.CSL.Engine(sys, style, 'en-US');
      engine.setOutputFormat('html');
      const proseRoot = document.querySelector('.article-body .prose');
      const citedIds = new Set();
      for (const match of (proseRoot?.textContent || '').matchAll(/\[@([^\]]+)\]/g)) {
        for (const part of match[1].split(/\s*;\s*/)) {
          const key = part.trim().replace(/^@/, '').match(/^([a-zA-Z0-9_-]+)/);
          if (key && items[key[1]]) citedIds.add(key[1]);
        }
      }
      engine.updateItems([...citedIds]);

      const textNodes = [];
      const walker = document.createTreeWalker(proseRoot, NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
          if (!node.nodeValue || !node.nodeValue.includes('[@')) return NodeFilter.FILTER_REJECT;
          const parent = node.parentElement;
          if (parent && parent.closest('a, code, pre, script, style, .citation-rendered')) return NodeFilter.FILTER_REJECT;
          return NodeFilter.FILTER_ACCEPT;
        }
      });
      while (walker.nextNode()) textNodes.push(walker.currentNode);

      const citationHistory = [];
      let citationIndex = 0;
      for (const node of textNodes) {
        const value = node.nodeValue;
        const pattern = /\[\@([^\]]+)\]/g;
        if (!pattern.test(value)) continue;
        pattern.lastIndex = 0;
        const fragment = document.createDocumentFragment();
        let last = 0;
        let match;
        while ((match = pattern.exec(value)) !== null) {
          fragment.append(document.createTextNode(value.slice(last, match.index)));
          const token = match[1].trim();
          const parts = token.split(/\s*;\s*/);
          const citationItems = [];
          let invalid = false;
          for (const part of parts) {
            const parsed = part.trim().replace(/^@/, '').match(/^([a-zA-Z0-9_-]+)(?:,\s*(p{1,2}\.?|chapter|para\.?|section)\s*([\w–-]+))?$/i);
            if (!parsed || !items[parsed[1]]) { invalid = true; break; }
            const citationItem = { id: parsed[1] };
            if (parsed[3]) {
              citationItem.locator = parsed[3];
              citationItem.label = /^p/i.test(parsed[2]) ? 'page' : parsed[2].toLowerCase().replace(/\.?$/, '');
            }
            citationItems.push(citationItem);
          }
          if (invalid) {
            const unresolved = document.createElement('span');
            unresolved.className = 'citation-unresolved';
            unresolved.textContent = '[Unresolved citation: ' + token + ']';
            fragment.append(unresolved);
          } else {
            const citationID = 'thp-citation-' + (++citationIndex);
            const citation = { citationID, citationItems, properties: { noteIndex: 0 } };
            const result = engine.processCitationCluster(citation, citationHistory, []);
            const updates = result && result[1] ? result[1] : [];
            const rendered = updates.find(update => update[2] === citationID);
            const span = document.createElement('span');
            span.className = 'citation-rendered';
            span.innerHTML = rendered ? rendered[1] : '';
            fragment.append(span);
            citationHistory.push([citationID, 0]);
          }
          last = match.index + match[0].length;
        }
        fragment.append(document.createTextNode(value.slice(last)));
        node.parentNode.replaceChild(fragment, node);
      }

      if (!citedIds.size) { note('No valid in-text citations were found. Check the citation keys; only cited sources appear in the reference list.', 'error'); return; }
      const result = engine.makeBibliography();
      if (!result || !result[1]) { note('The reference list could not be generated from the supplied records.', 'error'); return; }
      bibliography.innerHTML = result[1].join('');
      bibliography.querySelectorAll('a').forEach(link => { link.rel = 'noopener noreferrer'; });
    } catch (error) {
      note('APA 7 formatting is temporarily unavailable. Please reload the article or contact the editor if the problem continues.', 'error');
    }
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render, { once: true });
  else render();
})();
