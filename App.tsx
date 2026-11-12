
import { FlatList, StyleSheet, Text, View } from 'react-native';

const evenements = [
  { id: "E01", titre: "Atelier React", categorie: "Atelier", salle: "Salle numérique", capacite: 25, inscrits: 25 },
  { id: "E02", titre: "Conférence IA", categorie: "Conférence", salle: "Amphi 1", capacite: 70, inscrits: 52 },
  { id: "E03", titre: "Sécurité mobile", categorie: "Atelier", salle: "Salle 2", capacite: 20, inscrits: 17 },
  { id: "E04", titre: "Design UI", categorie: "Atelier", salle: "Salle 3", capacite: 18, inscrits: 9 },
  { id: "E05", titre: "Forum projets", categorie: "Rencontre", salle: "Hall principal", capacite: 50, inscrits: 49 },
  { id: "E06", titre: "Découverte Git", categorie: "Atelier", salle: "Salle 4", capacite: 24, inscrits: 24 },
];

type evenement = {
  id: string;
  titre: string;
  categorie: string;
  salle: string;
  capacite: number;
  inscrits: number;
};

function placeRestant(e: evenement) {
  if (e.capacite - e.inscrits > 0) {
    return e.capacite - e.inscrits;
  } else {
    return 0;
  }
}

function statutsevenement(e: evenement) {
  let r = placeRestant(e);

  if (r === 0) {
    return "Complet";
  } else if (r <= 3) {
    return "Presque complet";
  } else {
    return "Ouvert";
  }
}

function total(evenements: evenement[]) {
  return evenements.length;
}

function nombreEvenementComplet(evenements: evenement[]) {
  return evenements.filter(
    e => placeRestant(e) === 0
  ).length;
}

const place = evenements.filter(
  e => placeRestant(e) > 0
).length;

const totalPlaces = evenements.reduce(
  (somme, e) => somme + placeRestant(e), 0
);

const ateliersDisponibles = evenements.filter(
  e => e.categorie === "Atelier" && placeRestant(e) > 0
);

type badgepros = {
  statut: string;
};

function BadgeEtat({ statut }: badgepros) {
  let couleur = styles.badgeouvert;

  if (statut === "Complet") {
    couleur = styles.complet;
  } else if (statut === "Presque complet") {
    couleur = styles.presque;
  }

  return (
    <View style={[styles.badge, couleur]}>
      <Text style={styles.Textbadge}>{statut}</Text>
    </View>
  );
}

type CarteProps = {
  e: evenement;
};

function CarteEvenement({ e }: CarteProps) {
  return (
    <View style={styles.carte}>
      <Text style={styles.titre}>{e.titre}</Text>
      <Text style={styles.capacite}>{e.salle}</Text>

      <View style={styles.ligne}>
        <Text style={styles.places}>
          {placeRestant(e)} places libres
        </Text>

        <BadgeEtat statut={statutsevenement(e)} />
      </View>
    </View>
  );
}

type BlocProps = {
  libelle: string;
  nombre: number;
};

function BlocStatistique({ libelle, nombre }: BlocProps) {
  return (
    <View style={styles.bloc}>
      <Text style={styles.libelle}>{libelle}</Text>
      <Text style={styles.nombre}>{nombre}</Text>
    </View>
  );
}

const mode = "ateliers";
const evenementFiltrer = evenements.filter(
  e =>
    mode === "tous" || (mode === "ateliers" && e.categorie === "Atelier" && placeRestant(e) > 0 ) );
   export default function App() {
  return (
    <View style={styles.page}>
      <Text style={styles.header}>CampusAgenda</Text>
      <Text style={styles.sousTitre}>Événements du campus</Text>

      <View style={styles.statistiques}>
        <BlocStatistique libelle="Événements" nombre={total(evenements)}/>
        <BlocStatistique libelle="Places restantes" nombre={totalPlaces}/>
      </View>

      <FlatList
        data={evenementFiltrer}
        keyExtractor={(e) => e.id}
        renderItem={({ item }) => (<CarteEvenement e={item} />)}
        ListEmptyComponent={
          <Text style={styles.messageVide}> Aucun événement à afficher. </Text> } />
    </View>
  );
}


const styles = StyleSheet.create({
  page: {flex: 1,paddingTop: 55,paddingHorizontal: 20,backgroundColor: "#F2F7FD",},
header: {fontSize: 28,fontWeight: "bold",color: "#174A7E", },
sousTitre: {fontSize: 18,color: "#555",marginBottom: 20,marginTop: 5,},
statistiques: {flexDirection: "row",justifyContent: "space-between",marginBottom: 15,},
 bloc: {padding: 12,backgroundColor: "#DCEBFA",borderRadius: 10,flex: 1,marginHorizontal: 4,},
libelle: {fontSize: 13,color: "#555",},
nombre: {fontSize: 20,fontWeight: "bold",color: "#174A7E",},
carte: {padding: 15,marginVertical: 8, backgroundColor: "white",borderRadius: 12,elevation: 2,},
titre: {fontSize: 18,fontWeight: "bold",color: "#222",},
 capacite: {fontSize: 14,color: "#777",marginTop: 5,},
ligne: { flexDirection: "row", justifyContent: "space-between",alignItems: "center",marginTop: 12,
  },
 places: {fontSize: 14,color: "#444", },
 badge: {padding: 8,borderRadius: 8,},
 Textbadge: {fontWeight: "bold",},
 badgeouvert: { backgroundColor: "lightgreen", },
 complet: {backgroundColor: "lightcoral", },
presque: {backgroundColor: "orange",},
 messageVide: {textAlign: "center",marginTop: 30,color: "#777",},
});
