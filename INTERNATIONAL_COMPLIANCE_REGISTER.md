# KORTRADE-TRACE — registre de conformité internationale

**Statut du registre :** orientation pour la préparation, pas un avis juridique, fiscal ou de sécurité. Les contrôles ci-dessous doivent être complétés par des professionnels qualifiés avant tout traitement réel dans un nouveau pays. La règle produit est de ne pas activer un pays tant que son dossier n’est pas signé et daté.

## Données personnelles et transferts

| Pays | Autorité / cadre officiel consulté | Points de contrôle avant activation |
|---|---|---|
| Sénégal | La CDP liste la loi n° 2008-12 du 25 janvier 2008 sur les données à caractère personnel.[1] | Confirmer les formalités applicables au responsable et au sous-traitant, catégories de données, droits, sécurité, durées, incident et exigences de transfert avec la CDP/conseil local. Cartographier les destinataires, hébergement, sauvegardes, support et sous-traitants hors Sénégal. |
| Côte d’Ivoire | L’ARTCI publie la loi n° 2013-450 et indique des restrictions et garanties particulières concernant les transferts internationaux.[2] | Déterminer les déclarations/permissions applicables aux finalités prévues, le mécanisme requis pour chaque transfert et les mesures de sécurité. Conserver les informations de consentement et l’inventaire des pays destinataires lorsqu’ils sont requis. |
| Ghana | La Data Protection Commission s’appuie sur le Data Protection Act 2012, Act 843. Sa procédure d’enregistrement indique que les entités qui traitent des données personnelles doivent vérifier leur inscription et demande de détailler les destinations de transferts internationaux.[3] | Valider l’applicabilité de l’enregistrement au rôle et au traitement KORTRADE-TRACE, les responsables et sous-traitants, la déclaration des pays destinataires, les droits, la sécurité, la conservation et les mécanismes de transfert. |
| Nigeria | La NDPC est établie sous le Nigeria Data Protection Act 2023. La loi contient une partie VIII sur les transferts transfrontaliers; la Commission offre une procédure d’enregistrement pour des catégories de responsables/sous-traitants.[4] [5] | Lire les dispositions actuelles et règlements d’application, déterminer si KORTRADE-TRACE appartient à une catégorie enregistrable, les exigences de transfert, garanties, notification, incidents et documentation avant tout flux. |
| Maroc | La loi 09-08 et la CNDP encadrent les traitements. La CNDP décrit les cas de transfert à l’étranger et précise que le traitement sous-jacent doit avoir fait l’objet de la formalité applicable; son article 43 prévoit une appréciation du niveau de protection et l’article 44 certaines dérogations.[6] [7] | Avant tout transfert depuis le Maroc, établir pays destinataire, base applicable, formalité/autorisation CNDP, contrats et éventuel consentement. Une région cloud hors Maroc ne doit pas recevoir de données tant que cette analyse n’est pas validée. |
| Bénin / Togo et autres marchés | L’appartenance à l’UMOA ou une monnaie partagée ne dispense pas d’un examen national distinct. | Identifier l’autorité, loi, règles de transfert, déclarations, exigences d’hébergement, durée et notification propres au pays avant d’activer un compte local. |

La table ne conclut pas que l’hébergement local est toujours obligatoire ou que le même mécanisme de transfert s’applique partout. Le registre doit être mis à jour lorsqu’un texte ou une décision évolue. Pour chaque fournisseur cloud, CRM, email, support, paiement, analytique ou sauvegarde, enregistrer lieux de traitement, sous-traitants ultérieurs, accès d’administration, sauvegardes, transferts et mécanisme juridique retenu.

## Mesures produit et sécurité à préparer

- **Résidence et transferts :** inventaire des flux par catégorie de données, tenant et fournisseur; capacité de choisir une région après analyse locale; blocage des nouveaux flux non approuvés. Ne pas promettre la résidence d’un pays sans architecture et preuve d’hébergement correspondantes.
- **Minimisation :** séparer données d’entreprise publiques, informations de contact personnelles, pièces d’immatriculation, contrats, mandats et journaux. Ne conserver qu’une pièce ou un attribut nécessaire à la finalité documentée.
- **Accès :** accès par organisation, pays, territoire, catégorie de produit et fonction; moindre privilège; durée limitée des mandats; MFA administratif; séparation des vérifications, décisions de paiement et approbations de commission; journaliser lecture/export et changements sensibles.
- **Conservation :** définir une durée par type d’objet, raison, juridiction et source légale/contractuelle; purge documentée, blocage en cas de litige ou d’obligation de conservation, et rétention limitée des journaux techniques.
- **Droits et transparence :** notices localisées indiquant finalités, responsable, catégories, destinataires, durée, droits et contacts. Prévoir rectification, accès, opposition/suppression selon droit applicable; contrôler les copies de travail et fournisseurs.
- **Sécurité :** chiffrement en transit et au repos, stockage privé des pièces, gestion des secrets, rotation, sauvegardes protégées, restaurations testées, réponse aux incidents, tests d’isolation et revue des fournisseurs. Ces contrôles ne sont pas actuellement implémentés dans le dépôt.
- **Représentants :** mandat explicite, territoire et produits définis, restrictions de consultation/export, traitement des conflits, preuves d’introduction et accès révoqué à échéance. Toute commission est régie par l’accord écrit; chaque différend garde son dossier de preuve et sa décision indépendante.

## Gouvernance avant mise en service pays

Le responsable de pays documente l’entité commerciale, les licences sectorielles, les règles de sollicitation, les contrats, les obligations fiscales et de facturation, les moyens de paiement, les réclamations et le processus de résolution de litiges. Un conseil local confirme les obligations applicables. L’équipe sécurité réalise la cartographie des données, vérifie les transferts et sous-traitants, classe les risques et teste les accès régionaux. Le responsable produit valide langues, formulaires, schémas d’identifiants et contenus. Le lancement requiert l’approbation datée de ces responsables, une procédure de retrait du pays et un plan de communication aux clients.

## Limite technique actuelle

Le dépôt ne contient pas l’application, base de données, stockage, hébergement, authentification ni système d’accès à auditer. Aucun contrôle de résidence, de transfert ou de permission régionale ne peut être déclaré opérationnel; les éléments ci-dessus sont des exigences de conception et des contrôles de lancement à réaliser.

## Références

[1]: https://www.cdp.sn/legislation/textes-legislatifs "Textes législatifs, CDP Sénégal"
[2]: https://artci.ci/protection-des-donnees/ "Protection des données, ARTCI Côte d’Ivoire"
[3]: https://dataprotection.org.gh/registration "Registration, Data Protection Commission Ghana"
[4]: https://ndpc.gov.ng/about-us/ "About the Nigeria Data Protection Commission"
[5]: https://ndpc.gov.ng/wp-content/uploads/2024/03/Nigeria_Data_Protection_Act_2023.pdf "Nigeria Data Protection Act 2023"
[6]: https://www.cndp.ma/transfert-de-donnees-a-letranger/ "Transfert de données à l’étranger, CNDP Maroc"
[7]: https://www.cndp.ma/wp-content/uploads/2023/11/Loi-09-08-Fr.pdf "Loi 09-08 relative à la protection des données personnelles"
