const mutants = [
  {
    geneSymbol: 'DA1',
    agi: 'AT1G19270',
    allele: 'da1-1',
    phenotype: 'Larger organs and seeds due to prolonged cell proliferation.',
    sizeFold: 1.8,
    confidence: 5,
    year: 2010,
    tairUrl: 'https://www.arabidopsis.org/servlets/TairObject?type=locus&name=AT1G19270'
  },
  {
    geneSymbol: 'EOD1/BB',
    agi: 'AT3G63530',
    allele: 'bb/eod1 loss-of-function',
    phenotype: 'Increased organ growth; strong enhancer with DA1 background.',
    sizeFold: 1.7,
    confidence: 4,
    year: 2013,
    tairUrl: 'https://www.arabidopsis.org/servlets/TairObject?type=locus&name=AT3G63530'
  },
  {
    geneSymbol: 'ARF2',
    agi: 'AT5G62000',
    allele: 'arf2',
    phenotype: 'Larger seeds and organs from delayed maturation and extended growth.',
    sizeFold: 1.6,
    confidence: 5,
    year: 2005,
    tairUrl: 'https://www.arabidopsis.org/servlets/TairObject?type=locus&name=AT5G62000'
  },
  {
    geneSymbol: 'AP2',
    agi: 'AT4G36920',
    allele: 'ap2',
    phenotype: 'Significantly larger seeds with altered developmental timing.',
    sizeFold: 1.6,
    confidence: 4,
    year: 1994,
    tairUrl: 'https://www.arabidopsis.org/servlets/TairObject?type=locus&name=AT4G36920'
  },
  {
    geneSymbol: 'KLU/CYP78A5',
    agi: 'AT1G13710',
    allele: 'klu gain-of-function contexts',
    phenotype: 'Promotes organ overgrowth by non-cell-autonomous growth signaling.',
    sizeFold: 1.5,
    confidence: 4,
    year: 2004,
    tairUrl: 'https://www.arabidopsis.org/servlets/TairObject?type=locus&name=AT1G13710'
  },
  {
    geneSymbol: 'JAW (MIR319A pathway)',
    agi: 'AT4G23713',
    allele: 'jaw-D',
    phenotype: 'Large, crinkled leaves associated with prolonged leaf growth.',
    sizeFold: 1.5,
    confidence: 3,
    year: 2003,
    tairUrl: 'https://www.arabidopsis.org/servlets/TairObject?type=locus&name=AT4G23713'
  },
  {
    geneSymbol: 'AN3/GIF1',
    agi: 'AT5G28640',
    allele: 'AN3 overexpression',
    phenotype: 'Enhanced cell proliferation and enlarged leaf blades.',
    sizeFold: 1.4,
    confidence: 3,
    year: 2004,
    tairUrl: 'https://www.arabidopsis.org/servlets/TairObject?type=locus&name=AT5G28640'
  },
  {
    geneSymbol: 'TOR',
    agi: 'AT1G50030',
    allele: 'TOR activation backgrounds',
    phenotype: 'Increased biomass and growth rate in constitutively active contexts.',
    sizeFold: 1.4,
    confidence: 3,
    year: 2017,
    tairUrl: 'https://www.arabidopsis.org/servlets/TairObject?type=locus&name=AT1G50030'
  },
  {
    geneSymbol: 'BRI1',
    agi: 'AT4G39400',
    allele: 'BR signaling hypermorph backgrounds',
    phenotype: 'Enhanced brassinosteroid signaling yields larger organs and elongation.',
    sizeFold: 1.3,
    confidence: 4,
    year: 1997,
    tairUrl: 'https://www.arabidopsis.org/servlets/TairObject?type=locus&name=AT4G39400'
  },
  {
    geneSymbol: 'GRF5',
    agi: 'AT3G13960',
    allele: 'GRF5 overexpression',
    phenotype: 'Increased leaf size and chloroplast-rich expanded tissue.',
    sizeFold: 1.3,
    confidence: 3,
    year: 2006,
    tairUrl: 'https://www.arabidopsis.org/servlets/TairObject?type=locus&name=AT3G13960'
  }
];

const list = document.querySelector('#mutant-list');
const selector = document.querySelector('#metric');
const template = document.querySelector('#mutant-template');

function sortMutants(metric) {
  return [...mutants].sort((a, b) => {
    if (metric === 'year') return b.year - a.year;
    return b[metric] - a[metric];
  });
}

function render(metric = 'sizeFold') {
  list.innerHTML = '';
  const sorted = sortMutants(metric);

  sorted.forEach((item, idx) => {
    const node = template.content.cloneNode(true);
    node.querySelector('.rank').textContent = `#${idx + 1}`;
    node.querySelector('.name').textContent = `${item.geneSymbol} (${item.allele})`;
    node.querySelector('.fold').textContent = `${item.sizeFold.toFixed(1)}× size`;
    node.querySelector('.gene').textContent = `AGI: ${item.agi}`;
    node.querySelector('.summary').textContent = item.phenotype;
    node.querySelector('.confidence').textContent = `Confidence: ${item.confidence}/5`;
    node.querySelector('.year').textContent = `Key report: ${item.year}`;

    const tairLink = node.querySelector('.tair');
    tairLink.href = item.tairUrl;

    list.appendChild(node);
  });
}

selector.addEventListener('change', (event) => {
  render(event.target.value);
});

render();
