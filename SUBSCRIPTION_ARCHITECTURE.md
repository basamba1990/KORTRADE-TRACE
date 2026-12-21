# KORTRADE-TRACE — architecture d’abonnement proposée

**État : conception cible uniquement. Aucun schéma de base de données, API, interface ou code d’abonnement n’est présent dans le dépôt.**

## Séparation des domaines

Séparer le catalogue de vente, le contrat client, la facturation, les tentatives de paiement, les écritures de revenus et l’attribution d’accès. Un abonnement n’est pas une preuve de paiement; un paiement n’est pas nécessairement un revenu comptabilisé; un événement provider reçu n’est pas crédible avant vérification. Garder les prestations ponctuelles et commissions dans le même registre d’audit mais avec des types distincts.

## Modèle de données minimal suggéré

| Entité | Champs essentiels (proposition) | Règle |
|---|---|---|
| `PlanVersion` | identifiant `FREE/PRO/BUSINESS/ENTERPRISE`, version, devise, montant nullable ou paramétré, période, dates d’effet, état | Catalogue éditable; pas de constante tarifaire dans le code |
| `Entitlement` | plan/version, code de fonction, limite, unité, politique de dépassement | Droits évalués côté serveur, refus par défaut si configuration incohérente |
| `CustomerAccount` | client/organisation, état, contacts autorisés, pays, référence fiscale si nécessaire | Accès minimisé; statut séparé de celui du paiement |
| `Subscription` | client, version acceptée, période de service, état, date de renouvellement, date d’annulation, source de facturation | Conserver l’historique des changements et consentements |
| `Invoice` | numéro, client, lignes figées, devise, taxes, dates, échéance, état, document | Les lignes restent immuables après émission; correction par document d’avoir/ajustement selon conseil |
| `PaymentAttempt` | fournisseur, identifiant externe, référence interne, montant/devise, état, horodatage, méthode masquée | Idempotence et rapprochement par référence |
| `ProviderEvent` | fournisseur, event ID, empreinte/charge brute protégée, horodatage reçu, statut vérification, traitement | Conserver pour audit avec politique de rétention; déduplication unique |
| `RevenueEntry` | nature, montant, devise, période, lien facture/service/commission, date, état de comptabilisation | Écriture traçable, non confondue avec l’encaissement |
| `CommissionAgreement` | parties, prospect/territoire, formule, fait générateur, fenêtre, accord signé, preuve | Sans accord documenté : aucune commission exigible |

Les noms et types sont indicatifs; migration, contraintes d’unicité, isolation par organisation, contrôle d’accès et règles de conservation doivent être conçus et testés avant toute donnée réelle.

## Plans et période

Plans initiaux : `FREE`, `PRO`, `BUSINESS`, `ENTERPRISE`. Un `PlanVersion` contient prix, devise et périodicité administrés par configuration. Un abonnement pointe vers la version acceptée, de sorte qu’une modification ultérieure du catalogue ne réécrive pas l’engagement existant. Périodes proposées : mensuelle et annuelle si configurées. Pas de prélèvement automatique sans capacité activée, consentement durable, moyen de paiement admissible et confirmation claire du fournisseur.

Un changement de plan s’effectue à la date de prise d’effet indiquée. Définir avant lancement la proratisation, les changements en cours de période, grâce, impayés, suspension, réactivation, résiliation à échéance ou immédiate et droits pendant la période déjà payée. Ces règles sont des décisions produit/contractuelles à confirmer, non des automatismes établis.

## États proposés

État de cycle d’abonnement distinct : `TRIAL` (si prévu), `PENDING`, `ACTIVE`, `PAST_DUE`, `PAUSED`, `CANCEL_AT_PERIOD_END`, `CANCELED`, `EXPIRED`. Transitions autorisées, motifs, acteur, horodatage et source sont journalisés. Ne pas activer des droits payants sur le seul retour de page de paiement; utiliser l’événement signé puis la vérification serveur/provider.

Statuts financiers obligatoires et sens strict :

- `REVENUE_RECORDED` — écriture de revenu comptable/gestion créée selon la politique comptable approuvée; n’affirme pas que le client a payé.
- `PAYMENT_CONFIRMED` — paiement confirmé après événement authentifié et vérification auprès du fournisseur (ou preuve de rapprochement manuel validée); pas une simple soumission de reçu.
- `INVOICE_PENDING` — facture préparée/émise restant à rapprocher ou à encaisser selon sous-état documenté; ne pas le présenter comme paiement.
- `COMMISSION_EXPECTED` — commission potentielle selon accord et événement encore non acquis.
- `COMMISSION_EARNED` — fait générateur prévu dans l’accord prouvé et montant calculé/validé.
- `COMMISSION_PAID` — décaissement effectué et rapproché, avec référence et preuve.

Les commissions attendues, acquises et payées sont des états distincts. Les remboursements/avoirs sont enregistrés comme événements compensatoires; ils ne modifient pas silencieusement l’événement d’origine.

## Webhooks et rapprochement

Pour tout provider : vérifier secret/signature avant lecture métier; valider montant, devise, référence, bénéficiaire et état par API de vérification; dédupliquer l’ID event et la référence provider; traiter les événements répétés et désordonnés; répondre rapidement, traiter de façon asynchrone, journaliser les échecs et réessayer avec idempotence. Ne jamais exposer les clés côté navigateur. Si notification absente, une tâche de rapprochement compare l’API et les relevés; l’absence de notification n’est pas une confirmation.

## Facturation manuelle

Émettre une facture numérotée selon la procédure comptable validée. À la réception d’un paiement bancaire ou mobile money, un opérateur autorisé enregistre date, montant, devise, référence/preuve et facture correspondante. Un second contrôle ou rapprochement indépendant valide la preuve avant `PAYMENT_CONFIRMED`. Les pièces sensibles sont à accès restreint et protégées; les traces manuelles sont immuables ou historisées. Ne jamais inventer un état pour satisfaire une démo.

## Critères d’acceptation logiciels futurs

Tester sélection et affichage d’une version de plan, droits effectifs, création/annulation d’abonnement, facture, refus d’accès et changement de statut; tests unitaires des transitions, tests d’intégration provider en sandbox, tests de webhooks falsifiés/répétés/hors ordre, tests d’isolation entre organisations, audit des prix historiques et rapprochement. Dans ce dépôt, ces scénarios ne sont pas exécutables : **aucun client logiciel Phase 8 n’est livré**.
