import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

/** 2.0.4:1: a package revision; BitcoinTX itself is unchanged. */
export const current = VersionInfo.of({
  version: '2.0.4:1',
  releaseNotes: {
    en_US:
      'Connect an AI Assistant lists only addresses your AI app can reach from another computer.',
    es_ES:
      'Conectar un asistente de IA muestra solo direcciones a las que tu aplicación de IA puede llegar desde otro ordenador.',
    de_DE:
      'KI-Assistenten verbinden zeigt nur Adressen, die deine KI-App von einem anderen Computer aus erreicht.',
    pl_PL:
      'Połącz asystenta AI pokazuje tylko adresy, do których aplikacja AI dociera z innego komputera.',
    fr_FR:
      'Connecter un assistant IA n’affiche que les adresses que votre application d’IA peut joindre depuis un autre ordinateur.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
