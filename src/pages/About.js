export default function About() {
  return (
    <div className="page about">
      <h1 className="page-title">À propos</h1>
      <p>
        CinéSearch est une application React qui permet de rechercher des films
        et de consulter leur fiche complète : synopsis, acteurs, genre et note IMDB.
      </p>
      <p>Les données viennent de l'API OMDb. L'application utilise :</p>
      <ul>
        <li>React et Vite pour l'interface</li>
        <li>React Router pour la navigation entre les pages</li>
        <li>L'API OMDb pour les données des films</li>
      </ul>
    </div>
  );
}
