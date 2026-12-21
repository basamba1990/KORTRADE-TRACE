# Architecture technique réellement présente

**Référence :** `8bd7bebba9a024620978db3590a1c38058f30906`. Ce document décrit le dépôt observé, pas une architecture cible.

## Résumé

Aucune architecture logicielle n’est implémentée. L’arbre suivi contient 25 documents Markdown et zéro source applicative, zéro manifeste de dépendances, zéro configuration de base de données et zéro configuration d’hébergement. Il n’existe donc pas de framework, langage, version runtime, interface frontend, serveur backend, protocole d’API, base de données ou fournisseur de stockage à identifier.

| Couche | Ce qui existe réellement | Ce qui n’existe pas dans l’arbre audité |
|---|---|---|
| Client / présentation | Guides et workflows en Markdown | SPA, pages, composants, routing, formulaire, styles, accessibilité, responsive |
| API / serveur | Aucune route/documentation d’API exécutable | Entrypoint, handlers, services, validation, logs, rate limit, auth middleware |
| Données | Modèles de données décrits dans plusieurs rapports comme suggestions | DB provider, schéma, migrations, contraintes, index, transactions, RLS, seed |
| Identité / tenant | Rôles et contrôles attendus décrits dans les procédures | Identity provider, sessions, MFA, authorization policy, tenant ID, tests d’isolement |
| Documents | Règles de protection recommandées dans `CUSTOMER_OPERATIONS.md` | Upload, bucket privé, chiffrement implémenté, URLs temporaires, antivirus, ACL |
| Intégrations | Recherche documentaire dans `INTEGRATION_ROADMAP.md` et `PAYMENT_INTEGRATION_REPORT.md` | Client HTTP, OAuth, clés, webhooks, synchronisation, connecteurs fonctionnels |
| Livraison | Dépôt Git et documentation | Build, CI, image, déploiement, environnements, monitoring, sauvegardes |

## Frontières des faits

`SUBSCRIPTION_ARCHITECTURE.md:1-3` qualifie le modèle comme conception cible, sans schéma/API/interface/code. `BUSINESS_MODEL.md:4,51` confirme que monétisation et revenus ne sont pas implémentés. `PILOT_WORKFLOW.md:3-5` indique qu’aucun compte, document ou matching ne peut être exécuté. Les documents Phase 9 présentent une configuration et une architecture recommandées; ils n’ajoutent aucun code.

L’existence d’une URL d’un tiers dans un rapport n’établit pas une connexion depuis l’application. Les pages de registres, paiements, Salesforce, DHL, Comtrade et autres restent des sources de recherche, sans preuve de contrat ni d’accès API.

## Déploiement et exécution

Aucun point d’entrée ne peut être lancé. Les commandes de build/test ne sont pas définies. Aucun service de développement, preview ou production ne peut être démarré depuis ce dépôt. Le connecteur Vercel n’a pas de jeton autorisé et aucune URL d’application n’est fournie; l’état distant reste non vérifié.

## Décision de conception encore nécessaire

Il n’y a pas de stack existante à préserver. Toute création d’application impliquera un choix majeur de framework, runtime serveur, base transactionnelle, fournisseur d’authentification, stockage privé, CI et hébergement. Les impacts incluent coût récurrent, résidence/transfert des données, gestion des secrets, sauvegarde, testabilité et dépendance fournisseur. Conformément à la consigne jointe, ce choix et le fournisseur éventuel doivent être soumis à approbation avant mise en œuvre. Aucun nom de technologie cible n’est présenté comme déjà adopté.

## Références internes

- `BUSINESS_MODEL.md:4,51` — produit commercial et monétisation non implémentés.
- `PILOT_WORKFLOW.md:3-5,23-27` — workflows non exécutables et critères futurs.
- `SUBSCRIPTION_ARCHITECTURE.md:1-3,54-56` — schéma/API/front-end absents.
- `INTEGRATION_ROADMAP.md:1-3` — intégrations conditionnelles, pas de connexions présentes.
