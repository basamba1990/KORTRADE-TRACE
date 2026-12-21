# Statut base de données et stockage

**État au commit audité `8bd7beb…` : `NOT_IMPLEMENTED`.** Aucun fournisseur de base de données, driver, schéma SQL, ORM, migration, seed ou fichier de configuration n’est présent. Aucun test CRUD n’est possible.

## Vérification demandée

| Élément | Constat |
|---|---|
| Provider de base de données | Aucun déclaré |
| Tables / colonnes | Aucune table réelle; certains noms d’entités figurent uniquement comme propositions dans `SUBSCRIPTION_ARCHITECTURE.md:9-21` |
| Relations, contraintes, index | Aucun schéma ou migration |
| Migrations / stratégie de version | Aucun répertoire ou outil détecté |
| Authentication integration / RLS | Aucun fournisseur d’identité, aucun projet Supabase, aucune politique RLS |
| Isolation tenant | Aucun champ tenant, contrainte ou policy serveur/DB; non démontrée |
| Stockage objets | Aucun bucket, permissions ou rétention configuré |
| CRUD entreprise/opportunité/document | Impossible à exécuter |
| Backup / restore | Aucune configuration, plan, test de restauration ou RPO/RTO |

Les structures décrites dans les rapports de Phase 8 ou 9 sont des modèles proposés, pas des migrations exécutables. `SUBSCRIPTION_ARCHITECTURE.md:9-23` le précise explicitement; `COUNTRY_CONFIGURATION.md` décrit des objets conceptuels pour les pays sans base qui les stocke.

## Conséquences et exigences avant données réelles

Il n’existe aucun espace de données utilisateur, donc aucun utilisateur ne peut créer, modifier ou récupérer un profil, une opportunité, un document ou une transaction. Aucun des champs documentaires ne peut être assimilé à un enregistrement applicatif.

Avant import de données réelles : définir le modèle de tenant, les clés et relations, contraintes d’unicité, historique métier, traitement des suppressions, politique de rétention, chiffrement, sauvegardes, restauration et contrôle d’accès. Tester deux organisations séparées avec demandes d’accès négatives. Ne pas choisir une technologie DB ou une région sans l’approbation architecturale et la revue des exigences de résidence/transfer des documents Phase 9.
