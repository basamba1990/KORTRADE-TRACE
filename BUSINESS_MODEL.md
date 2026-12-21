# KORTRADE-TRACE — modèle d’affaires

**Phase 8 — monétisation SaaS et opérations commerciales**
**État : proposition documentaire; aucune fonctionnalité de monétisation n’est implémentée dans le dépôt audité.**

## Résumé

KORTRADE-TRACE est envisagé comme un service numérique et opérationnel de traçabilité des relations B2B internationales. Le produit peut réunir découverte et qualification d’entreprises, intelligence de marché, gestion des opportunités, suivi des introductions autorisées, documents commerciaux et suivi d’engagements. Ce positionnement doit être validé par entretiens : le dépôt ne comprend pas d’application, de clients, de transactions ni de données prouvant une demande ou une volonté de payer.

Le modèle recommandé est hybride : un niveau gratuit de découverte, des abonnements donnant accès à des outils et quotas configurables, des services ponctuels tarifés sur proposition, des contrats entreprise, et des commissions seulement lorsqu’un accord écrit en définit l’assiette et le fait générateur. Une mise en relation, à elle seule, ne constitue jamais une commission acquise.

## Segments et besoins à tester

| Segment | Problème / valeur à tester | Offre candidate | Mesure de valeur |
|---|---|---|---|
| Fabricants internationaux | Trouver des distributeurs ou acheteurs qualifiés dans un nouveau marché | Veille et qualification, dossier d’opportunité, introduction autorisée | Temps de qualification, taux de réponses vérifiables |
| Exportateurs | Identifier des marchés, exigences et partenaires | Rapport ciblé, suivi d’opportunités, accompagnement export | Décisions prises, étapes commerciales documentées |
| Importateurs et distributeurs | Sourcer des fabricants, comparer des offres et valider des fournisseurs | Recherche fournisseur, vérification documentaire, pipeline d’achat | Dossiers complets, devis comparables |
| Représentants commerciaux | Organiser le portefeuille, le mandat et le reporting | Espace de suivi, mandat documenté, compte rendu d’activité | Opportunités actives, respect du mandat |
| Organisations de développement commercial | Outiller programmes, cohortes et missions sectorielles | Licence d’équipe, rapports agrégés, accompagnement de programme | Organisations servies et livrables approuvés |
| Entreprises / grands comptes | Gouvernance, intégration, accès et contrôle adaptés | Offre négociée, API, rôles, support et exigences de service convenues | Adoption, conformité aux engagements contractuels |

Ces lignes ne sont ni des clients identifiés ni des engagements de prestation. Les données personnelles ou confidentielles ne doivent être partagées qu’avec autorisation et base juridique appropriée.

## Sources de revenus proposées

1. **Abonnements mensuels ou annuels** : accès logiciel, fonctions et quotas définis dans un catalogue d’entitlements. Le paiement annuel peut être testé comme modalité de facturation, non comme réduction prédéterminée.
2. **Rapports d’intelligence commerciale** : commande ponctuelle, portée, sources, date d’observation et limites explicitement décrites.
3. **Vérification d’entreprise** : service borné par les registres et pièces effectivement consultables; ne pas promettre une garantie de solvabilité, d’identité ou de conformité que les sources ne permettent pas.
4. **Représentation commerciale** : uniquement sous mandat écrit précisant territoire, durée, exclusivité éventuelle, pouvoirs, obligations, conflits d’intérêts et rémunération.
5. **Introduction qualifiée** : honoraires fixes possibles pour la recherche ou l’organisation d’une introduction; commission éventuelle uniquement selon accord spécifique, preuve de consentement et événement défini par contrat.
6. **Entreprise et API** : contrat de service pour volume, accès, intégration, support et exigences de disponibilité explicitement convenus. Aucun SLA implicite.

## Plans de départ

Les identifiants requis sont `FREE`, `PRO`, `BUSINESS`, `ENTERPRISE`. Ils ne désignent pas encore des offres vendues. Le modèle de prix, les devises, périodes, plafonds et fonctions doivent être administrables, datés et publiés sans prix codé en dur. Voir `PRICING_STRATEGY.md` et `SUBSCRIPTION_ARCHITECTURE.md`.

| Plan | Positionnement à tester | Exemples de limites configurables |
|---|---|---|
| `FREE` | Découverte et activation | Quota de profils, fonctionnalités de base, absence d’API payante |
| `PRO` | Usage individuel récurrent | Quotas supérieurs, suivi et rapports standards |
| `BUSINESS` | Petite équipe / opérateur commercial | Membres, rôles, espaces de travail, exports contrôlés |
| `ENTERPRISE` | Programme ou grand compte | Accès API, configuration dédiée, support et conditions contractuelles |

## Gouvernance commerciale

Tout devis/service doit identifier le payeur, le bénéficiaire, la portée, les exclusions, les jalons, la devise, les taxes applicables, la politique d’annulation/remboursement et les preuves de réalisation. Les commissions doivent décrire les parties, le prospect concerné, la durée de protection, la formule, l’événement déclencheur, les exclusions, le traitement des paiements partiels et la date d’exigibilité. Faire revoir mandats et contrats par un professionnel qualifié localement et, si nécessaire, dans chaque juridiction concernée.

## Validation et état

La première validation est une recherche utilisateur, non un lancement commercial : entretiens consentis, problèmes prioritaires, processus d’achat, personnes responsables du budget, alternatives utilisées, sensibilité à l’offre, puis propositions réelles à des participants qui y consentent. Enregistrer les réponses sans les transformer en ventes. Le dépôt courant contient des documents de stratégie, mais aucune application de facturation, de paiement, de gestion de compte ou d’analyse des revenus. État global : **NON IMPLÉMENTÉ / NON VALIDÉ**.
