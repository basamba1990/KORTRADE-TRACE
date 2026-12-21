# Guide administrateur KORTRADE-TRACE

## État du dépôt

Le dépôt audité ne contient pas de code applicatif, base de données, configuration d’hébergement, pipeline de livraison, fournisseur d’identité, stockage documentaire, journaux ou mécanisme de sauvegarde. Aucune opération d’administration de KORTRADE-TRACE ne peut être effectuée à partir de ce dépôt.

## Opérations non définies

- Création et désactivation de comptes.
- Attribution des rôles et gestion des organisations.
- Paramétrage des locataires et politiques d’accès.
- Gestion des documents et de leur rétention.
- Examen des résultats de vérification et des sorties IA.
- Sauvegarde, restauration, rotation de secrets et réponse aux incidents.
- Déploiement, rollback, surveillance et alertes.

## Mesures requises avant exploitation

Ne déployez pas une application sur la base de ces seuls fichiers. Après restauration du code source, documenter chaque procédure ci-dessus, définir les rôles et approbations, configurer les secrets hors Git, tester les restaurations et établir un runbook d’incident. Valider les opérations sur un environnement non productif avant d’activer des utilisateurs ou des données réelles.
