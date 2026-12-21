# KORTRADE-TRACE — stratégie de prix et validation

**État : hypothèses à tester; aucun tarif validé, aucune vente constatée.**
**Principe : tous les prix et conditions sont configurables; aucun prix ne doit être codé en dur.**

## Principes de conception

Le prix doit refléter le résultat et le coût de service plutôt qu’une grille concurrentielle non vérifiée. Séparer l’accès logiciel récurrent des prestations humaines et des rémunérations conditionnelles. Afficher devise, périodicité, taxes, plafonds, conditions de dépassement, renouvellement, résiliation et remboursement avant commande. Les prix effectifs doivent être sélectionnés dans un catalogue administrable avec version et date d’effet; une facture conserve un instantané de la version acceptée.

Démarrer par le FCFA/XOF pour les opérations sénégalaises lorsque l’entité, le prestataire et le produit l’autorisent; proposer une devise étrangère uniquement après validation des exigences de règlement, conversion, fiscalité et comptabilité. Une conversion de devise est un montant calculé documenté, non une modification silencieuse de l’offre.

## Hypothèses de structure (pas des tarifs)

| Offre | Hypothèse de facturation | Hypothèse de valeur à valider |
|---|---|---|
| `FREE` | Gratuit, limites d’usage configurables | Réduire la friction d’essai et apprendre quels usages activent une demande |
| `PRO` | Mensuel ou annuel, par compte ou utilisateur | Outils autonomes pour un opérateur individuel |
| `BUSINESS` | Mensuel ou annuel, unité de facturation à tester (équipe, siège ou volume) | Collaboration et suivi partagés |
| `ENTERPRISE` | Devis négocié, facturation contractuelle | Configuration, volumes, API, gouvernance et support adaptés |
| Rapport / vérification | Prix ponctuel configuré par portée | Travail délimité, sources et niveau de recherche indiqués |
| Représentation | Forfait ou jalons négociés | Temps, territoire, durée et obligations précisées au mandat |
| Introduction | Frais de qualification possibles; commission seulement par contrat | La commission dépend d’un fait générateur documenté, jamais de la seule mise en relation |
| API | Inclus dans un plan ou facturé selon contrat et unités mesurables | Usage réel, support et besoins d’intégration |

Ne pas annoncer de montant avant collecte de coûts internes (heures, recherche, vérification, support, frais de paiement, fiscalité) et de retours clients. Aucun tarif de référence n’est établi par la documentation du dépôt.

## Expériences de prix

1. **Entretiens de problème (qualitatifs)** : interroger acheteurs, fabricants, distributeurs, représentants et organisations. Demander quels coûts ils supportent aujourd’hui, ce qui déclenche un achat et qui l’autorise. Éviter de commencer par un tarif suggéré.
2. **Test de packaging** : comparer des fiches `PRO` et `BUSINESS` qui varient sur une seule dimension (quotas, sièges, rapports ou collaboration), sans annoncer de caractéristiques non livrées. Mesurer la compréhension et la préférence.
3. **Test d’ancrage tarifaire déclaré** : après description de l’usage, demander fourchette acceptable, prix d’alerte et coût de l’inaction; consigner les réponses comme déclaratives, non comme ventes.
4. **Proposition réelle** : à un prospect qualifié et consentant, fournir une offre complète avec le montant configuré et les conditions. Mesurer acceptation, objection, délai de décision et statut de paiement réel. Aucun faux compteur, fausse rareté ou paiement simulé.
5. **Pilote à périmètre fixe** : tester un rapport, une vérification ou une mission de prospection avec livrables, calendrier, responsabilités et prix convenus. Ne pas facturer une prestation réglementée ou non autorisée.
6. **Test mensuel versus annuel** : comparer la préférence et la trésorerie; ne tester une remise que lorsqu’elle est définie par décision commerciale et intégrée au calcul de marge.

## Mesures et décisions

Suivre, par segment et par version d’offre : invitations, entretiens réalisés, propositions émises, conversion proposition→contrat, conversion contrat→paiement confirmé, durée de décision, motif de refus, panier moyen réellement encaissé, coût direct, marge brute estimée, demandes de remboursement, résiliation et renouvellement. Distinguer intention déclarée et comportement observé. Définir avant chaque test une population, fenêtre, unité de comparaison, critères d’arrêt et consentement. Ne pas agréger des segments distincts sans le signaler.

Une décision de prix nécessite un nombre suffisant d’observations pour le contexte et une revue des coûts et obligations; aucun seuil statistique n’est affirmé ici. Si les engagements sont uniquement verbaux ou si les transactions n’existent pas, le résultat est « intérêt déclaré », pas revenu.

## Contrôles et opérations

Chaque offre publiée a `plan_id`, nom, devise, montant, périodicité, état actif, période d’effet, liste de droits, quotas et conditions de renouvellement. Les prix sont lus depuis un catalogue versionné côté serveur. Les mises à jour n’altèrent pas les factures historiques; toute hausse pour un abonné exige notification et traitement conforme au contrat et au droit applicable. La tarification des prestataires de paiement est une charge distincte et variable selon moyens et conditions contractuelles (voir `PAYMENT_INTEGRATION_REPORT.md`).

## État réel du dépôt

Aucun catalogue, outil de test A/B, écran de tarification, calculateur de devis ou journal de conversion n’est implémenté. Les scénarios ci-dessus constituent un plan de validation, pas des résultats de recherche commerciale. Toute facture ou proposition contractuelle doit utiliser des modèles relus par des professionnels qualifiés et des prix effectivement approuvés.
