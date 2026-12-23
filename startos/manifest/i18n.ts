// The listing is translated; BitcoinTX itself is English-only and produces US
// (IRS) tax forms, which each long description says.
export const short = {
  en_US:
    'Bitcoin tax tracker for multiple wallets and exchanges, with optional AI entry',
  es_ES:
    'Control fiscal de Bitcoin para múltiples monederos y exchanges, con IA opcional',
  de_DE:
    'Bitcoin-Steuer-Tracker für mehrere Wallets und Börsen, KI-Erfassung optional',
  pl_PL:
    'Rozliczanie podatków od Bitcoina dla wielu portfeli i giełd, opcjonalnie z AI',
  fr_FR:
    'Suivi fiscal Bitcoin pour portefeuilles et plateformes multiples, IA en option',
}

export const long = {
  en_US:
    "BitcoinTX is a Bitcoin tax tracker for your self-custody wallets, exchange accounts and banks, each wallet and exchange with its own cost basis. From 2025, cost basis is figured wallet by wallet and account by account; unless you identify the coins you sell, first in, first out within each, by the date first acquired (Treas. Reg. §1.1012-1(j)). It keeps double-entry books with per-wallet FIFO cost basis (in a self-custody wallet you can choose which coins leave, if you chose them when they left) and fills IRS Form 8949 and Schedule D, including the Form 1099-DA boxes for each exchange. It imports an exchange's CSV export, ready-made for River or by matching another's columns, and leaves out rows already in your ledger. A change to the figures of an earlier tax year, one you may already have filed, shows what changes and asks first; BitcoinTX copies your ledger before saving it. Optional AI entry, off until you turn it on: connect an AI assistant over MCP to enter transactions from pasted exchange emails, wallet history or plain English, with a preview before anything is saved. BitcoinTX sends your ledger nowhere, and a local model keeps AI entry on your own hardware too (a cloud AI sends what it reads to its provider). Prices can come from your own mempool server, and nothing is contacted until you choose. The app is in English and produces US (IRS) tax forms. BitcoinTX is software, not tax, legal or financial advice. It works from the records you enter: check its figures with a tax professional before you file.",
  es_ES:
    'BitcoinTX es una herramienta fiscal de Bitcoin para tus monederos de autocustodia, cuentas de exchange y bancos, cada monedero y cada exchange con su propio coste base. A partir de 2025, el coste base se calcula monedero por monedero y cuenta por cuenta; salvo que identifiques las monedas que vendes, se aplica la regla de primero en entrar, primero en salir dentro de cada uno, según la fecha en que se adquirieron por primera vez (Treas. Reg. §1.1012-1(j)). Lleva la contabilidad por partida doble, con coste base FIFO por monedero (en un monedero de autocustodia puedes elegir qué monedas salen, si las elegiste cuando salieron), y rellena el formulario 8949 y el Schedule D del IRS, incluidas las casillas del formulario 1099-DA de cada exchange. Importa el CSV exportado de un exchange, ya preparado para River o asignando las columnas de otro, y omite las filas que ya están en tu libro contable. Un cambio en las cifras de un ejercicio fiscal anterior, que quizá ya hayas declarado, muestra qué cambia y pregunta antes; BitcoinTX copia tu libro contable antes de guardarlo. Registro opcional por IA, desactivado hasta que lo actives: conecta un asistente de IA mediante MCP para registrar transacciones a partir de correos de exchanges que pegues, historiales de monederos o texto libre, con una vista previa antes de guardar nada. BitcoinTX no envía tu libro contable a ninguna parte, y un modelo local mantiene también el registro por IA en tu propio hardware (una IA en la nube envía lo que lee a su proveedor). Los precios pueden venir de tu propio servidor mempool, y no se contacta nada hasta que elijas. La aplicación está en inglés y genera formularios fiscales de EE. UU. (IRS). BitcoinTX es software, no asesoramiento fiscal, legal ni financiero. Trabaja con los registros que introduces: revisa sus cifras con un profesional fiscal antes de presentar tu declaración.',
  de_DE:
    'BitcoinTX ist ein Bitcoin-Steuer-Tracker für deine Self-Custody-Wallets, Börsenkonten und Banken, jede Wallet und jede Börse mit eigenen Anschaffungskosten. Ab 2025 werden die Anschaffungskosten Wallet für Wallet und Konto für Konto ermittelt; sofern du die Coins, die du verkaufst, nicht identifizierst, gilt innerhalb jeder Wallet und jedes Kontos das First-in-first-out-Prinzip, nach dem Datum der ersten Anschaffung (Treas. Reg. §1.1012-1(j)). Es nutzt doppelte Buchführung mit Anschaffungskosten nach FIFO pro Wallet (in einer Self-Custody-Wallet kannst du wählen, welche Coins abgehen, sofern du sie schon beim Abgang gewählt hast) und füllt IRS-Formular 8949 und Schedule D aus, samt den Feldern für Formular 1099-DA je Börse. Es importiert den CSV-Export einer Börse, fertig eingerichtet für River oder durch Zuordnen der Spalten einer anderen, und lässt Zeilen aus, die schon in deinem Journal stehen. Eine Änderung an den Zahlen eines früheren Steuerjahrs, für das du vielleicht schon eine Erklärung abgegeben hast, zeigt, was sich ändert, und fragt zuerst; BitcoinTX kopiert dein Journal, bevor es speichert. Optionale KI-Erfassung, aus, bis du sie einschaltest: Über MCP kannst du einen KI-Assistenten anbinden, der Transaktionen aus eingefügten Börsen-E-Mails, Wallet-Verläufen oder freiem Text erfasst und vor dem Speichern eine Vorschau zeigt. BitcoinTX sendet dein Journal nirgendwohin, und mit einem lokalen Modell bleibt auch die KI-Erfassung auf deiner eigenen Hardware (eine Cloud-KI sendet, was sie liest, an ihren Anbieter). Kurse können von deinem eigenen mempool-Server kommen, und nichts wird kontaktiert, bevor du wählst. Die App ist auf Englisch und erstellt US-Steuerformulare (IRS). BitcoinTX ist Software, keine Steuer-, Rechts- oder Finanzberatung. Es arbeitet mit deinen Eingaben: Lass seine Zahlen vor der Abgabe von einem Steuerberater prüfen.',
  pl_PL:
    'BitcoinTX to narzędzie do rozliczania podatków od Bitcoina dla Twoich portfeli niekustodialnych, kont na giełdach i banków, z osobnym kosztem nabycia dla każdego portfela i każdej giełdy. Od 2025 r. koszt nabycia ustala się osobno dla każdego portfela i każdego konta; o ile nie wskażesz, które monety sprzedajesz, w obrębie każdego z nich obowiązuje zasada „pierwsze weszło, pierwsze wyszło” według daty pierwszego nabycia (Treas. Reg. §1.1012-1(j)). Prowadzi ewidencję metodą podwójnego zapisu, z kosztem nabycia FIFO dla każdego portfela (w portfelu niekustodialnym możesz wybrać, które monety wychodzą, jeśli zostały wybrane w chwili wyjścia), i wypełnia formularz IRS 8949 oraz Schedule D, w tym pola formularza 1099-DA dla każdej giełdy. Importuje eksport CSV z giełdy (gotowe mapowanie dla River, dla innych przypisanie kolumn), pomijając wiersze, które już są w Twojej księdze. Przed zmianą wyliczeń wcześniejszego roku podatkowego, być może już rozliczonego, pokazuje, co się zmieni, pyta o zgodę i robi kopię Twojej księgi. Opcjonalne wprowadzanie przez AI, wyłączone, dopóki go nie włączysz: przez MCP możesz podłączyć asystenta AI, który wprowadza transakcje z wklejonych e-maili z giełd, historii portfeli lub zwykłego tekstu i przed zapisaniem pokazuje podgląd. BitcoinTX nigdzie nie wysyła Twojej księgi, a z modelem lokalnym także wprowadzanie przez AI zostaje na Twoim sprzęcie (AI w chmurze wysyła to, co czyta, do swojego dostawcy). Ceny mogą pochodzić z Twojego własnego serwera mempool i nic nie jest kontaktowane, dopóki nie wybierzesz. Aplikacja jest w języku angielskim i tworzy formularze podatkowe USA (IRS). BitcoinTX to oprogramowanie, a nie porada podatkowa, prawna ani finansowa. Działa na podstawie Twoich wpisów: przed złożeniem zeznania sprawdź jego wyliczenia z doradcą podatkowym.',
  fr_FR:
    'BitcoinTX est un outil fiscal Bitcoin pour vos portefeuilles en auto-garde, comptes de plateforme et banques, chaque portefeuille et plateforme avec son coût d’acquisition. À partir de 2025, le coût d’acquisition se calcule portefeuille par portefeuille et compte par compte ; sauf si vous identifiez les bitcoins que vous vendez, la règle du premier entré, premier sorti s’applique au sein de chacun, selon la date de première acquisition (Treas. Reg. §1.1012-1(j)). Il tient une comptabilité en partie double, avec un coût d’acquisition FIFO par portefeuille (dans un portefeuille en auto-garde, vous pouvez choisir les bitcoins qui sortent, si vous l’avez fait à leur sortie), et remplit le formulaire 8949 et le Schedule D (IRS), cases 1099-DA de chaque plateforme comprises. Il importe le CSV d’une plateforme (réglage prêt pour River, sinon colonnes à associer) et ignore les lignes déjà enregistrées. Avant de modifier les chiffres d’une année fiscale antérieure, peut-être déjà déclarée, il montre ce qui change, demande confirmation et copie votre registre. Saisie par IA facultative, désactivée tant que vous ne l’activez pas : un assistant IA connecté via MCP saisit les transactions depuis des e-mails de plateformes collés, un historique de portefeuille ou du texte libre, avec un aperçu avant d’enregistrer. BitcoinTX n’envoie votre registre nulle part ; un modèle local garde aussi la saisie par IA sur votre propre matériel (une IA cloud envoie ce qu’elle lit à son fournisseur). Les prix peuvent venir de votre propre serveur mempool ; rien n’est contacté avant votre choix. L’application, en anglais, produit des formulaires fiscaux américains (IRS). BitcoinTX est un logiciel, pas un conseil fiscal, juridique ou financier. Il s’appuie sur vos saisies : faites vérifier ses chiffres par un fiscaliste avant de déclarer.',
}

