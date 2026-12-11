
import { useState } from "react";
import { Link } from "react-router-dom";

function StudentCard({ etudiant, onSupprimer }) {
  const [coordonneesVisibles, setCoordonneesVisibles] =
    useState(false);

  return (
    <div className="fiche">
      <h2>Fiche étudiant</h2>

      <p>Prénom : {etudiant.prenom}</p>
      <p>Nom : {etudiant.nom}</p>
      <p>Filière : {etudiant.filiere}</p>
      <p>Année : {etudiant.annee}</p>

      {coordonneesVisibles && (
        <>
          <p>Email : {etudiant.email}</p>
          <p>Téléphone : {etudiant.telephone}</p>
          <p>Ville : {etudiant.ville}</p>
        </>
      )}

      <button
        onClick={() =>
          setCoordonneesVisibles(!coordonneesVisibles)
        }
      >
        {coordonneesVisibles
          ? "Masquer les coordonnées"
          : "Afficher les coordonnées"}
      </button>

      <button onClick={() => onSupprimer(etudiant.id)}>
        Supprimer
      </button>

      <Link to={`/etudiants/${etudiant.id}`}>
        Voir les détails
      </Link>
    </div>
  );
}

export default StudentCard;
