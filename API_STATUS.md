# Statut API — KORTRADE-TRACE

**État au commit audité `8bd7beb…` : aucune API KORTRADE-TRACE implémentée.** Aucun serveur, route, spécification OpenAPI, SDK ou test d’API n’est suivi dans Git. Aucun endpoint ne peut être interrogé.

| Domaine | Ce qui est dans le dépôt | Ce qui n’est pas démontré |
|---|---|---|
| API publique / interne KORTRADE-TRACE | Aucun contrat ou code | Endpoints, versions, auth, validation, idempotence, limites, disponibilité |
| Registres entreprise | URLs et limites documentées dans `INTEGRATION_ROADMAP.md` | Connexion, licence, API machine approuvée, comptes et résultats récupérés |
| Données douanières / commerce | Sources consultées et conditions citées | Import automatisé, droits de réutilisation et flux opérationnel |
| Logistique | Portail DHL et possibilités décrits | Compte développeur KORTRADE-TRACE, credentials, sandbox ou tracking intégré |
| Paiements | Comparatif/documentation Phase 8 dans `PAYMENT_INTEGRATION_REPORT.md` | Checkout, webhook, rapprochement ou transaction réelle; le rapport précise qu’aucun provider n’est connecté |
| CRM / ERP | Évaluation de candidats dans la feuille de route | OAuth, mapping, synchronisation ou contrat client |

Les URL externes dans `INTEGRATION_ROADMAP.md` sont des pistes à évaluer. Le document interdit l’intégration sans API officielle et permission confirmée; cette règle n’est pas une preuve de connectivité. Aucun scraping ni accès restreint n’a été effectué dans cette vérification.

**Test d’endpoint :** non exécutable faute d’endpoint de produit. Aucun test de contrat, authentification, erreur, quota, signature webhook, répétition ou reprise n’a été lancé. Les API tierces ne sont pas testées comme connecteurs de KORTRADE-TRACE.

**État :** backend API `NOT_IMPLEMENTED`; chaque intégration doit rester `PLANNED` et indépendante jusqu’à preuve d’accès autorisé, besoin validé, test sandbox, approbation sécurité et mise en production contrôlée.
