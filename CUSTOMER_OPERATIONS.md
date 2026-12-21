# KORTRADE-TRACE — opérations clients et documents commerciaux

**État : processus recommandé, non implémenté dans une application.** Le dépôt est essentiellement documentaire; les rôles, écran client, boîte support et automatismes ci-dessous restent à construire et tester.

## Parcours client cible

1. **Prospection et consentement** : identifier la source du contact, la finalité, les autorisations, préférences de communication et restrictions de partage. Ne pas importer des listes de contacts à usage non autorisé.
2. **Onboarding** : créer un compte/organisation avec pays, segment, activité, administrateur et coordonnées nécessaires. Valider l’identité et l’autorité du représentant selon le risque et les obligations applicables; minimiser les pièces collectées et contrôler leur accès.
3. **Profil et vérification** : préciser ce qui est déclaré par le client, ce qui a été contrôlé, la date, la source et les limites. Une vérification documentaire n’est pas une certification de solvabilité ni un avis juridique.
4. **Choix de l’offre** : afficher les fonctions, limites, prix configuré, devise, période, renouvellement, taxes et conditions. Recueillir l’acceptation explicite de la version de l’offre.
5. **Paiement ou facture** : démarrer checkout d’un provider activé ou émettre une facture avec date d’échéance. Aucun droit payant activé sur simple clic, capture d’écran ou retour navigateur.
6. **Service et historique** : enregistrer demandes, consentements, propositions, livrables, introductions, échanges et événements d’accès dans un historique daté, attribué et limité aux personnes habilitées.
7. **Support** : numéro de ticket, catégorie, priorité, responsable, état, dernière réponse et résolution; éviter l’envoi de secrets, données de carte ou documents sensibles dans les commentaires.
8. **Renouvellement / résiliation** : rappeler la date et le montant de la version configurée avec délai défini par politique validée; offrir les actions de gestion prévues au contrat; journaliser demande, date de prise d’effet et confirmation.

## Modèle de statuts opérationnels

Compte : `INVITED`, `ACTIVE`, `RESTRICTED`, `SUSPENDED`, `CLOSED`, avec motif, décisionnaire et horodatage. Abonnement : utiliser les états définis dans `SUBSCRIPTION_ARCHITECTURE.md`. Facture : brouillon, émise, échéance dépassée, rapprochée, annulée/ajustée selon procédure comptable. Les statuts commerciaux et financiers ne se substituent pas les uns aux autres. Suspension de compte ne doit pas effacer le dossier, les factures ni les preuves requises.

## Rappels et suivi

Rappels de renouvellement et d’échéance doivent provenir de dates et conditions enregistrées, être dédupliqués, journaliser l’envoi et respecter préférences et règles anti-spam. Prévoir échec de remise, adresse erronée, absence de consentement ou ticket en cours. Un rappel n’est ni une facture ni une confirmation de renouvellement. Tant que l’outil n’existe pas, maintenir un registre opérationnel contrôlé par personnes autorisées et ne promettre aucun automatisme.

## Modèles documentaires à configurer

| Document | Éléments minimums | Contrôle avant émission |
|---|---|---|
| Proposition de service | Parties, problème compris, portée, livrables, sources/hypothèses, jalons, prix/devise/taxes, exclusions, validité et acceptation | Relecture commerciale et juridique selon le cas |
| Mandat commercial | Mandant/mandataire, pouvoirs, produits/territoires, prospects, durée, exclusivité, diligence, conflits, rémunération, résiliation et droit applicable | Professionnel qualifié dans les juridictions pertinentes |
| Contrat de service | Objet, obligations, données, confidentialité, propriété intellectuelle, prix, factures, paiement, remboursement/annulation, responsabilité, résiliation et différends | Revue juridique avant emploi contractuel |
| Facture | Identité fiscale correcte, numéro, date, lignes, devise, taxes, échéance et moyens de paiement | Comptable/conseil fiscal; exigences locales à confirmer |
| Relevé de commission | Accord de référence, parties, événement déclencheur, base, formule, exclusions, période, ajustements et preuve | Vérification indépendante de l’accord et des calculs |
| Rapport d’intelligence | Question, période, méthode, sources, date de consultation, faits vs hypothèses, lacunes et limites | Validation factuelle, droits sur les sources et revue humaine |

**Avertissement** : ces structures sont des listes de contrôle, pas des contrats prêts à signer. Tous modèles de propositions, mandats, contrats de service, factures, relevés de commission et rapports doivent être relus par des professionnels qualifiés avant usage contractuel ou fiscal. Ne pas promettre une exclusivité, une introduction, une vente ou une commission sans accord et preuves correspondants.

## Confidentialité et sécurité opérationnelle

Appliquer le moindre privilège, MFA pour les rôles administratifs, séparation des rôles de création et d’approbation de paiements manuels, stockage privé des documents, liens temporaires si téléchargement, politique de conservation/suppression et journal d’accès. Contrôler les exports et masquer les données non nécessaires. Les pièces d’identité, contrats et justificatifs ne doivent pas être déposés dans des espaces publics ou dans les logs. Établir procédure de réponse aux demandes de droits, incidents et demandes d’accès avant de collecter des données réelles.

## Matrice de responsabilités cible

| Action | Opérations | Finance | Admin système |
|---|---|---|---|
| Qualifier client, service et consentement | Responsable | Consulté | — |
| Émettre facture et vérifier le relevé | Consulté | Responsable / approbateur | — |
| Créer droits/plan et changer configuration | — | Consulté | Responsable avec journal d’audit |
| Remboursement / commission | Prépare justificatifs | Approuve selon seuil/politique | Exécute seulement si autorisé |
| Support et statut compte | Responsable | Consulté si facture | Applique suspension technique tracée |

Ne pas accorder à une seule personne des droits permettant de créer une commission, marquer celle-ci acquise et déclencher son paiement sans contrôles adaptés.

## Limite démontrée

Aucune interface d’onboarding, de support, de compte, de renouvellement ou de documents n’a pu être testée. Les parcours sont une conception opérationnelle proposée pour une future implémentation, pas un guide d’utilisation d’un logiciel existant.
