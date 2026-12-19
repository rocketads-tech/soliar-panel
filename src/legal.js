import './style.css';

document.querySelectorAll('.legal-body').forEach((body) => {
  body.querySelectorAll('h2').forEach((h) => {
    h.classList.add(
      'legal-body__h',
      'mt-8',
      'text-[20px]',
      'font-bold',
      'leading-snug',
      'text-heading',
      'first:mt-0',
    );
  });
  body.querySelectorAll('p').forEach((p) => {
    p.classList.add('legal-body__p', 'mt-4', 'text-[15px]', 'leading-[1.75]', 'text-ink');
  });
  body.querySelectorAll('ul').forEach((ul) => {
    ul.classList.add(
      'legal-body__ul',
      'mt-4',
      'list-disc',
      'space-y-2',
      'pl-6',
      'text-[15px]',
      'leading-[1.7]',
      'text-ink',
    );
  });
  body.querySelectorAll('a').forEach((a) => {
    a.classList.add('legal-body__a', 'text-brand-600', 'transition', 'hover:text-brand-700');
  });
});
