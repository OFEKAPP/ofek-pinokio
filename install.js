module.exports = {
  requires: {
    bundle: "ai",
  },
  run: [
    {
      when: "{{platform !== 'darwin' || arch !== 'arm64'}}",
      method: "shell.run",
      params: {
        message: "printf 'Error%s\\n' ': OFEK needs a Mac with Apple Silicon (M1 or later). / OFEK demande un Mac Apple Silicon (M1 ou plus recent).'"
      }
    },
    {
      method: "input",
      params: {
        title: "OFEK — Licences",
        description: "OFEK is free. It installs on your Mac: LTX-2.3 by Lightricks (LTX-2 Community License) and style LoRAs credited to their authors. The videos are made by LTX, an AI, on your Mac: OFEK does not control their content. Say it is AI when you share a video, and never make a video of a real person without their consent. By continuing, you accept these licences. — OFEK est gratuit. Il installe sur ton Mac les modèles ci-dessus, chacun sous sa licence. Les vidéos sont faites par LTX, une IA, sur ton Mac : OFEK ne contrôle pas leur contenu. Dis que c'est de l'IA quand tu partages une vidéo, et ne fais jamais la vidéo d'une personne réelle sans son accord. En continuant, tu acceptes ces licences."
      }
    },
    {
      method: "shell.run",
      params: {
        message: "mkdir -p app/.ofek/dl && (test -f app/.ofek/dl/ofek.tar.gz || hf download OFEKAPP/OFEK ofek.tar.gz --local-dir app/.ofek/dl) && tar -xzf app/.ofek/dl/ofek.tar.gz -C app && rm -f app/.ofek/dl/ofek.tar.gz || printf 'Error%s\\n' ': a download failed. Check your Internet connection, then click Install again. / Un telechargement a echoue. Verifie ta connexion Internet, puis clique de nouveau sur Install.'"
      }
    },
    {
      method: "shell.run",
      params: {
        path: "app",
        message: "bash installer.sh"
      }
    },
    {
      method: "notify",
      params: {
        html: "OFEK is installed: click \"Start\" in the left menu. / OFEK est installé : clique sur « Start » dans le menu de gauche."
      }
    }
  ]
}
