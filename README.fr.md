<!-- source-sha256: 5b194855e9f6d04d140ea80881d65b3c5ddb5d01d87850e3667da242b1fc9f0b -->
> Cette page a été traduite automatiquement et peut contenir des erreurs. La page en anglais fait foi : [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenHub" width="100%"></p>

# aGoldenHub

Toutes les applications aGolden au même endroit, sur Windows, Linux et Android : ce qui est installé sur cet appareil, quelle version, la dernière version, et un clic pour installer, ouvrir, mettre à jour ou désinstaller n'importe laquelle d'entre elles.

Gratuit et open source. Les téléchargements sont construits à partir du code de ce dépôt par GitHub, et vous pouvez le vérifier vous-même (voir [Checking it yourself](#checking-it-yourself)).

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 langues : English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 et 繁體中文. Toutes sauf l'anglais ont été traduites avec un modèle d'IA local puis
vérifiées : quelques lignes peuvent rester en anglais ou sonner un peu artificiellement. Les corrections sont les bienvenues (ouvrez un problème).

L'application s'ouvre dans la langue de votre appareil si elle l'a, en anglais sinon. **Settings → Language** permet de la modifier à
tout moment : un menu que vous pouvez replier, avec une barre de recherche, chaque langue écrite dans sa propre dénomination. Chaque texte est dans l'application elle-même (`ui/lang/`) : rien n'est traduit en ligne et rien n'est téléchargé.

## Remerciements spéciaux

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)) : cerveau humain, tests et idées
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)) : cerveau humain, tests et idées
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)) : cerveau humain, tests et idées
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)) : cerveau humain, tests et idées

## Aperçu

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/hub-apps-dark.png"><img src="docs/screenshots/hub-apps-dark.png" width="420" alt="Your apps (one opened on the right)"></a><br><b>Vos applications (une ouverte à droite)</b></td><td align="center" valign="top"><a href="docs/screenshots/hub-apps-light.png"><img src="docs/screenshots/hub-apps-light.png" width="420" alt="Light theme"></a><br><b>Thème clair</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/hub-settings-dark.png"><img src="docs/screenshots/hub-settings-dark.png" width="420" alt="Settings"></a><br><b>Paramètres</b></td><td align="center" valign="top"><a href="docs/screenshots/hub-phone-amoled.png"><img src="docs/screenshots/hub-phone-amoled.png" width="220" alt="On Android (AMOLED)"></a><br><b>Sur Android (AMOLED)</b></td></tr>
<tr><td align="center" valign="top" colspan="2"><a href="docs/screenshots/hub-update-dark.png"><img src="docs/screenshots/hub-update-dark.png" width="420" alt="Check for updates"></a><br><b>Rechercher des mises à jour</b></td></tr>
</table>

<sub>Les captures d'écran sont l'application elle-même, créée à partir de ce code et lancée avec une liste d'applications fictive (lesquelles sont installées, leurs versions, leurs nouveautés) : rien n'y provient d'un vrai PC, et les chemins d'accès sont de la forme `C:\Users\You\…`. L'image du téléphone est la même page à la taille d'un téléphone, avec son apparence Android.</sub>

## Premier lancement

La première fois que vous l'ouvrez (et une fois après une mise à jour), un bref **Assistant de configuration initiale** vous guide à travers chaque paramètre, quelques-uns à la fois. Rien ne change à moins que vous ne le modifiiez ; **Ignorer l'assistant de configuration initiale** laisse tout tel quel, et Paramètres → Assistant de configuration initiale → **Relancer l'assistant de configuration initiale** l'affiche à nouveau. **Demander avant de quitter** (Paramètres, désactivé) fait que le bouton Fermer demande une confirmation.

## Ce que ça fait

