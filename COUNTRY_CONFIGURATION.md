# KORTRADE-TRACE — configuration pays

**État :** modèle de configuration proposé, non exécuté dans l’application. La règle centrale est de standardiser les objets communs tout en conservant les identifiants, pièces et procédures propres à chaque juridiction. Aucun contrôle d’immatriculation n’est juridiquement suffisant dans tous les pays.

## Modèle commun

Une entité juridique peut avoir plusieurs établissements, succursales, adresses et identifiants. Ne pas réduire ces objets à un seul numéro de société ou à une adresse postale unique.

| Objet | Champs normalisés recommandés | Éléments conservés propres au pays |
|---|---|---|
| `CountryProfile` | code pays ISO 3166-1 alpha-2, nom localisé, statut d’activation, locale par défaut, devise d’affichage, fuseaux disponibles | Régimes d’immatriculation, champs exigés, autorités, sources officielles, règles de validation datées |
| `LegalEntity` | nom légal multilingue, forme déclarée, pays d’établissement, état de vérification, identifiant interne | Nom dans la graphie d’origine et forme juridique conservée telle que vue sur les pièces |
| `RegistrationIdentifier` | pays, schéma/autorité émettrice, type d’identifiant, valeur exacte, dates, source, état et méthode de vérification | NINEA, RCCM, IDU, numéro ORC, RC/ICE/IF ou autres identifiants locaux; aucun format global imposé |
| `Address` | pays, localité, subdivision, lignes d’adresse, code postal nullable, adresse brute source, type (siège, établissement, correspondance) | Ordre, vocabulaire administratif, exigences de province/région/commune propres au pays |
| `MoneyAmount` | valeur décimale exacte, code devise ISO, provenance, instant, type de montant | Précision et règles d’arrondi propres à la devise; conversion de change stockée comme événement distinct |
| `LocalizedText` | clé de langue BCP 47, texte, graphie d’origine, translittération facultative | Sens de lecture et conventions d’écriture de la langue |
| `RepresentativeMandate` | organisation, représentant, territoire, produits, rôle, dates, statut | Limites d’un mandat local, pièce d’autorité, exclusivité et rémunération selon accord |

Utiliser une identité interne stable et des identifiants nationaux comme attributs typés, jamais comme clé primaire universelle. Un identifiant saisi par le client, vérifié en annuaire, vérifié sur pièce et confirmé par une autorité sont des niveaux de preuve différents. Stocker qui a vérifié, quand, via quelle source et avec quel résultat. Garder une copie sécurisée seulement si nécessaire.

Les codes ISO 3166 distinguent les pays et subdivisions sans dépendre de la langue du nom affiché.[1] Pour la date, conserver l’instant en UTC et un identifiant IANA de fuseau pour le contexte local; les décisions politiques peuvent modifier les offsets et règles d’heure.[2] Les valeurs monétaires restent dans leur devise d’origine; une conversion d’affichage est horodatée et ne remplace pas le montant contractuel.

## Identifiants initiaux observés dans les sources officielles

| Pays | Schémas / services observés | Traitement de données proposé |
|---|---|---|
| Sénégal | L’ANSD présente e-NINEA pour immatriculation, modification, duplicata et consultation. Son annuaire permet une recherche par NINEA, RCCM ou raison sociale.[3] | Enregistrer séparément NINEA et RCCM; le NINEA n’efface pas le besoin éventuel d’un RCCM ou d’autres pièces. |
| Côte d’Ivoire | CEPICI décrit l’IDU comme le numéro lié aux interactions juridique, fiscale et sociale; une page officielle offre une démarche d’authentification IDU.[4] | Conserver IDU et les pièces/retours d’authentification. Garder RCCM affiché séparément lorsqu’il existe sur les documents. |
| Ghana | Le registre ORC permet une recherche d’informations d’entité et cite structure, statut, propriétaire, adresse, informations légales, bénéficiaire effectif et dirigeants.[5] | Garder numéro/registre tel que délivré, nom légal et résultat de consultation, avec date et source. Ne pas inventer un format de numéro commun. |
| Nigeria | La CAC propose une recherche officielle pour contrôler enregistrement et dirigeants; le portail iCRP accepte notamment une recherche par RC Number.[6] | Stocker numéro RC et l’autorité CAC, puis le résultat et sa date. Séparer siège légal des établissements. |
| Maroc | L’OMPIC indique que l’ICE comporte 15 positions : 9 pour l’entreprise, 4 pour l’établissement et 2 de contrôle. L’ICE s’ajoute au RC, à l’identifiant fiscal et au numéro CNSS.[7] | Conserver ICE d’entreprise et d’établissement, RC, IF et CNSS en champs identifiants distincts. |
| Bénin / Togo | La BCEAO les liste dans l’UMOA et la monnaie commune.[8] | Ne pas extrapoler les champs NINEA ou IDU. Ajouter leurs schémas après validation officielle locale. |

Les services web publics de recherche ou de vérification ne sont pas automatiquement des API réutilisables. Les accès machine, volumes, conditions, données disponibles et autorisations doivent être validés avant connexion.

## Adresses, devises et fuseaux

Conserver l’adresse d’origine dans sa forme reçue pour les documents et afficher une adresse structurée facultative pour recherche. Le schéma de pays détermine quels champs sont obligatoires; ne pas imposer code postal, province ou rue lorsque le système local n’en utilise pas. Les opérations portent un fuseau explicite de profil ou d’événement; le pays ne suffit pas à déduire le fuseau d’un utilisateur.

Les premières devises configurables sont XOF pour le Sénégal, la Côte d’Ivoire, le Bénin et le Togo, GHS pour le Ghana, MAD pour le Maroc et NGN pour le Nigeria. La BCEAO confirme l’unité monétaire commune pour l’UMOA.[8] Utiliser les codes devise normalisés ISO 4217, sans en déduire l’éligibilité d’un prestataire.[9] La liste autorisée de devises de compte, de facture et de règlement reste une configuration distincte et doit être vérifiée avec la comptabilité et les prestataires.

## Permissions régionales

Appliquer un refus par défaut et une portée composée de l’organisation, du pays, du territoire, des catégories de produits et de la période de mandat. Un représentant n’accède qu’aux comptes et dossiers désignés par une affectation active. Toute délégation, export, changement de territoire et consultation de pièce doit être journalisé. Séparer les rôles d’administration pays, de vérification entreprise, de gestion d’opportunité et d’approbation financière. Les commissions restent liées à un accord écrit, et une mise en relation ne crée pas automatiquement de droit à commission.

## Références

[1]: https://www.iso.org/iso-3166-country-codes.html "ISO 3166 Country Codes"
[2]: https://www.iana.org/time-zones "IANA Time Zone Database"
[3]: https://e-ninea.ansd.sn/ "Plateforme e-NINEA, ANSD"
[4]: https://cepici.ci/reforme "Réformes de création d’entreprise, CEPICI"
[5]: http://orc.gov.gh/service-entity-information-search.php "Entity Information Search, Office of the Registrar of Companies Ghana"
[6]: https://www.cac.gov.ng/services/company-search "Company Search, Corporate Affairs Commission Nigeria"
[7]: https://www.ompic.ma/fr/identifiant-commun-de-lentreprise "Identifiant Commun de l’Entreprise, OMPIC"
[8]: https://www.bceao.int/fr/content/presentation-de-lumoa "Présentation de l’UMOA, BCEAO"
[9]: https://www.iso.org/iso-4217-currency-codes.html "ISO 4217 Currency Codes"
