# Statut backend — KORTRADE-TRACE

**État au commit audité `8bd7beb…` : `NOT_IMPLEMENTED`.** Aucun framework, runtime serveur, entrypoint, route, worker ou tâche planifiée n’existe dans les 25 fichiers suivis, tous Markdown.

| Contrôle | Constat |
|---|---|
| Endpoints HTTP | Aucun endpoint documenté avec contrat technique ou implémenté; impossible de les appeler |
| Logique métier | Aucun service ou moteur de workflow; les statuts dans `PILOT_WORKFLOW.md` et `SUBSCRIPTION_ARCHITECTURE.md` sont proposés |
| Authentification / session | Aucune route login, session, token, MFA ou fournisseur d’identité |
| Autorisation | Aucun contrôle serveur, middleware, rôle ou politique de portée par organisation |
| Validation d’entrées | Aucun schéma ou validateur d’API |
| Persistance | Aucun accès base de données |
| Fichiers | Aucun service d’upload/download, antivirus, permission ou stockage |
| Erreurs et observabilité | Aucun journal, trace, métrique ou gestion centralisée d’erreur |
| Intégrations externes | Aucun client API, webhook, tâche de synchronisation ou secret fournisseur |

Le protocole documentaire du pilote prévoit consentement, vérification humaine, matching explicable et trace des introductions (`PILOT_WORKFLOW.md:7-21`). Ces étapes ne correspondent pas à du code métier. De même, la conception d’abonnement décrit des transitions et contrôles souhaités mais confirme l’absence d’API (`SUBSCRIPTION_ARCHITECTURE.md:1-3,46-56`).

**Test réel d’endpoint :** aucun serveur ou URL d’API n’est disponible; aucun test HTTP n’a été lancé. **Sécurité :** l’autorisation côté serveur et l’isolation tenant n’existent pas ou ne sont pas vérifiables dans ce dépôt; n’y connecter aucune donnée réelle.

La prochaine implémentation backend nécessite de choisir après approbation le runtime, le fournisseur d’identité, le modèle d’autorisation et la base. Elle devra inclure transactions, validation, erreurs sûres, audit attribué, secrets hors code et tests négatifs inter-organisations.
