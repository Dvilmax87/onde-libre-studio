import { useEffect, useRef } from 'react';

// Fenêtre modale native : focus dedans, Échap ferme, fond inerte, focus rendu à la fermeture (RGAA 7.1, 12.8)
export function useModale(onFermer: () => void) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const avant = document.activeElement as HTMLElement | null;
    ref.current?.showModal();
    ref.current?.querySelectorAll('label').forEach(l => {
      if (l.textContent?.trim().endsWith('*')) document.getElementById(l.htmlFor)?.setAttribute('aria-required', 'true');
    });
    return () => avant?.focus();
  }, []);
  // Champ en erreur relié au message (RGAA 11.10)
  const invalide = (id: string | null) => {
    ref.current?.querySelectorAll('[aria-invalid]').forEach(e => { e.removeAttribute('aria-invalid'); e.removeAttribute('aria-describedby'); });
    const champ = id ? document.getElementById(id) : null;
    champ?.setAttribute('aria-invalid', 'true');
    champ?.setAttribute('aria-describedby', 'err-modale');
    champ?.focus();
  };
  return { ref, invalide, onCancel: (e: { preventDefault: () => void }) => { e.preventDefault(); onFermer(); } };
}

// Détail plein écran (tablette, mobile) : le reste de la page devient inerte, Échap ferme
export function useDetailPleinEcran(ouvert: boolean, setOuvert: (v: boolean) => void) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!ouvert || !el || !matchMedia('(max-width: 1100px)').matches) return;
    const inertes: Element[] = [];
    for (let n: Element = el; n.parentElement && n !== document.body; n = n.parentElement)
      for (const s of n.parentElement.children) if (s !== n && !s.hasAttribute('inert')) { s.setAttribute('inert', ''); inertes.push(s); }
    const avant = document.activeElement as HTMLElement | null;
    el.querySelector<HTMLElement>('.retour')?.focus();
    const echap = (e: KeyboardEvent) => { if (e.key === 'Escape') setOuvert(false); };
    addEventListener('keydown', echap);
    return () => { inertes.forEach(s => s.removeAttribute('inert')); removeEventListener('keydown', echap); avant?.focus(); };
  }, [ouvert, setOuvert]);
  return ref;
}
