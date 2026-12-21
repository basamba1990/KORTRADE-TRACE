# Workflow du pilote KORTRADE-TRACE

## Statut d’exécution

Le workflow métier ci-dessous est un protocole de test, pas un flux déjà implémenté. Le dépôt fourni ne contient pas de code applicatif à exécuter; aucune entreprise ne peut aujourd’hui s’y enregistrer, soumettre un document ou obtenir un matching. Le pilote logiciel reste **BLOCKED** jusqu’à restauration et déploiement d’une version de l’application. Les tests de marché peuvent être conduits séparément avec consentement, documentation attribuée et outils temporaires explicitement acceptés par le propriétaire.

## Parcours proposé avec données réelles autorisées

| Étape | Action et preuve requise | État attendu / règle |
|---|---|---|
| 1. Consentement et identité | Obtenir l’accord pour prise de contact et traitement des données; confirmer raison sociale et source | IDENTIFIED jusqu’à preuve d’identité; ne pas aspirer ni publier de données privées |
| 2. Fiche fournisseur | Enregistrer entité, pays, gamme, canaux officiels et documents transmis | DOCUMENTED seulement pour les faits soutenus par une source; fichiers privés visibles uniquement aux rôles autorisés |
| 3. Fiche acheteur | Recueillir besoin, usage, spécifications et autorisation de partage | DOCUMENTED; distinguer déclaration directe d’une preuve externe |
| 4. Exigences produit | Capturer matière, dimensions/grade, usage, normes, quantité indicative donnée par l’acheteur, lieu et délai | Champs manquants restent UNKNOWN, jamais transformés en « non » |
| 5. Revue conformité | Identifier HS code éventuel, normes ASN, DIPA/DPI et pièces requises selon produit auprès des parties compétentes | REVIEW_REQUIRED; aucun avis de dédouanement automatisé |
| 6. Qualification | Afficher séparément identité, pertinence, preuve de capacité, validité de contact et lacunes | QUALIFIED uniquement après revue humaine documentée; score non assimilé à probabilité de vente |
| 7. Matching explicable | Comparer une exigence avec les attributs sourcés du fournisseur | Sortie : critères concordants, écarts, inconnues, conflits, références de preuve et explication |
| 8. Introduction | Partager un profil minimum après consentement des deux parties et accord du propriétaire | INTRODUCTION_AUTHORIZED; enregistrer date, initiateur, destinataires, consentement et version partagée |
| 9. Suivi | Noter rendez-vous, demande de devis, négociation, pause ou refus avec date et auteur | Statut fondé sur événement; un silence ne vaut ni refus ni intérêt |
| 10. Rapport de traçabilité | Générer chronologie, preuves, décisions et inconnues sans donnée non autorisée | Vérification manuelle avant partage; anonymiser si requis |
| 11. Résultat commercial | Enregistrer contrat/commande/paiement uniquement sur preuve et avec autorisation | Aucun succès commercial déclaré par inférence |

## Test d’acceptation requis sur une version réelle

Le futur test devra démontrer : création d’organisation et compte autorisés; séparation de deux organisations de test; ajout de pièces et refus d’accès non autorisé; visibilité de la date, source et état de vérification; saisie d’une exigence d’acheteur; matching déterministe avec explication et champs inconnus; journal inviolable ou contrôlé d’une introduction autorisée; suivi d’événements; rapport relu avant export. Les données de test doivent être synthétiques, clairement marquées et isolées des prospects réels.

Aucun de ces tests n’a été exécuté sur une application dans la version du dépôt consultée. Cette matrice devient une suite à implémenter ou à appliquer lorsque le code source et un environnement de test sont disponibles.

## Références

[1]: https://www.trade.gov/country-commercial-guides/senegal-standards-trade "Senegal - Standards for Trade, U.S. International Trade Administration, 30 mars 2026"
[2]: https://apps.fas.usda.gov/newgainapi/api/Report/DownloadReportByFileName?fileName=FAIRS%20Country%20Report%20Annual_Dakar_Senegal_SG2025-0005.pdf "Senegal FAIRS Country Report Annual, USDA FAS, 24 avril 2025"
[3]: https://www.douanes.sn/ "Direction générale des Douanes du Sénégal"
[4]: https://tfadatabase.org/information-for-traders/operation-of-the-single-window "Operation of the Single Window, WTO Trade Facilitation Agreement Database"
