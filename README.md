# OFEK (2.2.5)

[![Install with Pinokio](https://badges.pinokio.co/install.svg)](https://pinokio.co/resolve?url=https://github.com/OFEKAPP/ofek-pinokio)

![OFEK](icon.png)

**A free and playful tool that helps you use LTX-2, on Apple Silicon Macs. Created by Joseph, a film production technician.**

Also on Hugging Face: [OFEKAPP/OFEK](https://huggingface.co/OFEKAPP/OFEK) · For kids: [OFEKAPP/OFEK-Kids](https://huggingface.co/OFEKAPP/OFEK-Kids)

Instagram: [@ofekapp](https://www.instagram.com/ofekapp/)

OFEK's brain, **NOA4B**, comes in a single file.

*Un outil gratuit et ludique qui t'aide à utiliser LTX-2, sur les Mac Apple Silicon. Créé par Joseph, technicien en production cinématographique.*

## What it does / Ce que fait OFEK

LTX-2 from Lightricks is a remarkable video model: all the credit for the images goes to it. OFEK helps you use it, in a
playful way: instead of searching for your words, you tick ideas (a character, a place, a period, a light, a camera move) and
OFEK writes the prompt for LTX. Or you let OFEK choose for you. The video is made by LTX, on your Mac: OFEK does not control
its content and is not responsible for it.

LTX-2 de Lightricks est un modèle vidéo remarquable : tout le mérite des images lui revient. OFEK t'aide à l'utiliser, de façon
ludique : au lieu de chercher tes mots, tu coches des idées (un personnage, un lieu, une époque, une lumière, un mouvement de
caméra) et OFEK écrit le prompt pour LTX. Ou tu le laisses choisir pour toi. La vidéo, c'est LTX qui la fait, sur ton Mac : OFEK
ne contrôle pas son contenu et n'en est pas responsable.

Every video is made by an AI: say so when you share it, and never make a video of a real person without their consent.
Chaque vidéo est faite par une IA : dis-le quand tu la partages, et ne fais jamais la vidéo d'une personne réelle sans son accord.

## How to use / Comment s'en servir

1. **Install** — read and accept the licences window, then OFEK downloads its code, its Python environments and its models.
   This is a large download: it can take a while. / Lis et accepte la fenêtre des licences, puis OFEK télécharge son code, ses
   environnements Python et ses modèles. C'est un gros téléchargement : ça peut prendre un moment.
2. **Start**, then **Open OFEK**. / **Start**, puis **Open OFEK**.
3. **Update** — gets the latest OFEK. Your videos, projects and models are kept. Pinokio shows **Update** only when OFEK is
   stopped, so: / Récupère la dernière version d'OFEK. Tes vidéos, tes projets et les modèles sont gardés. Pinokio n'affiche
   **Update** que quand OFEK est arrêté, donc :
   - if OFEK is running, click the small **■** next to **Terminal** to stop it; / si OFEK tourne, clique sur le petit **■** à
     côté de **Terminal** pour l'arrêter ;
   - click **Update** and wait for « OFEK is installed »; / clique sur **Update** et attends « OFEK is installed » ;
   - click **Start** (if nothing happens, click **▶ Run** at the top), then **Open OFEK**. / clique sur **Start** (si rien ne
     se passe, clique sur **▶ Run** en haut), puis sur **Open OFEK**.
4. **Reset** — if something breaks: reinstalls only the Python environments (your videos, projects and models are kept), then
   click **Install**. / En cas de souci : réinstalle seulement les environnements Python (vidéos, projets et modèles gardés),
   puis clique sur **Install**.

Your shots are in this launcher's folder, in `app/sorties` (one folder per render), and your exports in `app/exports`.
Tes plans sont dans le dossier de ce lanceur, dans `app/sorties` (un dossier par rendu), et tes exports dans `app/exports`.

## Requirements / Ce qu'il faut

- A Mac with Apple Silicon (M1 or later) and at least 16 GB of memory. / Un Mac Apple Silicon (M1 ou plus récent) avec au moins
  16 Go de mémoire.
- macOS 14 (Sonoma) or later. / macOS 14 (Sonoma) ou plus récent.
- About 60 GB of free disk space. / Environ 60 Go libres sur le disque.
- Render time measured on a 16 GB Mac: about 10 minutes for a 5-second shot at 768 pixels wide. / Temps de rendu mesuré sur un
  Mac de 16 Go : environ 10 minutes pour un plan de 5 secondes en 768 pixels de large.

## Privacy / Vie privée

OFEK runs only on your Mac. It listens only on 127.0.0.1 (your own computer). Once an hour at most, it reads the latest version number on
GitHub, for the "Update available" button; nothing about you or your work is sent.
OFEK ne tourne que sur ton Mac. Il n'écoute que 127.0.0.1 (ton propre ordinateur). Une fois par heure au plus, il lit sur GitHub le numéro
de la dernière version, pour le bouton « Mise à jour disponible » ; rien sur toi ni sur ton travail n'est envoyé.

## Licences

Each model keeps its own licence: see the NOTICE file in OFEK's folder.
Chaque modèle garde sa licence : voir le fichier NOTICE dans le dossier d'OFEK.

OFEK © 2026 Joseph. Some rights reserved: documentation and assets under CC BY-NC-ND 4.0; the code is proprietary.
Certains droits réservés : documentation et visuels sous CC BY-NC-ND 4.0 ; le code est propriétaire.