- **Toutes les applications aGolden dans une liste :** [aGoldenTimer](https://github.com/SirGoldenTaco/agoldentimer-public), [aGoldenSpecs](https://github.com/SirGoldenTaco/agoldenspecs-public), [aGoldenNoise](https://github.com/SirGoldenTaco/agoldennoise-public) et [aGoldenMeme](https://github.com/SirGoldenTaco/agoldenmeme-public), plus [aGoldenDiagnose](https://github.com/SirGoldenTaco/agoldendiagnose-app), [aGoldenFinder](https://github.com/SirGoldenTaco/agoldenfinder-public), [aGoldenReaction](https://github.com/SirGoldenTaco/agoldenreaction-public), [aGoldenEditor](https://github.com/SirGoldenTaco/agoldeneditor-public), [aGoldenConverter](https://github.com/SirGoldenTaco/agoldenconverter-public), [aGoldenGIF](https://github.com/SirGoldenTaco/agoldengif-public), [aGoldenCapture](https://github.com/SirGoldenTaco/agoldencapture-public) et [aGoldenStorage](https://github.com/SirGoldenTaco/agoldenstorage-public) sur Windows et Linux, avec la version que vous avez et la plus récente. [aGoldenNovelMaker](https://github.com/SirGoldenTaco/agoldennovelmaker-public) et [aGoldenCOF](https://github.com/SirGoldenTaco/agoldencof-public) y sont aussi, sous Windows.
- **En un clic :** Installer, Ouvrir, Mettre à jour, Désinstaller, et un lien vers la page GitHub de chaque application. Sur Windows et Linux, **Ouvrir le dossier** et **Fichiers** sur la carte d'une application installée ouvrent le dossier où elle est installée et son dossier de fichiers.
- **Vos applications en tuiles :** une boîte de recherche (noms et descriptions ; **Esc** l'efface) et des filtres : **Toutes les applications**, **Mises à jour**, **En cours d'exécution**, **Installées**, **Non installées**. Un point vert indique une application en cours d'exécution, **↑** une application qui a une mise à jour. Un clic sur une tuile affiche les détails et les boutons de cette application (sur un ordinateur, sur le côté droit ; **✕** ou **Esc** les ferme) ; un double-clic ouvre une application installée.
- **Premier démarrage :** jusqu'à ce que aGoldenHub ait interrogé GitHub une fois, une ligne indique *Appuyez sur Vérifier les mises à jour pour voir ce que vous pouvez installer* (Android : *Faites glisser vers le bas…*). Rien n'est demandé par elle-même.
- **L'ordre des tuiles :** aGoldenHub en premier, puis les applications en cours d'exécution, puis vos autres applications installées (celle que vous avez utilisée en dernier en premier), puis les applications non installées, et enfin celles qui ne peuvent pas être installées sur cet appareil. "Utilisée en dernier" ne concerne que ce que cet ordinateur affiche déjà : la date à laquelle chaque application a enregistré l'emplacement de sa fenêtre (son propre `window.json` / `tray.json`, en lecture seule), les applications ouvertes depuis aGoldenHub depuis son démarrage (conservées en mémoire, non enregistrées) et, uniquement si *Trier mes applications en fonction de leur utilisation* est activé, les applications ouvertes depuis ici auparavant et l'application dont la fenêtre était la plus récente au premier plan.
- **Trier (Windows et Linux) :** le menu **Trier** à côté de la recherche range les tuiles dans l'**Ordre habituel** (ci-dessus), **A–Z**, par **Dernière utilisation** ou **Les plus utilisées** (ce dernier ne compte qu'avec *Trier mes applications en fonction de leur fréquence d'utilisation* activé ; sinon c'est comme Dernière utilisation). aGoldenHub reste en premier, et cet appareil retient votre choix.
- **Ouverture d'une application :** sa tuile ou son bouton pulse en doré et indique **aGoldenX s'ouvre !** jusqu'à ce qu'elle soit en cours d'exécution (une application qui était déjà en cours d'exécution est ramenée au premier plan et indique **aGoldenX est ouverte**). Si elle ne démarre pas après 15 secondes, ou Non dans l'invite d'administrateur Windows : elle l'indique (*n'a pas démarré*, *Annulé dans l'invite Windows*). Seul cet ordinateur est invité à autoriser l'exécution des programmes ; rien n'est envoyé en ligne.
- **Vérifier les mises à jour :** vérifie toutes les applications à la fois (Windows : le bouton en haut ; Android : faites glisser vers le bas) et affiche ce qu'elle a trouvé, avec **Mettre à jour tout** et **Plus tard**. Rien ne se télécharge tant que vous n'appuyez pas sur **Mettre à jour tout** ou sur **Mettre à jour** propre à une application, à moins que vous n'activiez *Installer immédiatement lorsque j'appuie sur Vérifier les mises à jour* (Paramètres → Mises à jour, désactivé).
- **L'écran de mise à jour :** pendant que les applications se mettent à jour, une chronologie affiche ce qui a été vérifié et chaque application pendant qu'elle télécharge et s'installe, avec **Arrêter après celle-ci**, **Réessayer** sur une application qui n'a pas été mise à jour, et **Retour aux applications**. *Fermer l'écran de mise à jour automatiquement* (Paramètres → Mises à jour, désactivé) le ferme après le nombre de secondes que vous avez défini, uniquement si tout s'est bien passé.
- **Une application qui ne se ferme pas** (une qui s'exécute en tant qu'administrateur, ou qui se redémarre) peut toujours être mise à jour, désinstallée, arrêtée ou forcée de se fermer : le Hub lui demande d'abord de quitter via un petit fichier note (`quit.txt`) dans son propre dossier `Settings`, puis la termine, et uniquement si cela échoue demande-t-il les droits d'administrateur à Windows pour la terminer (une invite Windows ; **Non** la laisse en cours d'exécution). Une application qui était ouverte avant sa mise à jour est rouverte par la suite.
- **Chaque téléchargement est vérifié :** son SHA-256 doit correspondre à celui que GitHub répertorie pour cette version, sinon elle n'est pas installée.
- **Où vont les applications (Windows) :** **Installer** demande d'abord où (Windows ; sur Linux, les applications vont dans `~/Applications`, chacune conservant ses paramètres et ses fichiers dans `~/aGolden/<app>`): par défaut, le dossier de votre propre compte Windows, `C:\Users\<vous>\aGolden\<app>` (le .exe de l'application y est placé, ses `Settings` et `Files` à côté), ou **Choisir un autre dossier…**, avec une case à cocher non cochée *Placer un raccourci sur mon bureau* (votre dernier choix est mémorisé). Seul votre compte peut ouvrir `C:\Users\<vous>\aGolden` (comme le reste de votre dossier utilisateur), de sorte que chaque compte sur un PC partagé a le sien. **Paramètres → Installer les nouvelles applications dans** choisit le dossier par défaut. Un dossier que vous choisissez conserve ses propres autorisations : un créé directement sur un lecteur (`C:\`, `D:\`) peut être ouvert par tous les comptes sur le PC, donc si aGoldenHub le trouve nouveau et vide là-bas, il l'ouvre uniquement à votre compte (avec l'outil Windows `icacls.exe`). Un dossier existant que vous choisissez et que d'autres comptes peuvent ouvrir laissera vos applications et leurs fichiers ouverts à eux aussi. Les applications déjà installées ailleurs (par exemple, `%LOCALAPPDATA%\Programs`, des versions antérieures) restent et sont mises à jour là-bas.
- **Déplacer vers son propre dossier :** une application dont le .exe se trouve ailleurs affiche **Déplacer vers son propre dossier** : uniquement lorsque vous appuyez dessus (et que vous dites oui dans une fenêtre contextuelle qui affiche **Depuis** et **Vers**), son .exe est déplacé vers `C:\Users\<vous>\aGolden\<app>`, ses raccourcis et "démarrer avec Windows" suivent, et son ancien dossier est supprimé s'il est vide. aGoldenHub peut faire de même pour lui-même (il redémarre alors depuis le nouveau dossier). Aucun .exe ne se déplace sans ce oui.
- **Aucune fenêtre de commande pour les autres applications :** lors de l'installation ou de la mise à jour d'une autre application, aGoldenHub copie le nouveau .exe lui-même (rien d'autre n'est démarré). Seule la mise à jour d'aGoldenHub elle-même affiche une petite fenêtre de commande pendant quelques secondes (l'invite de commandes Windows place le nouveau aGoldenHub.exe en place après sa fermeture, puis l'ouvre à nouveau) ; sa fenêtre contextuelle l'indique d'abord.
- **[aGoldenDiagnose](https://github.com/SirGoldenTaco/agoldendiagnose-app)** est un .exe sur Windows, comme les autres.
- **Sur Linux :** les applications vont dans `~/Applications` (votre propre dossier, aucun droit d'administrateur). Facultatif (désactivé) : *Ajouter des applications au menu des applications* (un petit fichier `.desktop` par application dans `~/.local/share/applications`).
- **Notifications de mise à jour (facultatif) :** désactivées jusqu'à ce que vous activiez *M'informer des mises à jour* ; vérifiées plusieurs fois par jour, sur Windows depuis la barre d'état système.
- **Internet est désactivé au départ.** Paramètres → IA/Internet → **Internet** est désactivé la première fois que vous ouvrez le Hub : il affiche ce qui est installé sur cet appareil, et la vérification, l'installation et la mise à jour indiquent *Internet est désactivé dans cette application* tant que vous ne l'activez pas. Le désactiver à nouveau liste d'abord tout ce que cela arrête. Ce qu'il n'arrête pas : *M'informer des mises à jour* (Paramètres → Général, son propre interrupteur, désactivé). Sur Android, Internet désactivé arrête aussi cela.
- **✨ Nouveautés (facultatif) :** ce qui a changé dans une mise à jour, en termes simples, par l'IA que vous choisissez. Elles sont conservées pour être relues : sur la tuile de l'application et sous Paramètres → Mises à jour (les 5 dernières pour le Hub, les 3 dernières pour chaque autre application). *Lire les nouveautés tout seul après une mise à jour* (Paramètres → Général, désactivé) : sans appuyer, une fois après chaque mise à jour.
- **L'IA démarre sur Désactivé.** Paramètres → IA/Internet → **Qui répond ✨** démarre sur **Désactivé** : chaque bouton ✨ est hors de vue et rien n'est jamais envoyé à une IA. Les choix : **Claude** (votre propre clé API Claude), **OpenRouter** (votre propre clé OpenRouter ; modèles gratuits ou payants), **Autre service** (toute adresse compatible OpenAI et la clé que vous saisissez) et **Sur ce PC (Ollama)** (un modèle sur cet ordinateur : rien n'en sort). Avec Internet désactivé, seul Ollama peut répondre.
- **Sauvegarde (facultatif, désactivé) :** l'icône d'enregistrement à côté des Paramètres. Une copie des paramètres du Hub (ses fichiers de paramètres et les paramètres propres à la page ; vos clés uniquement dans une copie verrouillée par un mot de passe) va aux endroits que vous choisissez : **un dossier** (les dossiers OneDrive, Google Drive ou Dropbox fonctionnent aussi), **une clé USB** (copiée lorsqu'elle est branchée) ou **WebDAV / Nextcloud** (une adresse que vous saisissez ; uniquement lorsqu'Internet est activé). **À chaque changement**, **Une fois par jour** ou **Seulement quand j'appuie** ; les 10 dernières copies sont conservées à chaque endroit, et chaque copie est également conservée dans `C:\Users\<you>\aGolden\aGoldenHub\Backups`. **Verrouiller avec un mot de passe** : la copie est chiffrée (AES-256-GCM, avec une clé dérivée de votre mot de passe par scrypt) ; le mot de passe ne peut pas être récupéré. **Comparer** montre ce qu'une copie changerait et **Récupérer** la restaure (une copie de l'état actuel est d'abord faite). Chaque copie désigne l'appareil par un nom fictif (comme *PC 4F2A*), jamais par le nom de votre PC. Sur Android, c'est dans les Paramètres : une copie dans l'application elle-même, dans **un dossier** de votre choix (une carte SD ou une clé USB aussi) ou sur **WebDAV / Nextcloud**.
- **Écrans tactiles :** balayez vers la gauche ou la droite pour changer d'onglet.
- **Trier mes applications en fonction de leur utilisation (facultatif, désactivé) :** note quelle application est au premier plan pendant que aGoldenHub s'exécute et quelles applications vous ouvrez depuis ici, uniquement sur cet ordinateur, pour placer en premier celles que vous utilisez le plus (voir *Ce qu'elle touche*). **Désactivé : rien n'est noté**, et ce qui a été noté auparavant est oublié ; la liste reste alphabétique et les tuiles en haut fonctionnent comme décrit ci-dessus.
- **Exécuter en tant qu'administrateur (facultatif, Windows, désactivé, par application) :** uniquement sur les applications qui en tirent un avantage ; les autres affichent **Aucun avantage à être administrateur !** à la place. L'activation ouvre d'abord la fenêtre contextuelle d'aGoldenHub : **En tant qu'administrateur, <application> peut également :** avec la liste de cette application, puis ce que cela signifie (accès complet au PC, Windows demande à chaque fois). Seul **L'activer** l'active (**Annuler**, **✕** et **Esc** le laissent désactivé). Ensuite, aGoldenHub ouvre cette application via son propre assistant avec l'invite Windows *Exécuter en tant qu'administrateur*, à chaque fois ; **Non** la laisse fermée. Uniquement lorsqu'elle est ouverte depuis aGoldenHub. La désinstallation d'une application l'efface, et une nouvelle installation démarre sans elle. Activez-la uniquement pour une application qui en a vraiment besoin. Dans la vue Tuiles, une application configurée pour s'ouvrir en tant qu'administrateur affiche une marque dorée **Admin** ; une application installée qui pourrait mais n'est pas configurée affiche la même marque en gris.

  | App | En tant qu'administrateur, il peut également |
|---|---|
| [aGoldenStorage](https://github.com/SirGoldenTaco/agoldenstorage-public) | Lecture rapide du disque (la table des fichiers d'un disque NTFS entier, pour Space et Find) ; nettoyage des fichiers temporaires de Windows, des téléchargements de Windows Update, du cache Delivery Optimization, du vidage mémoire complet, des restes de l'installateur des pilotes NVIDIA et des anciens journaux d'installation de Windows ; lecture des dossiers qu'uniquement les administrateurs peuvent ouvrir |
| [aGoldenDiagnose](https://github.com/SirGoldenTaco/agoldendiagnose-app) | Activation ou désactivation des fichiers de vidage en cas de plantage pour un jeu, vérification de l'état du disque et correction des problèmes de la carte réseau, sans que Windows ne le demande à chaque fois |
| Toute autre application | Aucun avantage à être administrateur ! |

- **Root sur Android (facultatif, désactivé) :** *Installer sans demander* installe sans l'invite d'Android ; *Mettre à jour mes applications automatiquement* maintient vos applications à jour en arrière-plan. En dehors de *Installer immédiatement* (pour les vérifications que vous lancez), c'est le seul moyen que les mises à jour s'installent d'elles-mêmes.
- **Raccourcis du menu Démarrer (facultatif, désactivé, Windows) :** *Ajouter un raccourci au menu Démarrer lors de l'installation d'une application*. Désactivé : ouvrez vos applications depuis le Hub avec **Ouvrir**.
- **Désinstallation propre :** supprime le .exe de l'application, ses `Paramètres` et les programmes d'aide (`bin`), ses raccourcis du menu Démarrer et du bureau, ainsi que son entrée "démarrer avec Windows". Ses **Fichiers** enregistrés restent, sauf si vous cochez *Supprimer également mes fichiers enregistrés (N fichiers, X Mo)* (non coché, affiché uniquement s'il y a des fichiers enregistrés) ; les fichiers qu'il a enregistrés dans un dossier que vous avez choisi restent toujours. ⚠️ La désinstallation est irréversible : elle supprime ce que l'application conserve dans ses paramètres, par exemple les brouillons et mes mèmes de [aGoldenMeme](https://github.com/SirGoldenTaco/agoldenmeme-public), les minuteurs et alarmes de [aGoldenTimer](https://github.com/SirGoldenTaco/agoldentimer-public), ou les analyses enregistrées de [aGoldenStorage](https://github.com/SirGoldenTaco/agoldenstorage-public).
- **Votre apparence :** Thèmes clair, sombre et AMOLED, taille du texte ; minimiser / fermer vers la barre d'état système et *Démarrer avec Windows* (Linux : *Démarrer lorsque je me connecte*), tout désactivé. Sur Linux, l'icône de la barre d'état système nécessite la prise en charge d'AppIndicator (sur GNOME, une extension).
- **Paramètres → Journaux (Windows et Linux) :** le Hub garde une courte liste de ses propres erreurs sur cet ordinateur seulement, pour aider à trouver ce qui ne va pas : `logs\errors.txt` dans son dossier `Settings`, 512 Ko au plus, plus un fichier plus ancien. Rien n'est envoyé. **Exporter mes journaux…** enregistre une copie dont les détails personnels sont d'abord retirés (votre nom d'utilisateur, le nom de cet ordinateur, votre dossier personnel, les adresses courriel et internet, les clés) et vous la montre avant l'enregistrement. **Effacer les journaux** la vide, tout comme la réinitialisation.
- **Paramètres → Où se trouve l'app (Windows et Linux) :** où est le `.exe` (AppImage) d'aGoldenHub lui-même. **Afficher** ouvre son dossier ; **Déplacer…** le copie dans un dossier que vous choisissez et, après votre accord, redémarre depuis là. *Démarrer avec Windows* et vos raccourcis du bureau, du menu Démarrer et de la barre des tâches suivent, et l'ancien fichier est supprimé une fois la nouvelle copie lancée. Ses réglages restent où ils sont.

**Tout est désactivé au démarrage.** Chaque interrupteur dans les Paramètres est désactivé la première fois que vous l'ouvrez (Internet aussi, et l'IA sur Désactivé), et l'application ne se connecte pas tant que vous n'activez pas Internet et ne cliquez pas sur quelque chose. Le thème suit le paramètre clair / sombre de votre appareil jusqu'à ce que vous en choisissiez un.

## Télécharger et exécuter

### Windows 10 / 11 (64-bit)
1. Téléchargez **`aGoldenHub.exe`** depuis la [dernière version](https://github.com/SirGoldenTaco/agoldenhub-public/releases/latest).
2. Exécutez-le. Aucune installation nécessaire.
3. Le fichier n'est pas signé numériquement (cela coûte de l'argent chaque année), donc Windows peut afficher *"Windows a protégé votre PC"* : cliquez sur **Plus d'informations → Exécuter quand même**. Pour vous assurer que le fichier est bien construit à partir de ce code, consultez [Vérification par vous-même](#checking-it-yourself).

### Linux (64-bit)
1. Téléchargez **`aGoldenHub.AppImage`** depuis la [dernière version](https://github.com/SirGoldenTaco/agoldenhub-public/releases/latest).
2. Rendez-le exécutable : clic droit → Propriétés → *Autoriser l’exécution du fichier comme programme*, ou `chmod +x aGoldenHub.AppImage`.
3. Ouvrez-le. Pas besoin d’installation, pas de droits administrateur. Conservez-le n'importe où, par exemple dans `~/Applications` avec les applications qu'il installe. S'il ne s'ouvre pas, lancez-le depuis un terminal pour voir pourquoi ; certains systèmes nécessitent FUSE 2 pour les AppImages (Ubuntu 24.04 ou plus récent : `sudo apt install libfuse2t64`).

### Android 10 ou plus récent
1. Téléchargez **`aGoldenHub.apk`** depuis la [dernière version](https://github.com/SirGoldenTaco/agoldenhub-public/releases/latest) sur votre téléphone.
2. Ouvrez-le et autorisez votre navigateur à installer des applications lorsque Android vous le demande.
3. Installez. Les mises à jour proviennent uniquement de ce dépôt.

Le fichier .exe et l'AppImage s'exécutent à partir de n'importe quel dossier où vous les placez, et vous pouvez les déplacer à tout moment : ce que l'application conserve se trouve dans
son propre dossier (voir [Où elle conserve les données](#where-it-keeps-things)), jamais à côté.

## Où il stocke les données

- **Windows:** tout ce que l'application stocke se trouve dans un seul dossier de votre compte Windows, `C:\Users\<you>\aGolden\aGoldenHub` :
  `Settings` (sa liste, les paramètres, le journal des mises à jour, ce que GitHub a répondu pour chaque application (dernière version, liens de téléchargement), l'heure à laquelle la limite horaire de GitHub est atteinte si elle l'est, les applications que vous avez configurées pour *S'exécuter en tant qu'administrateur*, vos choix de dossier d'installation et de raccourci sur le bureau, vos clés si vous en ajoutez, et les données d'utilisation uniquement avec le tri par utilisation activé), `Backups` (uniquement si vous utilisez la Sauvegarde) et, si l'application a besoin d'un programme d'assistance, `bin` (vérifié par son
  SHA-256 avant chaque démarrage ; rien n'est exécuté à partir d'un dossier temporaire). Seul votre compte peut y accéder, de sorte que chaque compte
  sur un PC partagé a le sien.
- **Linux:** pareil, dans `~/aGolden/aGoldenHub`.
- **Android:** les paramètres et les clés restent à l'intérieur de l'application.
- **Le .exe (ou AppImage) peut se trouver dans n'importe quel dossier** et vous pouvez le déplacer à tout moment : rien ne dépend de son emplacement. Il ne se déplace jamais
  tout seul.
- **Migration depuis une version antérieure:** ses paramètres sont déplacés ici une fois depuis `%APPDATA%\aGoldenHub` (Linux `~/.config/aGoldenHub`);
  l'ancien dossier n'est supprimé qu'après vérification de la copie. Un dossier de fichiers qu'une version antérieure utilisait et qui contient encore
  des fichiers continue d'être utilisé (rien ne se déplace tout seul).
- **Les clés et mots de passe (vos clés d'IA, et les mots de passe WebDAV et de Sauvegarde) sont stockés de manière chiffrée:** sur Windows avec la protection propre à votre compte de Windows (DPAPI), sur Linux dans le
  trousseau système (sans trousseau : uniquement pendant l'exécution de l'application, vous devrez donc la saisir à nouveau la prochaine fois), sur Android dans le Keystore Android.
  Une clé d'une version antérieure stockée en texte clair est chiffrée la première fois qu'elle est lue.

## Ce que cela touche sur votre PC

### Windows
| | |
|---|---|
| **Reads** | Uniquement si *Trier mes applications en fonction de leur utilisation* est activé : le nom du programme en premier, toutes les 30 secondes (seul le temps dans les applications aGolden est comptabilisé). La liste des programmes en cours d'exécution (pour afficher quelles applications aGolden sont ouvertes). Le Bureau, les Téléchargements et les Documents, jusqu'à un niveau de dossier, en recherchant uniquement les noms de fichiers `.exe` des applications aGolden. La version apposée sur ces fichiers `.exe`. La date (uniquement la date) de chaque fichier `window.json` / `tray.json` propre à l'application aGolden, pour l'ordre des tuiles. |
| **Writes** | Un petit fichier note dans le dossier `Settings` propre à une autre application aGolden, uniquement lorsque vous agissez sur cette application : `quit.txt` (lui demande de quitter, pour une mise à jour, une désinstallation, un arrêt ou une fermeture forcée) ou `raise.txt` (demande à une application déjà ouverte de passer au premier plan). L'application supprime la note lorsqu'elle la lit ; le Hub en supprime une qui n'a pas été prise en compte. `C:\Users\<you>\aGolden\aGoldenHub\Settings` (sa liste, ses paramètres, les applications que vous avez définies sur *Exécuter en tant qu'administrateur*, vos clés si vous en ajoutez, chiffrées, et, **uniquement avec le tri par utilisation activé**, les applications que vous avez ouvertes à partir d'ici et les minutes par jour dans chaque application aGolden pendant 60 jours ; sans cela, aucune information sur l'utilisation n'est conservée et ce qu'une version antérieure a conservé est supprimé). Les applications qu'il installe se trouvent dans `C:\Users\<you>\aGolden\<App>` (ou le dossier dans *Installer les nouvelles applications dans*) ; les raccourcis dans *Menu Démarrer → aGolden* uniquement si vous l'activez. Uniquement avec la Sauvegarde activée : ses copies dans `C:\Users\<you>\aGolden\aGoldenHub\Backups` et dans le dossier ou la clé USB que vous choisissez. Sa courte liste d'erreurs (Paramètres → Journaux) dans `Settings\logs`, sur ce PC seulement, jamais envoyée. |
| **Changes to Windows** | Uniquement si vous activez *Démarrer avec Windows* : une entrée dans la liste de démarrage de votre utilisateur. La désinstallation d'une application supprime l'entrée de démarrage propre à cette application et son raccourci. Uniquement si vous choisissez un nouveau dossier vide directement sur un lecteur dans *Installer les nouvelles applications dans* : ses permissions sont définies uniquement pour votre compte (`icacls.exe`). Seulement si vous appuyez sur *Où se trouve l'app → Déplacer…* et acceptez : le `.exe` d'aGoldenHub est copié dans le dossier choisi, son entrée de démarrage et vos raccourcis vers lui (bureau, menu Démarrer, barre des tâches) pointent vers la nouvelle copie, et l'ancien fichier est supprimé. |
| **Entrée du menu Démarrer** | Windows en reçoit une pour l'application la première fois qu'elle affiche un avis. À chaque démarrage, l'application vérifie que cette entrée (et une copie épinglée à la barre des tâches) ouvre le `.exe` que vous gardez, pour que son icône et l'entrée fonctionnent encore après une mise à jour. Rien d'autre dans le menu Démarrer n'est touché. |
| **Programs it starts** | Les applications que vous ouvrez. Son propre assistant `aghelper.exe` (liste les programmes en cours d'exécution, ferme une application et, uniquement si *Exécuter en tant qu'administrateur* est activé pour cette application, l'ouvre via l'invite *Exécuter en tant qu'administrateur* de Windows). `icacls.exe` (uniquement pour un nouveau dossier sur un lecteur, comme ci-dessus). Le propre `taskkill.exe` de Windows via PowerShell's *Exécuter en tant qu'administrateur*, uniquement lorsqu'une application que vous mettez à jour, désinstallez, arrêtez ou fermez de force n'a pas pu être fermée par un autre moyen (voir ci-dessous). |
| **Administrator rights** | aGoldenHub lui-même ne s'exécute jamais en tant qu'administrateur. L'invite Windows apparaît uniquement dans deux cas : *Exécuter en tant qu'administrateur* (désactivé, par application) l'ouvre via celle-ci, à chaque fois ; et lorsqu'une application que vous mettez à jour, désinstallez, arrêtez ou fermez de force n'a pas pu être fermée par sa note ou en la terminant, le Hub demande une fois de la terminer (**Non** la laisse en cours d'exécution et l'indique). |

### Linux
| | |
|---|---|
| **Reads** | Uniquement si *Trier mes applications en fonction de leur utilisation* est activé : le nom du programme en premier, toutes les 30 secondes. La liste des programmes en cours d'exécution (pour afficher quelles applications aGolden sont ouvertes). `~/Applications`, le Bureau, les Téléchargements et les Documents, un seul niveau de profondeur, en recherchant uniquement les noms `.AppImage` des applications aGolden. |
| **Writes** | `~/aGolden/aGoldenHub/Settings` (sa liste, les paramètres, vos clés si vous en ajoutez, chiffrées, et, uniquement avec le tri par utilisation activé, les minutes par jour dans chaque application aGolden sur 60 jours). Les applications qu'il installe vont dans `~/Applications`; les entrées de menu d'applications dans `~/.local/share/applications` uniquement si vous l'activez. Uniquement avec la Sauvegarde activée : ses copies dans `~/aGolden/aGoldenHub/Backups` et dans le dossier ou la clé USB que vous choisissez. Sa courte liste d'erreurs (Paramètres → Journaux) dans `Settings/logs`, sur ce PC seulement, jamais envoyée. |
| **Changes to your system** | Uniquement si vous activez *Démarrer à la connexion* : un fichier dans `~/.config/autostart`, supprimé lorsque vous le désactivez. Seulement si vous appuyez sur *Où se trouve l'app → Déplacer…* et acceptez : l'AppImage est copiée dans le dossier choisi, son fichier de démarrage automatique pointe vers la nouvelle copie, et l'ancien fichier est supprimé. |
| **Administrator rights** | Jamais demandé. |

### Android
| | |
|---|---|
| **Lit** | Quelles applications aGolden sont installées. La durée d'utilisation de chacune, uniquement si vous accordez l'accès *Usage* dans les paramètres Android. |
| **Écrit** | Son propre stockage privé, et le fichier `.apk` téléchargé lors de l'installation. Seulement si la sauvegarde est activée : des copies de ses paramètres dans le dossier que vous choisissez. |
| **Permissions** | Internet ; installer et désinstaller des applications (Android demande à chaque fois) ; notifications (demandé uniquement lorsque vous activez *M'informer des mises à jour*) ; s'exécuter au démarrage et tâches en arrière-plan (uniquement pour les notifications ou la mise à jour automatique en root) ; accès Usage (uniquement si vous l'accordez). Il ne peut voir que les 4 applications publiques aGolden. |
| **Root (facultatif)** | Uniquement si vous l'autorisez dans votre gestionnaire root : installe les mises à jour avec `pm install` pour qu'Android ne demande pas à chaque fois. |

## Ce qu'il envoie sur Internet

**Par lui-même :** rien. **Internet** (Paramètres → IA/Internet) est désactivé au départ : tant que vous ne l'activez pas, rien de ce qui suit ne se produit, sauf *M'informer des mises à jour* si vous l'activez (son propre interrupteur). Avec Internet activé, il vérifie uniquement lorsque vous appuyez sur *Vérifier les mises à jour* (Windows et Linux) ou effectuez un glissement vers le bas (Android), ou quelques fois par jour si vous activez *M'informer des mises à jour*. Rien ne s'installe tout seul, sauf : immédiatement après une vérification que vous avez lancée, si *Installer immédiatement lorsque j'appuie sur Vérifier les mises à jour* est activé ; et sur Android avec root et *Mettre à jour mes applications automatiquement* activé. Sur Android, *M'informer des mises à jour* attend aussi Internet. Les nouveautés ne sont lues toutes seules que si vous activez *Lire les nouveautés tout seul après une mise à jour*.

- **Sous Windows,** le correcteur orthographique intégré est désactivé, donc aucun dictionnaire orthographique n'est téléchargé à l'ouverture de l'application.

Tout le reste ne se produit que lorsque vous utilisez la fonctionnalité :

- **Vérifications de mise à jour :** sous Windows et Linux, il lit la dernière version de chaque application à partir de la page de publication de cette application sur `github.com` (l'adresse du "dernier lancement") et demande à `api.github.com` uniquement pour une application dont la version a changé, le lien du fichier, sa taille et son SHA-256. Sur Android, il demande à `api.github.com` à chaque fois. Les applications sont les dépôts publics aGolden (les dépôts `agolden…-public`, et `agoldendiagnose-app` sous Windows). Pas de compte, pas de jeton. GitHub limite les requêtes effectuées sans compte (60 par heure et par adresse réseau) ; lorsque cette limite est atteinte, le Hub l'indique, avec l'heure à laquelle réessayer.
- **Installer / Mettre à jour / Mettre à jour tout :** télécharge le fichier `.exe`, `.AppImage` ou `.apk` de cette application à partir de sa publication GitHub (le lien de téléchargement propre de la publication sur `github.com`, ou celui fourni par `api.github.com`) ; GitHub envoie ensuite le fichier depuis son hébergeur de fichiers, une adresse `githubusercontent.com`. Cela ne se produit que lorsque vous appuyez sur le bouton (ou immédiatement après une vérification que vous avez lancée, si *Installer immédiatement* est activé). Son SHA-256 est vérifié par rapport à celui de GitHub avant d'être utilisé.
- **✨ Nouveautés (facultatif, l'IA démarre sur Désactivé) :** récupère la liste des modifications (messages de commit) entre votre version et la dernière version sur GitHub, et l'envoie à l'IA que vous avez choisie : `api.anthropic.com` (Claude, votre clé), `openrouter.ai` (OpenRouter, votre clé), l'adresse que vous avez saisie (Autre service, votre clé) ou `127.0.0.1:11434` (Ollama sur cet ordinateur : rien n'en sort). Avec *Lire les nouveautés tout seul après une mise à jour* activé (désactivé au départ), cela se fait aussi une fois après chaque mise à jour, sans appuyer ; si l'IA est sur Désactivé, seul GitHub est interrogé et les notes sont affichées telles quelles.
- **Configuration de l'IA :** la liste des modèles provient de `openrouter.ai`, de l'adresse que vous avez saisie (son `/models`) ou d'Ollama sur cet ordinateur ; **Tester la connexion** envoie une courte question au service que vous avez choisi.
- **Sauvegarde vers WebDAV / Nextcloud (facultatif, désactivé) :** chaque copie va à l'adresse que vous avez saisie, avec votre nom d'utilisateur et votre mot de passe, uniquement lorsqu'Internet est activé.

- **La carte et la barre aGoldenHub** (Paramètres → aGoldenHub) : la carte affiche l'une des autres applications publiques aGolden, avec un lien vers
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) ; **Afficher la barre aGoldenHub en bas de l'application** (désactivée par défaut) ajoute une barre qui parcourt ces applications. Les deux sont
  des liens simples : rien n'est chargé ou envoyé tant que vous n'en cliquez pas sur un.

C'est la liste complète des adresses dans le code. Il n'y a pas de compte, pas de publicités, pas d'analyses et pas de serveur de journaux. Une clé que vous ajoutez reste sur votre appareil (chiffrée) et ne va qu'au service auquel elle est destinée ; ce que ce service facture figure sur votre propre compte chez lui.

## Fenêtres contextuelles et fenêtres de commande

Chaque question et message est une fenêtre contextuelle propre à l'application, avec son propre aspect. Une fenêtre de commande n'apparaît que dans deux cas, et une fenêtre contextuelle intégrée l'indique d'abord, avec ce qu'elle fait : lors de l'installation d'une mise à jour (**Mise à jour vers v…**, **Forcer la mise à jour**, ou **Installer immédiatement lorsque je clique sur Vérifier les mises à jour** : l'invite de commande de Windows attend que l'application se ferme, place la nouvelle version à la place de l'ancien .exe, rouvre l'application et se ferme elle-même), et pour **Réinitialiser l'application** / **Désinstaller** dans la Zone de danger (elle termine le travail une fois que l'application a fermé).

**Forcer la fermeture** (proposée lorsque vous ouvrez une deuxième copie alors qu'une autre est déjà ouverte) : si la copie ouverte s'exécute en tant qu'administrateur et que Windows refuse de la fermer, une fenêtre contextuelle l'indique et demande confirmation. Ce n'est qu'après avoir cliqué sur **Oui** que l'application démarre Windows PowerShell une seule fois, sans fenêtre, pour demander à Windows les droits d'administrateur (Windows affiche sa propre question) et ferme cette copie ; rien d'autre n'est exécuté. **Non** laisse tout tel quel.

La question **Quitter … ?** (affichée lorsque **Demander avant de quitter** est activée) comporte une case à cocher **Ne plus demander** : la cocher et cliquer sur **Quitter** désactive **Demander avant de quitter**, et les Paramètres permettent de le réactiver. Aucune autre fenêtre contextuelle ne comporte une telle case ; la Zone de danger et tout ce qui déplace ou supprime des fichiers demandent à chaque fois.

## Vérifier par vous-même

- **Le code :** tout ce sur quoi l'application fonctionne se trouve dans ce dépôt (`desktop/` et `ui/` pour Windows et Linux, `android/` pour Android).
- **Construit par GitHub :** chaque version est créée par GitHub Actions à partir de ce code ([`.github/workflows/build.yml`](.github/workflows/build.yml)), sur les propres machines de GitHub ; rien n'est téléchargé manuellement. Chaque version indique le commit et renvoie vers la construction exacte.
- **Attestations signées :** GitHub signe un enregistrement de la construction qui a créé chaque fichier. Avec l'[GitHub CLI](https://cli.github.com) :

  ```
  gh attestation verify aGoldenHub.exe -R SirGoldenTaco/agoldenhub-public
  gh attestation verify aGoldenHub.apk -R SirGoldenTaco/agoldenhub-public
  gh attestation verify aGoldenHub.AppImage -R SirGoldenTaco/agoldenhub-public
  ```

- **SHA-256 et VirusTotal :** chaque version liste le SHA-256 de chaque fichier et renvoie vers l'analyse VirusTotal (environ 70 moteurs antivirus).
- **Avertissements antivirus :** certains moteurs antivirus peuvent signaler le fichier `.exe` Windows car il télécharge et installe d'autres applications et se met à jour automatiquement. Son attestation de build et son SHA-256 ci-dessus montrent qu'il s'agit exactement du fichier que GitHub a construit à partir de ce code. Le faux positif a été signalé.
- **Aucun serveur de logs :** l'application n'a aucune adresse pour envoyer des logs ou des rapports.
- **La clé de signature Android** appartient uniquement aux éditions publiques aGolden ; son certificat ne mentionne aucune personne (`CN=aGolden public edition`).
- **Construisez-le vous-même :** bifurquez le dépôt et exécutez le workflow *Build apps*, ou sur votre PC :

  Windows (Node.js 22) :

  ```
  cd desktop
  mkdir web & copy ..\ui\index.html web\index.html
  npm install
  npm run dist
  ```

Linux (Node.js 22) :

  ```
  cd desktop
  mkdir -p web && cp ../ui/index.html web/index.html
  npm install
  npm run dist:linux
  ```

Android (JDK 17, Android SDK, Gradle 8.9) :

  ```
  cd android
  gradle :app:assembleRelease
  ```

## Removing it

> ⚠️ **Réinitialiser l'application** et **Désinstaller** sont irréversibles : ils suppriment l'emplacement où elle a trouvé vos applications, son historique de mises à jour, ses paramètres et vos clés. Les applications qu'elle a installées restent jusqu'à ce que vous les désinstalliez, tout comme les copies de la Sauvegarde (`Backups`, et les endroits que vous avez choisis) : supprimez-les vous-même si vous voulez qu'elles disparaissent.

**Depuis l'application :** Paramètres → **Zone de danger** (rouge foncé, repliée jusqu'à ce que vous l'ouvriez). Appuyez sur un bouton 3 fois, puis l'application
vous demande une fois de plus et affiche exactement ce qui sera supprimé et ce qui restera ; rien ne se passe tant que vous ne dites pas Oui.

- **Réinitialiser l'application** vide son dossier `Settings` et l'ouvre à nouveau.
- **Désinstaller** supprime ses dossiers `Settings` et `bin`, ses raccourcis et au démarrage avec Windows (Linux : à la connexion), puis vous indique
  où se trouve le .exe (il est également supprimé uniquement s'il se trouve dans son propre dossier ; sinon, supprimez-le vous-même). Les applications qu'elle
  a installées restent. Sur Android, Désinstaller ouvre l'écran de désinstallation propre à Android.

**Manuellement :**

**Windows :** Fermez-la (également depuis la barre d'état système) et supprimez `aGoldenHub.exe` où vous l'avez placé, puis `C:\Users\<you>\aGolden\aGoldenHub`
et le dossier *Menu Démarrer → aGolden* si vous souhaitez supprimer ses paramètres et ses raccourcis. Les applications qu'elle a installées restent jusqu'à ce que vous les désinstalliez
(depuis le Hub, ou en supprimant leur dossier dans `C:\Users\<you>\aGolden`, ou `%LOCALAPPDATA%\Programs\<App>` pour les installations plus anciennes).
**Mettre à jour tout** met à jour aGoldenHub en dernier. Les paramètres contiennent un journal des mises à jour (les 500 dernières lignes, **Effacer le journal**).

**Linux :** Fermez-la (également depuis la barre d'état système) et supprimez `aGoldenHub.AppImage`, puis `~/aGolden/aGoldenHub`. Les applications qu'elle a installées restent dans
`~/Applications` jusqu'à ce que vous les désinstalliez. Si vous avez activé *Démarrer à la connexion*, désactivez-le d'abord (ou supprimez son fichier dans
`~/.config/autostart`). Une clé conservée dans votre trousseau système y reste jusqu'à ce que vous la supprimiez avec l'application de trousseau de votre bureau.

**Android :** Désinstallez-la comme n'importe quelle application (appuyez longuement sur son icône → Désinstaller) ; ses données sont supprimées avec elle.

## Notes

- Windows 10 / 11 (64-bit), Linux (64-bit) et Android 10 ou plus récent.
- Le tri par utilisation est désactivé jusqu'à ce que vous l'activiez ; sur Android, il nécessite également l'accès *Utilisation*.
- Projet personnel, fourni tel quel, sans garantie.
- Vous avez trouvé un bug ? [Ouvrez un problème](../../issues/new/choose) (veuillez ne pas y inclure de données personnelles). Un problème de sécurité ? Consultez le fichier [SECURITY.md](.github/SECURITY.md). Dans l'app : **Paramètres → Proposer une idée ou signaler un bug** (ouvre cette page ; l'app elle-même n'envoie rien).

## Quoi de neuf

Consultez [CHANGELOG.md](CHANGELOG.md). Chaque version liste également les fichiers modifiés depuis la précédente, avec un lien vers la comparaison ligne par ligne.

## Licence

[MIT](LICENSE).

## À propos

Toutes les applications aGolden au même endroit, sur Windows, Linux et Android : ce qui est installé, quelle version, les nouveautés, et un seul clic pour les installer, ouvrir, mettre à jour ou désinstaller. Pas de compte, pas de suivi.
