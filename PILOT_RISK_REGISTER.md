# Registre des risques du pilote

Échelle qualitative : probabilité et impact faibles, moyens ou élevés; niveau initial en tenant compte de l’absence de plateforme dans le dépôt. Les responsables indiqués sont des rôles à désigner, pas des personnes déjà engagées.

| Risque | Probabilité | Impact | Mesures de réduction | Responsable proposé | Condition de lancement |
|---|---|---|---|---|---|
| Plateforme non présente dans le dépôt fourni | Élevée / confirmé pour ce dépôt | Élevé | Restaurer le code source réel, auditer le commit, établir environnement test et exécuter les tests d’acceptation | Responsable technique | Bloquant pour tout pilote logiciel réel |
| Besoin commercial supposé, non validé | Élevée | Élevé | Entretiens structurés et autorisés; conserver hypothèses séparées des faits; arrêter si aucun besoin précis ne ressort | Responsable commercial | Aucun pitch de partenaire ou offre de service avant validation du besoin |
| Prospects confondus avec partenaires intéressés | Moyenne | Élevé | Statuts IDENTIFIED / DOCUMENTED / CONTACTED / RESPONDED / QUALIFIED / PILOT_PARTNER; statut déclenché par preuve datée seulement | Responsable CRM | Bloquer toute mention publique de partenariat sans accord explicite |
| Informations de société ou coordonnées erronées | Moyenne | Élevé | Privilégier domaines officiels; recouper identité juridique et téléphone par réponse du prospect; date de vérification | Recherche / conformité | Aucun partage d’offre à une adresse personnelle non validée |
| Divulgation d’informations ou documents commerciaux | Moyenne | Élevé | Consentement, minimisation, accès restreint, chiffrement et durée de conservation; ne pas utiliser l’application tant que ses contrôles sont non vérifiés | Responsable données | Bloquant pour les documents réels jusqu’à test de sécurité |
| Isolation inter-entreprises défaillante | Inconnue, non testée | Critique | Tests négatifs entre tenants, revue d’autorisations, contrôles serveur; données synthétiques jusque-là | Responsable sécurité | Bloquant au pilote logiciel avec utilisateurs réels |
| Fausse confiance issue d’un score de matching | Moyenne | Élevé | Afficher critères, lacunes, conflits et sources; expliquer que le score n’est pas une probabilité; revue humaine | Produit / conformité | Bloquer les décisions automatiques de confiance ou crédit |
| Exigences d’importation mal interprétées | Moyenne | Élevé | Vérifier code HS, DPI/DIPA, normes, certificats et restrictions auprès de Douane, ASN et importateur; dater la confirmation | Expert import/export | Ne jamais transmettre un avis douanier comme conseil juridique |
| Ingrédients alimentaires soumis à documents sanitaires | Moyenne | Élevé | Reporter le secteur ou confier import à l’importateur habilité; obtenir DIPA et documents produit exigibles avant expédition | Conformité produit | Aucun produit alimentaire expédié sans validations réglementaires |
| Normes produit non confirmées | Moyenne | Élevé | Obtenir la norme applicable pour référence précise auprès de l’ASN; exiger fiches et certificats de l’émetteur | Responsable qualité | Devis comparables seulement pour spécifications conformes |
| Conflit d’intérêts ou commission opaque | Moyenne | Élevé | Disclosure de qui paie, accord écrit des parties, définition du déclencheur et protection du prospect | Direction / conseil local | Aucun mandat ni commission sans contrat relu |
| Risque de change, transport, crédit ou non-paiement | Moyenne | Élevé | Pas d’achat ni d’avance de fonds; demander devis pro forma, banque et incoterm; paiements directs entre fournisseur et acheteur | Responsable commercial | Pas de garantie, crédit ou paiement au nom de KORTRADE-TRACE |
| Mauvaise preuve d’authenticité documentaire | Moyenne | Élevé | Distinguer hash, document fourni et authentification; confirmer certificat auprès de l’émetteur; revue humaine | Vérificateur | Ne jamais étiqueter un document « authentique » sur hash seul |
| Retard de prospection ou cycles longs | Moyenne | Moyen | Limiter pilote à découverte et devis; surveiller entonnoir et échéances; jalon de réévaluation à 30 jours | Chef de pilote | Revoir le secteur sans fabriquer de conclusions commerciales |
| Utilisation abusive de données personnelles | Faible à moyenne | Élevé | Canaux professionnels publics, but limité, permission, contrôle accès et règles locales applicables | Responsable données | Aucun scraping massif ni prospection automatisée sans examen préalable |

## Go/no-go

**GO découverte commerciale uniquement** si chaque entretien et transmission de données est explicitement autorisé, si le statut des entreprises est exact et si aucune représentation d’intérêt n’est faite sans preuve. **NO-GO pilote logiciel réel** tant que le code de l’application, l’authentification, l’autorisation, l’isolation tenant, la gestion documentaire et les tests d’acceptation ne sont pas disponibles et exécutés. **NO-GO transaction** tant que les spécifications, documents réglementaires, rôle contractuel et paiements directs entre entreprises ne sont pas clarifiés.

## Références

[1]: https://apps.fas.usda.gov/newgainapi/api/Report/DownloadReportByFileName?fileName=FAIRS%20Country%20Report%20Annual_Dakar_Senegal_SG2025-0005.pdf "Senegal FAIRS Country Report Annual, USDA FAS, 24 avril 2025"
[2]: https://www.trade.gov/country-commercial-guides/senegal-standards-trade "Senegal - Standards for Trade, U.S. International Trade Administration, 30 mars 2026"
[3]: https://asn.sn/ "Association Sénégalaise de Normalisation"
[4]: https://www.douanes.sn/ "Direction générale des Douanes du Sénégal"
[5]: https://tfadatabase.org/information-for-traders/operation-of-the-single-window "Operation of the Single Window, WTO Trade Facilitation Agreement Database"
