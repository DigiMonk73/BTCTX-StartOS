import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

const CHANGELOG =
  'https://github.com/DigiMonk73/BTCTX-MCP/blob/v2.0.4/docs/CHANGELOG.md'

/**
 * 2.0.4:0, the fourth maintenance update of 2.0. 2.0.3:0 carries a migration
 * (the Recalculate Ledger task), so it keeps its own file, v2.0.3_0.ts, and
 * this one is written anew (Start9's versions.md, "When to Create a New
 * Version File"), with no migration of its own: nothing 2.0.4 changes reaches
 * a saved figure through a recalculation. The notes cover what changed since
 * 2.0.3:0, which the community registry serves: what to do after updating,
 * that the IRS's draft 2026 forms now stay until BitcoinTX has the final
 * ones, each tax-figures fix with what the user saw, which tax years and what
 * to do, the other fixes and the known issues. Start9's rule: what a user
 * observes, never how it was done, and never the minimum StartOS; ours:
 * never which BitcoinTX versions had a bug (startos/AGENTS.md).
 */
export const current = VersionInfo.of({
  version: '2.0.4:0',
  releaseNotes: {
    en_US: `BitcoinTX 2.0.4 is a maintenance update. It keeps the IRS's draft 2026 forms until BitcoinTX has the final ones, fixes four bugs that could make a tax figure wrong (below, each with who could be affected and what to do), and fixes a few smaller bugs.

**Before you update**

- **Coming from a version older than 2.0.3?** Read the notes of the versions in between first: [2.0.3's](https://github.com/DigiMonk73/BTCTX-MCP/blob/v2.0.3/docs/CHANGELOG.md) fixes can change a figure, and after the update a task asks once for Recalculate Ledger (open Settings > Ledger Review in BitcoinTX first: it lists each transaction whose figures would move); [2.0.2's](https://github.com/DigiMonk73/BTCTX-MCP/blob/v2.0.2/docs/CHANGELOG.md) and [2.0.1's](https://github.com/DigiMonk73/BTCTX-MCP/blob/v2.0.1/docs/CHANGELOG.md) timezone fixes can ask you to correct some times. From 1.x, also [2.0.0's](https://github.com/DigiMonk73/BTCTX-MCP/releases/tag/v2.0.0): 2.0 changes how your ledger is stored, and StartOS can't undo it by itself, so make a StartOS backup of BitcoinTX and keep it, as it's your way back to 1.x.

**What to do after updating**

- **Reload any BitcoinTX page left open** in a browser.
- **If you use an AI connector**, update it: in your AI app's configuration, change the version after btctx-mcp== to 2.0.4, as Settings > Connect an AI Assistant gives it, then restart the AI app.
- Then see the fixes below: most ledgers need nothing more.

**The 2026 IRS forms**

- **The IRS's drafts stay until BitcoinTX has the final forms.** The IRS hasn't published the final 2026 Form 8949 and Schedule D yet, so Reports offers the IRS's drafts of them, marked DRAFT — DO NOT FILE on every page. It now keeps offering them after 1 January, until you have a BitcoinTX with the final forms: a draft is still useful if the final forms are late. Never file a draft. Once the year is over, Reports says the forms are still drafts.
- A newer BitcoinTX brings the final forms once the IRS has published them (usually in December or January): update when one is offered.
- A BitcoinTX not updated to this version stops offering 2026's drafts on 1 January (UTC: the evening of 31 December in the Americas), and has no 2026 IRS forms from then until it is updated.
- The Complete Tax Report and Transaction History work for any year.

**New**

- **The question before a change to an earlier tax year says more for a Transfer of bitcoin dated before 2025.** Adding, editing or deleting one can make BitcoinTX work an old sale out from other coins than a return you filed for 2024 or earlier used, so the question adds: "This can change which coins your filed returns used, so check those years against what you filed." The question itself, and every figure, stay as they were.

**Fixes that can change a figure**

- **An inheritance left without a value was valued the evening before the date of death, in the Americas.** A blank value took bitcoin's price at 00:00 UTC on the date of death: 7 pm the day before in New York, 4 pm in Los Angeles. It now takes the price at noon on the date of death in your tax timezone; where BitcoinTX has no hourly price for that moment, the date's own 00:00 UTC price, as before. That value is the coins' cost basis, so it decides the gain or loss in the tax year they're sold or spent, or pay a network fee; never the holding period or income. Nothing changes by itself when you update: a value already saved stays, and Recalculate Ledger never prices it again. An inheritance you add from now on takes the new price, and so does a saved one when you change its date of death, amount or account.
  - **What to do:** if the estate valued the coins (its tax return, a Schedule A of Form 8971 it gave you, or an appraisal for a state's inheritance tax), type that value as the Cost Basis: it's the value the tax rules look to, and BitcoinTX never changes a typed value. If you have none and want a saved inheritance at the noon price, type that value yourself.
- **An exchange's file with a column named twice** was read from one of the two columns without a word, so where they differ, a row's date, amount, dollars or fee came from one of them, in any tax year. Such a file is now refused, naming the column and where it is. No exchange format BitcoinTX reads names a column twice: it takes a file edited by hand, or two files joined side by side. Nothing already in a ledger changes.
  - **What to do:** if you imported an exchange's file you had edited or joined in a spreadsheet, compare a few of its rows' dates and amounts with BitcoinTX's Transactions list.
- **BitcoinTX's own CSV import read some hand-made files without a word**, in any tax year: a column named twice took its last value; a time without a timezone that your tax timezone's clocks skip or repeat (02:30 on the day daylight saving time starts, 01:30 on the day it ends) was read as the first of its two readings, an hour that may be the wrong one, which moves that hour's price and, near midnight, the day; and a date such as 05/03/2024 was read as May 3, with no note that a file writing the day first means 5 March. Now a column named twice refuses the file, naming the column; such a time refuses its row, with both readings to choose from; and a warning in the preview names the rows whose date reads two ways (it is still read month first). A row of only commas, what a spreadsheet writes for a blank line, is skipped instead of refusing the whole file. BitcoinTX's own export writes none of these.
  - **What to do:** if you imported a file you made by hand with dates written with slashes, or with times and no timezone, compare a few of its rows' dates and amounts with BitcoinTX's Transactions list.
- **The AI connector read two kinds of date without a note**, in any tax year: a time in the hour the clocks change, as above, and a date such as 05/03/2024. Both are now refused, with the two readings, and the AI is told to ask you which it is.
  - **What to do:** update the AI connector (above). If an AI entered rows for you from a source that writes dates with slashes, or times without a timezone, compare those rows' dates with the source.

**Other fixes** (no figure changes)

- For a year it has no IRS forms for, Reports says that a newer BitcoinTX brings them once the IRS has published them, instead of asking you to update for forms the newest BitcoinTX may not have yet.
- Ledger Review writes money as the rest of BitcoinTX does ($50,000.00), and each row has an Edit button that opens its transaction. Its advice for a value left blank or $0, when public price sites are reached through Tor, now says what the Edit form says.
- The screen where you match a file's columns says when the header names a column twice, and which columns they are.
- A save refused for too little BTC names the transaction left short, its wallet or exchange and its date: "Not enough BTC to sell 1.00000000 BTC from Exchange BTC on 2025-06-01".
- The Complete Tax Report's note on self-employment income also prints for a year with mining Rewards.
- A list or a report asked for while a save holds the database answers "BitcoinTX is busy saving something: try again in a moment."
- The question before a change to an earlier tax year: its line about a choice of coins now reaches a screen reader and the AI connector, and shows for an add in a year you ticked "Don't ask again" for.
- A date at the very edge of the calendar (year 1 or 9999) now gets the same plain-words refusal from the AI connector and the River import as from the form.
- **Security:** includes the latest security fixes of the software it's built on.

**Known issues**

- Only on a ledger holding a row whose value is blank in the database (blanked by hand, or left by an old version in a ledger not recalculated since), a save can need a second try, and a value dated after the price history's last hour can take the day's price, marked, instead of the hour's. Ledger Review lists such a value, and you can apply the hour's price there.
- BitcoinTX can't yet match a Form 1099-DA that lists a transfer's or a gift's network fee, or a fee without its withdrawal, on Form 8949: the Complete Tax Report says how to correct it by hand.
- Ledger Review doesn't yet list an inheritance saved at the old 00:00 UTC price: the fix above says what to do.

[Everything in 2.0.4](${CHANGELOG})`,
    es_ES: `BitcoinTX 2.0.4 es una actualización de mantenimiento. Mantiene los borradores del IRS de los formularios de 2026 hasta que BitcoinTX tenga los definitivos, corrige cuatro errores que podían hacer incorrecta una cifra fiscal (abajo, cada uno con a quién puede afectar y qué hacer) y corrige algunos errores menores.

**Antes de actualizar**

- **¿Vienes de una versión anterior a la 2.0.3?** Lee antes las notas de las versiones intermedias: las correcciones de [la 2.0.3](https://github.com/DigiMonk73/BTCTX-MCP/blob/v2.0.3/docs/CHANGELOG.md) pueden cambiar una cifra, y después de actualizar una tarea pide una vez Recalcular el libro contable (abre antes Settings > Ledger Review en BitcoinTX: muestra cada transacción cuyas cifras cambiarían); las correcciones horarias de [la 2.0.2](https://github.com/DigiMonk73/BTCTX-MCP/blob/v2.0.2/docs/CHANGELOG.md) y de [la 2.0.1](https://github.com/DigiMonk73/BTCTX-MCP/blob/v2.0.1/docs/CHANGELOG.md) pueden pedirte que corrijas algunas horas. Desde la 1.x, también [las de la 2.0.0](https://github.com/DigiMonk73/BTCTX-MCP/releases/tag/v2.0.0): la 2.0 cambia cómo se guarda tu libro contable, y StartOS no puede deshacerlo por sí solo, así que haz una copia de seguridad de BitcoinTX en StartOS y guárdala, porque es tu forma de volver a la 1.x.

**Después de actualizar**

- **Vuelve a cargar cualquier página de BitcoinTX que haya quedado abierta** en un navegador.
- **Si usas un conector de IA**, actualízalo: en la configuración de tu aplicación de IA, cambia la versión que sigue a btctx-mcp== por 2.0.4, como la da Settings > Connect an AI Assistant, y reinicia la aplicación de IA.
- Después mira las correcciones de abajo: la mayoría de los libros contables no necesitan nada más.

**Los formularios del IRS de 2026**

- **Los borradores del IRS se mantienen hasta que BitcoinTX tenga los formularios definitivos.** El IRS aún no ha publicado el formulario 8949 ni el Schedule D definitivos de 2026, así que Reports ofrece los borradores del IRS, marcados DRAFT — DO NOT FILE en cada página. Ahora los sigue ofreciendo después del 1 de enero, hasta que tengas un BitcoinTX con los formularios definitivos: un borrador sigue siendo útil si los definitivos se retrasan. No presentes nunca un borrador. Cuando el año ha terminado, Reports dice que los formularios siguen siendo borradores.
- Un BitcoinTX más nuevo trae los formularios definitivos cuando el IRS los haya publicado (normalmente en diciembre o enero): actualiza cuando se ofrezca uno.
- Un BitcoinTX que no se actualice a esta versión deja de ofrecer los borradores de 2026 el 1 de enero (UTC: la tarde del 31 de diciembre en América), y desde entonces no tiene formularios del IRS de 2026 hasta que se actualice.
- El Complete Tax Report y el Transaction History funcionan para cualquier año.

**Novedades**

- **La pregunta previa a un cambio en un año fiscal anterior dice más para un Transfer de bitcoin con fecha anterior a 2025.** Añadir, editar o borrar uno puede hacer que BitcoinTX calcule una venta antigua con otras monedas que las que usó una declaración que presentaste para 2024 o antes, así que la pregunta añade: "This can change which coins your filed returns used, so check those years against what you filed." La pregunta en sí, y todas las cifras, quedan como estaban.

**Correcciones que pueden cambiar una cifra**

- **Una herencia dejada sin valor se valoraba la tarde anterior a la fecha de fallecimiento, en América.** Un valor vacío tomaba el precio del bitcoin a las 00:00 UTC de la fecha de fallecimiento: las 7 de la tarde del día anterior en Nueva York, las 4 de la tarde en Los Ángeles. Ahora toma el precio del mediodía de la fecha de fallecimiento en tu zona horaria fiscal; donde BitcoinTX no tiene precio por hora para ese momento, el de las 00:00 UTC de esa fecha, como antes. Ese valor es la base de coste de las monedas, así que decide la ganancia o la pérdida en el año fiscal en que se venden o se gastan, o pagan una comisión de red; nunca el periodo de tenencia ni los ingresos. Nada cambia por sí solo al actualizar: un valor ya guardado se queda, y Recalcular el libro contable nunca lo valora de nuevo. Una herencia que añadas a partir de ahora toma el precio nuevo, y también una guardada cuando cambias su fecha de fallecimiento, su cantidad o su cuenta.
  - **Qué hacer:** si la sucesión valoró las monedas (su declaración de impuestos, un Schedule A del Form 8971 que te entregó, o una tasación para el impuesto de sucesiones de un estado), escribe ese valor como Cost Basis: es el valor al que atienden las reglas fiscales, y BitcoinTX nunca cambia un valor escrito. Si no tienes ninguno y quieres una herencia guardada al precio del mediodía, escribe tú ese valor.
- **El archivo de un exchange con una columna nombrada dos veces** se leía de una de las dos columnas sin avisar, así que, donde difieren, la fecha, la cantidad, los dólares o la comisión de una fila venían de una de ellas, en cualquier año fiscal. Un archivo así se rechaza ahora, indicando la columna y dónde está. Ningún formato de exchange que BitcoinTX lee nombra una columna dos veces: hace falta un archivo editado a mano, o dos archivos unidos uno junto a otro. Nada de lo que ya está en un libro contable cambia.
  - **Qué hacer:** si importaste el archivo de un exchange que habías editado o unido en una hoja de cálculo, compara las fechas y las cantidades de algunas de sus filas con la lista Transactions de BitcoinTX.
- **La importación CSV propia de BitcoinTX leía sin avisar algunos archivos hechos a mano**, en cualquier año fiscal: una columna nombrada dos veces tomaba su último valor; una hora sin zona horaria que los relojes de tu zona horaria fiscal saltan o repiten (las 02:30 del día en que empieza el horario de verano, la 01:30 del día en que termina) se leía como la primera de sus dos lecturas, una hora que puede ser la equivocada, lo que cambia el precio de esa hora y, cerca de la medianoche, el día; y una fecha como 05/03/2024 se leía como el 3 de mayo, sin avisar de que un archivo que escribe primero el día quiere decir el 5 de marzo. Ahora una columna nombrada dos veces hace que se rechace el archivo, indicando la columna; una hora así hace que se rechace su fila, con las dos lecturas para elegir; y un aviso en la vista previa indica las filas cuya fecha se lee de dos formas (se sigue leyendo con el mes primero). Una fila con solo comas, lo que una hoja de cálculo escribe para una línea en blanco, se omite en lugar de hacer que se rechace todo el archivo. La exportación propia de BitcoinTX no escribe ninguna de estas.
  - **Qué hacer:** si importaste un archivo hecho a mano con fechas escritas con barras, o con horas sin zona horaria, compara las fechas y las cantidades de algunas de sus filas con la lista Transactions de BitcoinTX.
- **El conector de IA leía dos tipos de fecha sin avisar**, en cualquier año fiscal: una hora dentro de la hora en que cambian los relojes, como arriba, y una fecha como 05/03/2024. Ahora ambas se rechazan, con las dos lecturas, y a la IA se le indica que te pregunte cuál es.
  - **Qué hacer:** actualiza el conector de IA (arriba). Si una IA añadió filas por ti desde una fuente que escribe las fechas con barras, o las horas sin zona horaria, compara las fechas de esas filas con la fuente.

**Otras correcciones** (ninguna cifra cambia)

- Para un año del que no tiene formularios del IRS, Reports dice que un BitcoinTX más nuevo los trae cuando el IRS los haya publicado, en lugar de pedirte que actualices para obtener formularios que quizá el BitcoinTX más reciente aún no tenga.
- Ledger Review escribe el dinero como el resto de BitcoinTX ($50,000.00), y cada fila tiene un botón Edit que abre su transacción. Su consejo para un valor vacío o de $0, cuando los sitios públicos de precios se consultan a través de Tor, dice ahora lo mismo que el formulario de edición.
- La pantalla en la que relacionas las columnas de un archivo avisa cuando el encabezado nombra una columna dos veces, y dice qué columnas son.
- Un guardado rechazado por falta de BTC nombra la transacción que se queda corta, su monedero o exchange y su fecha: "Not enough BTC to sell 1.00000000 BTC from Exchange BTC on 2025-06-01".
- La nota del Complete Tax Report sobre los ingresos del trabajo por cuenta propia también se imprime para un año con Rewards de minería.
- Una lista o un informe pedido mientras un guardado ocupa la base de datos responde "BitcoinTX is busy saving something: try again in a moment."
- La pregunta previa a un cambio en un año fiscal anterior: su línea sobre una elección de monedas llega ahora a un lector de pantalla y al conector de IA, y se muestra al añadir en un año para el que marcaste "Don't ask again".
- Una fecha en el límite mismo del calendario (el año 1 o el 9999) recibe ahora del conector de IA y de la importación de River el mismo rechazo en palabras sencillas que del formulario.
- **Seguridad:** incluye las últimas correcciones de seguridad del software sobre el que está construido.

**Problemas conocidos**

- Solo en un libro contable con una fila cuyo valor está vacío en la base de datos (vaciado a mano, o dejado por una versión antigua en un libro contable no recalculado desde entonces), un guardado puede necesitar un segundo intento, y un valor con fecha posterior a la última hora del historial de precios puede tomar el precio del día, marcado, en lugar del de la hora. Ledger Review muestra un valor así, y allí puedes aplicar el precio de la hora.
- BitcoinTX aún no puede cuadrar en el formulario 8949 un Form 1099-DA que incluya la comisión de red de una transferencia o de un regalo, o una comisión sin su retirada: el Complete Tax Report dice cómo corregirlo a mano.
- Ledger Review aún no muestra una herencia guardada al antiguo precio de las 00:00 UTC: la corrección de arriba dice qué hacer.

[Todo lo que trae la 2.0.4](${CHANGELOG})`,
    de_DE: `BitcoinTX 2.0.4 ist ein Wartungsupdate. Es behält die Entwürfe des IRS für die Formulare 2026, bis BitcoinTX die endgültigen hat, behebt vier Fehler, die eine Steuerzahl falsch machen konnten (unten, jeweils mit Angaben dazu, wen es betreffen kann und was zu tun ist), und behebt einige kleinere Fehler.

**Vor dem Update**

- **Du kommst von einer Version vor 2.0.3?** Lies zuerst die Hinweise der Versionen dazwischen: Die Korrekturen von [2.0.3](https://github.com/DigiMonk73/BTCTX-MCP/blob/v2.0.3/docs/CHANGELOG.md) können eine Zahl ändern, und nach dem Update fragt eine Aufgabe einmal nach Journal neu berechnen (öffne vorher Settings > Ledger Review in BitcoinTX: Es listet jede Transaktion, deren Zahlen sich ändern würden); die Zeitzonen-Korrekturen von [2.0.2](https://github.com/DigiMonk73/BTCTX-MCP/blob/v2.0.2/docs/CHANGELOG.md) und [2.0.1](https://github.com/DigiMonk73/BTCTX-MCP/blob/v2.0.1/docs/CHANGELOG.md) können dich bitten, einige Uhrzeiten zu korrigieren. Von 1.x aus auch [die Hinweise zu 2.0.0](https://github.com/DigiMonk73/BTCTX-MCP/releases/tag/v2.0.0): 2.0 ändert, wie dein Journal gespeichert wird, und StartOS kann das nicht von selbst rückgängig machen. Erstelle also eine StartOS-Sicherung von BitcoinTX und bewahre sie auf, denn sie ist dein Weg zurück zu 1.x.

**Nach dem Update**

- **Lade jede in einem Browser offen gebliebene Seite von BitcoinTX neu.**
- **Wenn du einen KI-Connector nutzt**, aktualisiere ihn: Ändere in der Konfiguration deiner KI-App die Version nach btctx-mcp== in 2.0.4, wie Settings > Connect an AI Assistant sie angibt, und starte die KI-App neu.
- Dann sieh dir die Korrekturen unten an: Die meisten Journale brauchen nichts weiter.

**Die IRS-Formulare für 2026**

- **Die Entwürfe des IRS bleiben, bis BitcoinTX die endgültigen Formulare hat.** Der IRS hat das endgültige Formular 8949 und den endgültigen Schedule D für 2026 noch nicht veröffentlicht, daher bietet Reports die Entwürfe des IRS an, auf jeder Seite markiert mit DRAFT — DO NOT FILE. Es bietet sie jetzt auch nach dem 1. Januar an, bis du ein BitcoinTX mit den endgültigen Formularen hast: Ein Entwurf ist weiterhin nützlich, wenn die endgültigen Formulare spät kommen. Reiche nie einen Entwurf ein. Ist das Jahr vorbei, sagt Reports, dass die Formulare noch Entwürfe sind.
- Ein neueres BitcoinTX bringt die endgültigen Formulare, sobald der IRS sie veröffentlicht hat (meist im Dezember oder Januar): Aktualisiere, wenn eines angeboten wird.
- Ein BitcoinTX, das nicht auf diese Version aktualisiert wird, bietet die Entwürfe für 2026 ab dem 1. Januar (UTC: in Nord- und Südamerika am Abend des 31. Dezember) nicht mehr an und hat von da an keine IRS-Formulare für 2026, bis es aktualisiert wird.
- Der Complete Tax Report und die Transaction History funktionieren für jedes Jahr.

**Neu**

- **Die Frage vor einer Änderung in einem früheren Steuerjahr sagt mehr bei einem Bitcoin-Transfer mit einem Datum vor 2025.** Einen solchen hinzuzufügen, zu bearbeiten oder zu löschen kann dazu führen, dass BitcoinTX einen alten Verkauf aus anderen Coins berechnet, als eine Steuererklärung nutzte, die du für 2024 oder früher eingereicht hast. Die Frage ergänzt deshalb: "This can change which coins your filed returns used, so check those years against what you filed." Die Frage selbst und jede Zahl bleiben, wie sie waren.

**Korrekturen, die eine Zahl ändern können**

- **Ein Erbe ohne eingegebenen Wert wurde in Nord- und Südamerika zum Abend vor dem Todesdatum bewertet.** Ein leerer Wert nahm den Bitcoin-Preis um 00:00 UTC am Todesdatum: 19 Uhr am Vortag in New York, 16 Uhr in Los Angeles. Jetzt nimmt er den Preis vom Mittag des Todesdatums in deiner Steuer-Zeitzone; wo BitcoinTX für diesen Zeitpunkt keinen Stundenpreis hat, den Preis von 00:00 UTC dieses Datums, wie bisher. Dieser Wert ist die Kostenbasis der Coins und bestimmt damit den Gewinn oder Verlust im Steuerjahr, in dem sie verkauft oder ausgegeben werden oder eine Netzwerkgebühr zahlen; nie die Haltedauer oder das Einkommen. Durch das Update allein ändert sich nichts: Ein schon gespeicherter Wert bleibt, und Journal neu berechnen bewertet ihn nie neu. Ein Erbe, das du ab jetzt hinzufügst, nimmt den neuen Preis, ebenso ein gespeichertes, wenn du sein Todesdatum, seine Menge oder sein Konto änderst.
  - **Was zu tun ist:** Hat der Nachlass die Coins bewertet (seine Steuererklärung, ein Schedule A von Form 8971, den er dir gegeben hat, oder ein Gutachten für die Erbschaftsteuer eines Bundesstaats), gib diesen Wert als Cost Basis ein: Er ist der Wert, auf den die Steuerregeln abstellen, und BitcoinTX ändert einen eingegebenen Wert nie. Hast du keinen und möchtest ein gespeichertes Erbe zum Mittagspreis, gib diesen Wert selbst ein.
- **Die Datei einer Börse mit einer doppelt benannten Spalte** wurde ohne Meldung aus einer der beiden Spalten gelesen; wo sie sich unterscheiden, kamen Datum, Menge, Dollarbetrag oder Gebühr einer Zeile also aus einer von ihnen, in jedem Steuerjahr. Eine solche Datei wird jetzt abgelehnt, mit Angabe der Spalte und ihrer Position. Kein Börsenformat, das BitcoinTX liest, benennt eine Spalte doppelt: Dazu braucht es eine von Hand bearbeitete Datei oder zwei nebeneinander zusammengefügte Dateien. Nichts, was schon in einem Journal steht, ändert sich.
  - **Was zu tun ist:** Hast du die Datei einer Börse importiert, die du in einer Tabellenkalkulation bearbeitet oder zusammengefügt hattest, vergleiche Datum und Menge einiger ihrer Zeilen mit der Liste Transactions von BitcoinTX.
- **Der eigene CSV-Import von BitcoinTX las einige von Hand erstellte Dateien ohne Meldung**, in jedem Steuerjahr: Eine doppelt benannte Spalte nahm ihren letzten Wert; eine Uhrzeit ohne Zeitzone, die die Uhren deiner Steuer-Zeitzone überspringen oder wiederholen (02:30 am Tag, an dem die Sommerzeit beginnt, 01:30 am Tag, an dem sie endet), wurde als die erste ihrer beiden Lesarten gelesen, eine Stunde, die die falsche sein kann, was den Preis dieser Stunde und nahe Mitternacht den Tag verschiebt; und ein Datum wie 05/03/2024 wurde als 3. Mai gelesen, ohne Hinweis, dass eine Datei, die den Tag zuerst schreibt, den 5. März meint. Jetzt führt eine doppelt benannte Spalte dazu, dass die Datei abgelehnt wird, mit Angabe der Spalte; eine solche Uhrzeit dazu, dass ihre Zeile abgelehnt wird, mit beiden Lesarten zur Auswahl; und eine Warnung in der Vorschau nennt die Zeilen, deren Datum sich auf zwei Arten lesen lässt (es wird weiter mit dem Monat zuerst gelesen). Eine Zeile nur aus Kommas, wie sie eine Tabellenkalkulation für eine Leerzeile schreibt, wird übersprungen, statt dass die ganze Datei abgelehnt wird. Der eigene Export von BitcoinTX schreibt nichts davon.
  - **Was zu tun ist:** Hast du eine von Hand erstellte Datei importiert, mit Datumsangaben mit Schrägstrichen oder mit Uhrzeiten ohne Zeitzone, vergleiche Datum und Menge einiger ihrer Zeilen mit der Liste Transactions von BitcoinTX.
- **Der KI-Connector las zwei Arten von Datum ohne Hinweis**, in jedem Steuerjahr: eine Uhrzeit in der Stunde der Zeitumstellung, wie oben, und ein Datum wie 05/03/2024. Beide werden jetzt abgelehnt, mit den zwei Lesarten, und die KI wird angewiesen, dich zu fragen, welche gemeint ist.
  - **Was zu tun ist:** Aktualisiere den KI-Connector (oben). Hat eine KI für dich Zeilen aus einer Quelle eingetragen, die Datumsangaben mit Schrägstrichen oder Uhrzeiten ohne Zeitzone schreibt, vergleiche das Datum dieser Zeilen mit der Quelle.

**Weitere Korrekturen** (keine Zahl ändert sich)

- Für ein Jahr, für das es keine IRS-Formulare hat, sagt Reports, dass ein neueres BitcoinTX sie bringt, sobald der IRS sie veröffentlicht hat, statt dich zu einem Update für Formulare aufzufordern, die das neueste BitcoinTX vielleicht noch nicht hat.
- Ledger Review schreibt Geldbeträge wie der Rest von BitcoinTX ($50,000.00), und jede Zeile hat einen Edit-Button, der ihre Transaktion öffnet. Sein Rat zu einem leeren oder $0-Wert sagt jetzt, wenn öffentliche Preisseiten über Tor abgefragt werden, dasselbe wie das Bearbeitungsformular.
- Der Bildschirm, auf dem du die Spalten einer Datei zuordnest, sagt, wenn die Kopfzeile eine Spalte doppelt benennt, und welche Spalten es sind.
- Ein wegen zu wenig BTC abgelehntes Speichern nennt die Transaktion, der die Coins fehlen, ihre Wallet oder Börse und ihr Datum: "Not enough BTC to sell 1.00000000 BTC from Exchange BTC on 2025-06-01".
- Der Hinweis des Complete Tax Report zu Einkommen aus selbständiger Arbeit wird auch für ein Jahr mit Mining-Rewards gedruckt.
- Eine Liste oder ein Bericht, angefordert, während ein Speichern die Datenbank belegt, antwortet "BitcoinTX is busy saving something: try again in a moment."
- Die Frage vor einer Änderung in einem früheren Steuerjahr: Ihre Zeile zu einer Auswahl von Coins erreicht jetzt einen Screenreader und den KI-Connector und erscheint auch beim Hinzufügen in einem Jahr, für das du "Don't ask again" angekreuzt hast.
- Ein Datum ganz am Rand des Kalenders (Jahr 1 oder 9999) wird jetzt vom KI-Connector und vom River-Import mit denselben klaren Worten abgelehnt wie vom Formular.
- **Sicherheit:** enthält die neuesten Sicherheitskorrekturen der Software, auf der es aufbaut.

**Bekannte Probleme**

- Nur in einem Journal mit einer Zeile, deren Wert in der Datenbank leer ist (von Hand geleert oder von einer alten Version hinterlassen, in einem seither nicht neu berechneten Journal), kann ein Speichern einen zweiten Versuch brauchen, und ein Wert mit einem Datum nach der letzten Stunde der Preishistorie kann den Tagespreis nehmen, markiert, statt des Stundenpreises. Ledger Review listet einen solchen Wert auf, und dort kannst du den Stundenpreis anwenden.
- BitcoinTX kann ein Form 1099-DA, das die Netzwerkgebühr eines Transfers oder eines Geschenks oder eine Gebühr ohne ihre Auszahlung aufführt, auf Formular 8949 noch nicht abgleichen: Der Complete Tax Report sagt, wie man es von Hand korrigiert.
- Ledger Review listet ein Erbe, das zum alten Preis von 00:00 UTC gespeichert wurde, noch nicht auf: Die Korrektur oben sagt, was zu tun ist.

[Alles in 2.0.4](${CHANGELOG})`,
    pl_PL: `BitcoinTX 2.0.4 to aktualizacja serwisowa. Zachowuje projekty formularzy IRS na 2026 r., dopóki BitcoinTX nie będzie miał ostatecznych, poprawia cztery błędy, które mogły zafałszować wynik podatkowy (poniżej, przy każdym to, kogo może dotyczyć i co zrobić), i poprawia kilka mniejszych błędów.

**Przed aktualizacją**

- **Przechodzisz z wersji starszej niż 2.0.3?** Najpierw przeczytaj informacje o wersjach pośrednich: poprawki z [2.0.3](https://github.com/DigiMonk73/BTCTX-MCP/blob/v2.0.3/docs/CHANGELOG.md) mogą zmienić wynik, a po aktualizacji zadanie poprosi raz o Przelicz księgę (najpierw otwórz Settings > Ledger Review w BitcoinTX: pokazuje każdą transakcję, której wartości by się zmieniły); poprawki stref czasowych z [2.0.2](https://github.com/DigiMonk73/BTCTX-MCP/blob/v2.0.2/docs/CHANGELOG.md) i [2.0.1](https://github.com/DigiMonk73/BTCTX-MCP/blob/v2.0.1/docs/CHANGELOG.md) mogą poprosić Cię o poprawienie niektórych godzin. Z 1.x także [informacje o 2.0.0](https://github.com/DigiMonk73/BTCTX-MCP/releases/tag/v2.0.0): wersja 2.0 zmienia sposób zapisu Twojej księgi, a StartOS nie cofnie tego sam, więc zrób kopię zapasową BitcoinTX w StartOS i zachowaj ją, bo to Twoja droga powrotu do 1.x.

**Po aktualizacji**

- **Odśwież każdą stronę BitcoinTX pozostawioną otwartą** w przeglądarce.
- **Jeśli używasz łącznika AI**, zaktualizuj go: w konfiguracji aplikacji AI zmień wersję po btctx-mcp== na 2.0.4, tak jak podaje ją Settings > Connect an AI Assistant, i uruchom aplikację AI ponownie.
- Potem przeczytaj poprawki poniżej: większość ksiąg nie potrzebuje niczego więcej.

**Formularze IRS na 2026 r.**

- **Projekty IRS zostają, dopóki BitcoinTX nie będzie miał ostatecznych formularzy.** IRS nie opublikował jeszcze ostatecznego formularza 8949 ani Schedule D na 2026 r., więc Reports oferuje projekty IRS, oznaczone DRAFT — DO NOT FILE na każdej stronie. Teraz oferuje je także po 1 stycznia, dopóki nie masz BitcoinTX z ostatecznymi formularzami: projekt nadal się przydaje, jeśli ostateczne formularze się spóźniają. Nigdy nie składaj projektu. Gdy rok się skończy, Reports mówi, że formularze to wciąż projekty.
- Nowszy BitcoinTX przyniesie ostateczne formularze, gdy IRS je opublikuje (zwykle w grudniu lub styczniu): zaktualizuj, gdy zostanie zaoferowany.
- BitcoinTX niezaktualizowany do tej wersji przestaje 1 stycznia (UTC: wieczorem 31 grudnia w obu Amerykach) oferować projekty na 2026 r. i od tego dnia nie ma formularzy IRS na 2026 r., dopóki nie zostanie zaktualizowany.
- Complete Tax Report i Transaction History działają dla każdego roku.

**Nowości**

- **Pytanie przed zmianą we wcześniejszym roku podatkowym mówi więcej przy Transfer bitcoina z datą sprzed 2025 r.** Dodanie, edycja lub usunięcie takiego wpisu może sprawić, że BitcoinTX wyliczy dawną sprzedaż z innych monet niż te, których użyło zeznanie złożone przez Ciebie za 2024 r. lub wcześniej, więc pytanie dodaje: "This can change which coins your filed returns used, so check those years against what you filed." Samo pytanie i wszystkie wyniki pozostają bez zmian.

**Poprawki, które mogą zmienić wynik**

- **Spadek pozostawiony bez wartości był wyceniany na wieczór przed dniem śmierci, w obu Amerykach.** Pusta wartość brała cenę bitcoina z 00:00 UTC w dniu śmierci: to 19:00 poprzedniego dnia w Nowym Jorku, 16:00 w Los Angeles. Teraz bierze cenę z południa w dniu śmierci w Twojej podatkowej strefie czasowej; tam, gdzie BitcoinTX nie ma ceny godzinowej dla tego momentu, cenę z 00:00 UTC tego dnia, jak dotąd. Ta wartość to podstawa kosztowa monet, więc decyduje o zysku lub stracie w roku podatkowym, w którym zostaną sprzedane lub wydane albo pokryją opłatę sieciową; nigdy o okresie posiadania ani o dochodzie. Sama aktualizacja niczego nie zmienia: wartość już zapisana zostaje, a Przelicz księgę nigdy nie wycenia jej ponownie. Spadek dodany od teraz bierze nową cenę, podobnie jak zapisany, gdy zmienisz jego dzień śmierci, ilość lub konto.
  - **Co zrobić:** jeśli monety zostały wycenione w ramach spadku (jego zeznanie podatkowe, przekazany Ci Schedule A do Form 8971 albo wycena na potrzeby stanowego podatku od spadków), wpisz tę wartość jako Cost Basis: to wartość, na którą patrzą przepisy podatkowe, a BitcoinTX nigdy nie zmienia wpisanej wartości. Jeśli jej nie masz i chcesz, by zapisany spadek miał cenę z południa, wpisz tę wartość samodzielnie.
- **Plik giełdy z kolumną nazwaną dwa razy** był odczytywany z jednej z dwóch kolumn bez słowa, więc tam, gdzie się różnią, data, ilość, kwota w dolarach lub opłata wiersza pochodziły z jednej z nich, w każdym roku podatkowym. Taki plik jest teraz odrzucany, ze wskazaniem kolumny i jej położenia. Żaden format giełdy, który czyta BitcoinTX, nie nazywa kolumny dwa razy: potrzeba do tego pliku edytowanego ręcznie albo dwóch plików połączonych obok siebie. Nic, co już jest w księdze, się nie zmienia.
  - **Co zrobić:** jeśli importowałeś plik giełdy, który edytowałeś lub łączyłeś w arkuszu kalkulacyjnym, porównaj daty i ilości kilku jego wierszy z listą Transactions w BitcoinTX.
- **Własny import CSV BitcoinTX odczytywał bez słowa niektóre pliki tworzone ręcznie**, w każdym roku podatkowym: kolumna nazwana dwa razy brała ostatnią wartość; godzina bez strefy czasowej, którą zegary Twojej podatkowej strefy czasowej pomijają lub powtarzają (02:30 w dniu rozpoczęcia czasu letniego, 01:30 w dniu jego zakończenia), była odczytywana jako pierwsze z dwóch możliwych odczytań, czyli godzina, która może być błędna, co zmienia cenę tej godziny, a w pobliżu północy dzień; a data taka jak 05/03/2024 była odczytywana jako 3 maja, bez uwagi, że plik zapisujący najpierw dzień oznacza 5 marca. Teraz kolumna nazwana dwa razy powoduje odrzucenie pliku, ze wskazaniem kolumny; taka godzina powoduje odrzucenie wiersza, z oboma odczytaniami do wyboru; a ostrzeżenie w podglądzie wskazuje wiersze, których datę da się odczytać na dwa sposoby (nadal jest odczytywana z miesiącem na początku). Wiersz z samych przecinków, jaki arkusz kalkulacyjny zapisuje dla pustej linii, jest pomijany zamiast powodować odrzucenie całego pliku. Własny eksport BitcoinTX nie zapisuje żadnej z tych rzeczy.
  - **Co zrobić:** jeśli importowałeś plik utworzony ręcznie, z datami zapisanymi z ukośnikami albo z godzinami bez strefy czasowej, porównaj daty i ilości kilku jego wierszy z listą Transactions w BitcoinTX.
- **Łącznik AI odczytywał dwa rodzaje dat bez żadnej uwagi**, w każdym roku podatkowym: godzinę przypadającą w godzinie zmiany czasu, jak wyżej, oraz datę taką jak 05/03/2024. Obie są teraz odrzucane, z dwoma odczytaniami, a AI dostaje polecenie, by zapytać Cię, o które chodzi.
  - **Co zrobić:** zaktualizuj łącznik AI (powyżej). Jeśli AI wprowadzała za Ciebie wiersze ze źródła, które zapisuje daty z ukośnikami albo godziny bez strefy czasowej, porównaj daty tych wierszy ze źródłem.

**Inne poprawki** (żaden wynik się nie zmienia)

- Dla roku, dla którego nie ma formularzy IRS, Reports mówi, że nowszy BitcoinTX przyniesie je, gdy IRS je opublikuje, zamiast prosić o aktualizację po formularze, których najnowszy BitcoinTX może jeszcze nie mieć.
- Ledger Review zapisuje kwoty tak jak reszta BitcoinTX ($50,000.00), a każdy wiersz ma przycisk Edit, który otwiera jego transakcję. Jego rada dla wartości pustej lub $0, gdy publiczne serwisy cenowe są odpytywane przez Tor, mówi teraz to samo co formularz edycji.
- Ekran, na którym dopasowujesz kolumny pliku, mówi, gdy nagłówek nazywa kolumnę dwa razy, i które to kolumny.
- Zapis odrzucony z powodu zbyt małej ilości BTC wskazuje transakcję, której zabrakło monet, jej portfel lub giełdę i jej datę: "Not enough BTC to sell 1.00000000 BTC from Exchange BTC on 2025-06-01".
- Uwaga Complete Tax Report o dochodzie z samozatrudnienia jest drukowana także dla roku z Rewards z kopania.
- Lista lub raport, o które poproszono, gdy zapis zajmuje bazę danych, odpowiada "BitcoinTX is busy saving something: try again in a moment."
- Pytanie przed zmianą we wcześniejszym roku podatkowym: jego wiersz o wyborze monet dociera teraz do czytnika ekranu i do łącznika AI oraz pokazuje się przy dodawaniu w roku, dla którego zaznaczyłeś "Don't ask again".
- Data na samym skraju kalendarza (rok 1 lub 9999) jest teraz odrzucana przez łącznik AI i import z River tymi samymi prostymi słowami co przez formularz.
- **Bezpieczeństwo:** zawiera najnowsze poprawki bezpieczeństwa oprogramowania, na którym jest zbudowany.

**Znane problemy**

- Tylko w księdze z wierszem, którego wartość jest pusta w bazie danych (wyczyszczona ręcznie albo pozostawiona przez starą wersję w księdze nieprzeliczanej od tamtej pory), zapis może wymagać drugiej próby, a wartość z datą późniejszą niż ostatnia godzina historii cen może wziąć cenę dnia, oznaczoną, zamiast ceny godziny. Ledger Review wymienia taką wartość i można tam zastosować cenę godziny.
- BitcoinTX nie potrafi jeszcze dopasować na formularzu 8949 Form 1099-DA, który podaje opłatę sieciową transferu lub prezentu albo opłatę bez jej wypłaty: Complete Tax Report mówi, jak poprawić to ręcznie.
- Ledger Review nie wymienia jeszcze spadku zapisanego po dawnej cenie z 00:00 UTC: poprawka powyżej mówi, co zrobić.

[Wszystko w 2.0.4](${CHANGELOG})`,
    fr_FR: `BitcoinTX 2.0.4 est une mise à jour de maintenance. Elle garde les brouillons de l’IRS pour les formulaires 2026 jusqu’à ce que BitcoinTX ait les définitifs, corrige quatre bugs qui pouvaient fausser un chiffre fiscal (ci-dessous, chacun avec qui peut être concerné et que faire), et corrige quelques bugs mineurs.

**Avant la mise à jour**

- **Vous venez d’une version antérieure à la 2.0.3 ?** Lisez d’abord les notes des versions intermédiaires : les corrections de [la 2.0.3](https://github.com/DigiMonk73/BTCTX-MCP/blob/v2.0.3/docs/CHANGELOG.md) peuvent changer un chiffre, et après la mise à jour une tâche demande une fois de Recalculer le registre (ouvrez d’abord Settings > Ledger Review dans BitcoinTX : il liste chaque transaction dont les chiffres changeraient) ; les corrections des fuseaux horaires de [la 2.0.2](https://github.com/DigiMonk73/BTCTX-MCP/blob/v2.0.2/docs/CHANGELOG.md) et de [la 2.0.1](https://github.com/DigiMonk73/BTCTX-MCP/blob/v2.0.1/docs/CHANGELOG.md) peuvent vous demander de corriger certaines heures. Depuis la 1.x, aussi [celles de la 2.0.0](https://github.com/DigiMonk73/BTCTX-MCP/releases/tag/v2.0.0) : la 2.0 change la façon dont votre registre est enregistré, et StartOS ne peut pas l’annuler tout seul, alors faites une sauvegarde StartOS de BitcoinTX et gardez-la, car c’est votre chemin de retour vers la 1.x.

**Après la mise à jour**

- **Rechargez toute page de BitcoinTX restée ouverte** dans un navigateur.
- **Si vous utilisez un connecteur IA**, mettez-le à jour : dans la configuration de votre application d’IA, remplacez la version qui suit btctx-mcp== par 2.0.4, comme l’indique Settings > Connect an AI Assistant, puis redémarrez l’application d’IA.
- Puis lisez les corrections ci-dessous : la plupart des registres n’ont besoin de rien d’autre.

**Les formulaires de l’IRS pour 2026**

- **Les brouillons de l’IRS restent jusqu’à ce que BitcoinTX ait les formulaires définitifs.** L’IRS n’a pas encore publié le formulaire 8949 ni le Schedule D définitifs de 2026 ; Reports propose donc les brouillons de l’IRS, marqués DRAFT — DO NOT FILE sur chaque page. Il continue maintenant de les proposer après le 1er janvier, jusqu’à ce que vous ayez un BitcoinTX avec les formulaires définitifs : un brouillon reste utile si les formulaires définitifs tardent. Ne déposez jamais un brouillon. Une fois l’année terminée, Reports dit que les formulaires sont encore des brouillons.
- Un BitcoinTX plus récent apporte les formulaires définitifs une fois que l’IRS les a publiés (en général en décembre ou en janvier) : mettez à jour quand il est proposé.
- Un BitcoinTX qui n’est pas mis à jour vers cette version cesse de proposer les brouillons de 2026 le 1er janvier (UTC : le soir du 31 décembre sur le continent américain), et n’a plus de formulaires de l’IRS pour 2026 jusqu’à sa mise à jour.
- Le Complete Tax Report et le Transaction History fonctionnent pour toute année.

**Nouveautés**

- **La question posée avant un changement dans une année fiscale antérieure en dit plus pour un Transfer de bitcoin daté d’avant 2025.** En ajouter, en modifier ou en supprimer un peut amener BitcoinTX à calculer une ancienne vente à partir d’autres bitcoins que ceux qu’a utilisés une déclaration que vous avez déposée pour 2024 ou avant ; la question ajoute donc : "This can change which coins your filed returns used, so check those years against what you filed." La question elle-même, et tous les chiffres, restent tels qu’ils étaient.

**Corrections qui peuvent changer un chiffre**

- **Un héritage laissé sans valeur était valorisé la veille au soir de la date de décès, sur le continent américain.** Une valeur vide prenait le prix du bitcoin à 00:00 UTC à la date de décès : 19 h la veille à New York, 16 h à Los Angeles. Elle prend maintenant le prix de midi à la date de décès dans votre fuseau horaire fiscal ; là où BitcoinTX n’a pas de prix horaire pour ce moment, le prix de 00:00 UTC de cette date, comme avant. Cette valeur est la base de coût des bitcoins : elle décide donc du gain ou de la perte de l’année fiscale où ils sont vendus ou dépensés, ou paient des frais de réseau ; jamais de la durée de détention ni d’un revenu. Rien ne change tout seul à la mise à jour : une valeur déjà enregistrée reste, et Recalculer le registre ne la valorise jamais de nouveau. Un héritage que vous ajoutez désormais prend le nouveau prix, de même qu’un héritage enregistré quand vous changez sa date de décès, son montant ou son compte.
  - **Que faire :** si la succession a évalué les bitcoins (sa déclaration fiscale, un Schedule A du Form 8971 qu’elle vous a remis, ou une expertise pour les droits de succession d’un État), saisissez cette valeur comme Cost Basis : c’est la valeur que retiennent les règles fiscales, et BitcoinTX ne change jamais une valeur saisie. Si vous n’en avez pas et voulez un héritage enregistré au prix de midi, saisissez cette valeur vous-même.
- **Le fichier d’une plateforme d’échange avec une colonne nommée deux fois** était lu dans l’une des deux colonnes sans rien dire : là où elles diffèrent, la date, le montant, les dollars ou les frais d’une ligne venaient donc de l’une d’elles, pour toute année fiscale. Un tel fichier est maintenant refusé, en nommant la colonne et son emplacement. Aucun format de plateforme d’échange que BitcoinTX lit ne nomme une colonne deux fois : il faut un fichier modifié à la main, ou deux fichiers réunis côte à côte. Rien de ce qui est déjà dans un registre ne change.
  - **Que faire :** si vous avez importé le fichier d’une plateforme d’échange que vous aviez modifié ou réuni dans un tableur, comparez les dates et les montants de quelques-unes de ses lignes avec la liste Transactions de BitcoinTX.
- **L’import CSV propre à BitcoinTX lisait sans rien dire certains fichiers faits à la main**, pour toute année fiscale : une colonne nommée deux fois prenait sa dernière valeur ; une heure sans fuseau horaire que les horloges de votre fuseau horaire fiscal sautent ou répètent (02:30 le jour où l’heure d’été commence, 01:30 le jour où elle finit) était lue comme la première de ses deux lectures, une heure qui peut être la mauvaise, ce qui change le prix de cette heure et, près de minuit, le jour ; et une date comme 05/03/2024 était lue comme le 3 mai, sans signaler qu’un fichier qui écrit le jour en premier veut dire le 5 mars. Maintenant, une colonne nommée deux fois fait refuser le fichier, en nommant la colonne ; une telle heure fait refuser sa ligne, avec les deux lectures au choix ; et un avertissement dans l’aperçu nomme les lignes dont la date se lit de deux façons (elle reste lue mois en premier). Une ligne faite seulement de virgules, ce qu’un tableur écrit pour une ligne vide, est ignorée au lieu de faire refuser tout le fichier. L’export propre à BitcoinTX n’écrit rien de tout cela.
  - **Que faire :** si vous avez importé un fichier fait à la main avec des dates écrites avec des barres obliques, ou des heures sans fuseau horaire, comparez les dates et les montants de quelques-unes de ses lignes avec la liste Transactions de BitcoinTX.
- **Le connecteur IA lisait deux sortes de date sans le signaler**, pour toute année fiscale : une heure dans l’heure où les horloges changent, comme ci-dessus, et une date comme 05/03/2024. Les deux sont maintenant refusées, avec les deux lectures, et l’IA est invitée à vous demander laquelle est la bonne.
  - **Que faire :** mettez à jour le connecteur IA (ci-dessus). Si une IA a saisi pour vous des lignes à partir d’une source qui écrit les dates avec des barres obliques, ou les heures sans fuseau horaire, comparez les dates de ces lignes avec la source.

**Autres corrections** (aucun chiffre ne change)

- Pour une année dont il n’a pas les formulaires de l’IRS, Reports dit qu’un BitcoinTX plus récent les apporte une fois que l’IRS les a publiés, au lieu de vous demander de mettre à jour pour des formulaires que le BitcoinTX le plus récent n’a peut-être pas encore.
- Ledger Review écrit les montants comme le reste de BitcoinTX ($50,000.00), et chaque ligne a un bouton Edit qui ouvre sa transaction. Son conseil pour une valeur vide ou à 0 $, quand les sites publics de prix sont interrogés via Tor, dit maintenant la même chose que le formulaire de modification.
- L’écran où vous faites correspondre les colonnes d’un fichier dit quand l’en-tête nomme une colonne deux fois, et lesquelles.
- Un enregistrement refusé faute de BTC nomme la transaction à laquelle il en manque, son portefeuille ou sa plateforme d’échange et sa date : "Not enough BTC to sell 1.00000000 BTC from Exchange BTC on 2025-06-01".
- La note du Complete Tax Report sur le revenu d’un travail indépendant s’imprime aussi pour une année avec des Rewards de minage.
- Une liste ou un rapport demandé pendant qu’un enregistrement occupe la base de données répond "BitcoinTX is busy saving something: try again in a moment."
- La question posée avant un changement dans une année fiscale antérieure : sa ligne sur un choix de bitcoins atteint maintenant un lecteur d’écran et le connecteur IA, et s’affiche pour un ajout dans une année pour laquelle vous avez coché "Don't ask again".
- Une date à l’extrême bord du calendrier (l’an 1 ou 9999) reçoit maintenant du connecteur IA et de l’import de River le même refus en termes clairs que du formulaire.
- **Sécurité :** inclut les derniers correctifs de sécurité des logiciels sur lesquels il repose.

**Problèmes connus**

- Uniquement dans un registre avec une ligne dont la valeur est vide dans la base de données (vidée à la main, ou laissée par une ancienne version dans un registre non recalculé depuis), un enregistrement peut demander un second essai, et une valeur datée après la dernière heure de l’historique des prix peut prendre le prix du jour, marqué, au lieu de celui de l’heure. Ledger Review liste une telle valeur, et vous pouvez y appliquer le prix de l’heure.
- BitcoinTX ne peut pas encore rapprocher sur le formulaire 8949 un Form 1099-DA qui indique les frais de réseau d’un transfert ou d’un don, ou des frais sans leur retrait : le Complete Tax Report dit comment le corriger à la main.
- Ledger Review ne liste pas encore un héritage enregistré à l’ancien prix de 00:00 UTC : la correction ci-dessus dit que faire.

[Tout ce que contient la 2.0.4](${CHANGELOG})`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
