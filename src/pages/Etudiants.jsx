
import { useContext, useState } from "react";
import { StudentContext } from "../context/StudentContext";
import StudentCard from "../components/StudentCard";

function Etudiants() {
  const { etudiants, setEtudiants } = useContext(StudentContext);
  const [recherche, setRecherche] = useState("");

  function supprimerEtudiant(id) {
    setEtudiants(
      etudiants.filter((etudiant) => etudiant.id !== id)
    );
  }

  const etudiantsFiltres = etudiants.filter((etudiant) => {
    const texte = recherche.toLowerCase();

    return (
      etudiant.prenom.toLowerCase().includes(texte) ||
      etudiant.nom.toLowerCase().includes(texte) ||
      etudiant.filiere.toLowerCase().includes(texte)
    );
  });

  return (
    <section>
      <h1>Gestion des étudiants</h1>

      <input
        type="text"
        placeholder="Rechercher un étudiant..."
        value={recherche}
        onChange={(e) => setRecherche(e.target.value)}
      />

      {etudiantsFiltres.length === 0 ? (
        <p>Aucun étudiant trouvé.</p>
      ) : (
        etudiantsFiltres.map((etudiant) => (
          <StudentCard
            key={etudiant.id}
            etudiant={etudiant}
            onSupprimer={supprimerEtudiant}
          />
        ))
      )}
    </section>
  );
}

export default Etudiants;