export const mempoolDescription = {
  en_US:
    'Optional: your own source of Bitcoin prices and the block height, when you choose My Mempool on this server in Price Source & Privacy',
  es_ES:
    'Opcional: tu propia fuente de precios de bitcoin y de la altura de bloque, si eliges Mi Mempool en este servidor en Fuente de precios y privacidad',
  de_DE:
    'Optional: deine eigene Quelle für Bitcoin-Kurse und die Blockhöhe, wenn du unter Kursquelle & Datenschutz Mein Mempool auf diesem Server wählst',
  pl_PL:
    'Opcjonalnie: własne źródło cen bitcoina i wysokości bloku, gdy w Źródło cen i prywatność wybierzesz Mój Mempool na tym serwerze',
  fr_FR:
    'Facultatif : votre propre source de prix du bitcoin et de hauteur de bloc, si vous choisissez Mon Mempool sur ce serveur dans Source des prix et confidentialité',
}

export const torDescription = {
  en_US:
    "Optional: carries requests to public price sites when you turn on Tor in Price Source & Privacy, so they don't see your IP address, unless you let BitcoinTX download Bitstamp's price history without Tor",
  es_ES:
    'Opcional: transporta las solicitudes a los sitios públicos de precios si activas Tor en Fuente de precios y privacidad, para que no vean tu dirección IP, salvo que permitas que BitcoinTX descargue el historial de precios de Bitstamp sin Tor',
  de_DE:
    'Optional: leitet Anfragen an öffentliche Kursseiten weiter, wenn du Tor unter Kursquelle & Datenschutz einschaltest, sodass sie deine IP-Adresse nicht sehen, außer du lässt BitcoinTX den Preisverlauf von Bitstamp ohne Tor herunterladen',
  pl_PL:
    'Opcjonalnie: przekazuje zapytania do publicznych serwisów z cenami, gdy włączysz Tor w Źródło cen i prywatność, więc nie widzą Twojego adresu IP, chyba że pozwolisz BitcoinTX pobrać historię cen z Bitstampu bez Tora',
  fr_FR:
    'Facultatif : achemine les requêtes vers les sites publics de prix quand vous activez Tor dans Source des prix et confidentialité, pour qu’ils ne voient pas votre adresse IP, sauf si vous laissez BitcoinTX télécharger l’historique des prix de Bitstamp sans Tor',
}

