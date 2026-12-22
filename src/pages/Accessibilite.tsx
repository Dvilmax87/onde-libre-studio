import { useEffect } from 'react';

export default function Accessibilite() {
  useEffect(() => { document.title = 'Accessibilité — Onde Libre Studio'; }, []);
  return (
    <main id="contenu" className="page-texte">
      <a href="/">← Retour à l’application</a>
      <h1>Déclaration d’accessibilité</h1>
      <p>Onde Libre Studio s’engage à rendre son application de pilotage accessible, conformément au référentiel général d’amélioration de l’accessibilité (RGAA) version 4.1.2.</p>

      <h2>État de conformité</h2>
      <p>L’application est <strong>partiellement conforme</strong> au RGAA 4.1.2, niveau AA visé.</p>

      <h2>Résultats de l’évaluation</h2>
      <p>Évaluation interne du 22 décembre 2026 : revue du code et parcours au clavier des 7 écrans. Les non-conformités relevées ont été corrigées : lien d’évitement, titre de chaque page, messages de statut, fenêtres de dialogue, erreurs de saisie reliées aux champs, focus visible, titres des tableaux, taille minimale du texte.</p>

      <h2>Limites connues</h2>
      <ul>
        <li>L’audit complet des 106 critères n’a pas encore été réalisé.</li>
        <li>L’application n’a pas encore été testée avec un lecteur d’écran (NVDA, VoiceOver).</li>
        <li>Les formes d’onde des cartes d’épisode sont décoratives et ne décrivent pas le contenu audio.</li>
      </ul>

      <h2>Environnement de test</h2>
      <p>Navigation au clavier sous Chrome, sur ordinateur, tablette (768 px) et téléphone (375 px). Technologies utilisées : HTML, CSS, JavaScript (React).</p>

      <h2>Retour d’information et contact</h2>
      <p>Si vous ne parvenez pas à accéder à un contenu ou à un service, contactez la Direction du studio pour être orienté vers une alternative accessible.</p>

      <h2>Voies de recours</h2>
      <p>Si vous constatez un défaut d’accessibilité qui vous empêche d’accéder à un contenu, que vous l’avez signalé et que vous n’avez pas obtenu de réponse satisfaisante, vous pouvez saisir le <a href="https://www.defenseurdesdroits.fr/" target="_blank" rel="noopener noreferrer">Défenseur des droits <span className="sr">(nouvelle fenêtre)</span><span aria-hidden="true">↗</span></a>.</p>
    </main>
  );
}
