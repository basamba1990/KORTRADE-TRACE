# KORTRADE-TRACE — métriques et contrôle des revenus

**État : spécification de tableau de bord; aucun tableau de bord, journal de facturation ni revenu n’est présent dans le dépôt.** Aucun chiffre d’utilisateur, client, paiement ou transaction n’est rapporté.

## Statuts financiers obligatoires

| Statut exact | Définition opérationnelle | Preuve requise / interdit |
|---|---|---|
| `REVENUE_RECORDED` | Une écriture de revenu est inscrite selon une politique comptable validée, liée à un client, produit, devise et période. | Écriture et référence justificative. Ne signifie pas paiement encaissé. La reconnaissance comptable doit être confirmée par un professionnel. |
| `PAYMENT_CONFIRMED` | Fonds confirmés pour une facture/commande donnée après vérification du provider ou rapprochement manuel suffisamment documenté. | Événement signé puis vérification API, ou relevé/preuve contrôlé; référence unique, montant et devise concordants. Un screenshot ou retour navigateur ne suffit pas. |
| `INVOICE_PENDING` | Facture émise et non rapprochée comme réglée, y compris en attente d’échéance ou de vérification. | Numéro, lignes figées, échéance et état détaillé. Ne pas compter comme encaissement. |
| `COMMISSION_EXPECTED` | Commission potentielle selon un accord écrit en vigueur et un événement encore non prouvé ou non acquis. | Contrat/mandat, prospect et période. Ne pas compter comme revenu acquis ni payer. |
| `COMMISSION_EARNED` | Fait générateur expressément défini dans l’accord prouvé; montant calculé et approuvé. | Accord, transaction/événement et calcul vérifiés. Une simple introduction ne satisfait pas automatiquement le fait générateur. |
| `COMMISSION_PAID` | Commission acquise puis effectivement payée et rapprochée au bénéficiaire. | Preuve de décaissement, date, montant/devise et accord. Ne pas la confondre avec commission gagnée. |

Les statuts forment des dimensions distinctes et ne s’écrasent pas. Une facture peut être rapprochée et payer une écriture; une commission se rattache à un accord et à un événement distinct. Les remboursements, litiges et corrections restent des événements append-only liés à l’origine, puis sont reflétés selon politique comptable validée.

## Tableau de bord à construire

| Indicateur | Définition proposée | Segmentation / caveat |
|---|---|---|
| Clients actifs | Comptes clients non clôturés satisfaisant la définition métier d’activité dans la période | Montrer comptes gratuits et payants séparément; définir fenêtre d’activité avant mesure |
| Abonnements actifs | Abonnements dont l’état est actif à la date d’arrêté | Distinguer période d’essai, impayé, annulation à échéance |
| Revenu d’abonnement | Montant attribué à l’abonnement par période selon politique comptable adoptée | Ne pas assimiler valeur de contrat, factures émises et espèces reçues |
| Revenu de services ponctuels | Écritures associées à rapports, vérifications ou missions | Séparer facturé, reconnu et encaissé |
| Commissions | Attendue, acquise et payée dans des séries séparées | Lien obligatoire vers accord documenté; exclure l’introduction sans fait générateur |
| Factures en attente | Total restant à rapprocher par facture et échéance | Éviter double compte d’avoir/remboursement; XOF et devises séparés |
| Remboursements | Demandes, montants approuvés, initiés et terminés selon états provider | Un remboursement initié n’est pas nécessairement exécuté |
| Rétention | Clients/cohortes revenus après intervalle défini | Définir client payant, période et traitement des comptes suspendus |
| Acquisition | Nouveaux clients qualifiés / payants selon événement explicite | Distinguer leads, comptes créés, contrats et paiements confirmés |
| Revenu par produit | Écritures attribuées à plan, rapport, vérification, API, représentation | Dimensionner via catalogue versionné, pas nom libre |
| Revenu par pays | Selon pays de facturation ou d’établissement clairement choisi | Ne pas inférer pays du payeur à partir d’IP ou du pays fournisseur |

Aucun indicateur ne doit être calculé à partir de données agrégées sans conserver période, devise, fuseau, règle de conversion et provenance. Pour vue multidevise, afficher valeurs d’origine et conversion avec taux/date/source explicites; ne pas additionner des devises différentes sans conversion traçable.

## Réconciliation et contrôles

- Un identifiant interne immuable relie compte, abonnement, facture, tentative et événement du prestataire.
- Chaque événement provider est authentifié, dédupliqué, vérifié côté serveur et comparé au montant, à la devise, à la référence et au statut attendu.
- La réconciliation quotidienne compare registre interne, événements, tableau de bord prestataire et compte bancaire. Les écarts sont assignés et restent en exception jusqu’à résolution.
- La saisie manuelle exige rôle autorisé, justificatif, motif et horodatage. Toute modification est historisée; selon le risque, une seconde personne approuve.
- Les métriques sont réconciliées périodiquement avec la comptabilité et les exigences fiscales applicables, à confirmer avec le conseil local.
- Aucun chiffre simulé de production; données sandbox sont visiblement identifiées comme test et exclues des rapports commerciaux réels.

## Mesures de fidélisation et acquisition

Choisir une définition cohérente de résiliation volontaire, perte pour impayé, réactivation, renouvellement, période d’essai et cohorte. Présenter dénominateur, fenêtre, nombre de comptes et exclusions. Le revenu moyen par client, taux de conversion, rétention ou churn n’est pas calculable avant existence de données et définition métier. Éviter de communiquer ces mesures comme preuves de demande avant un volume suffisant et un audit des statuts.

## Limites actuelles

La Phase 8 n’ajoute pas de code et l’application est absente du dépôt. Il n’y a ni base de données, source comptable, intégration de paiement, collecte d’événements ni transactions. Les définitions ci-dessus sont des spécifications; aucun résultat d’analyse ni KPI réel n’est revendiqué.