// Asked before a 1.x install downloads 2.0 (index.ts's preDownloadAlert). The
// app's screen names stay in English, as the release notes keep them.
export const backupsFirst = {
  en_US:
    "**Make a StartOS backup of BitcoinTX** before updating, and download BitcoinTX's own backup (Settings, Backup & Restore): you need one of them to go back to 1.x.",
  es_ES:
    '**Haz una copia de seguridad de BitcoinTX en StartOS** antes de actualizar, y descarga también la copia propia de BitcoinTX (Settings, Backup & Restore): necesitas una de las dos para volver a la 1.x.',
  de_DE:
    '**Erstelle eine StartOS-Sicherung von BitcoinTX**, bevor du aktualisierst, und lade auch die eigene Sicherung von BitcoinTX herunter (Settings, Backup & Restore): Du brauchst eines davon, um zu 1.x zurückzukehren.',
  pl_PL:
    '**Zrób kopię zapasową BitcoinTX w StartOS** przed aktualizacją i pobierz też własną kopię zapasową BitcoinTX (Settings, Backup & Restore): jedna z nich jest potrzebna, aby wrócić do 1.x.',
  fr_FR:
    '**Faites une sauvegarde StartOS de BitcoinTX** avant la mise à jour, et téléchargez aussi la sauvegarde propre à BitcoinTX (Settings, Backup & Restore) : il vous en faut une pour revenir à la 1.x.',
}
