# BitcoinTX

## Documentation

- [Using BitcoinTX](https://github.com/DigiMonk73/BTCTX-MCP/blob/main/docs/USING.md) — what BitcoinTX does: your wallets, exchanges and banks, transactions, lots, tax forms, imports, Ledger Review
- [BitcoinTX MCP server](https://github.com/DigiMonk73/BTCTX-MCP/blob/main/mcp_server/README.md) — connecting an AI assistant

The MCP server page's Mac app, Docker and source steps don't apply here;
on StartOS, follow this page.

## What you get on StartOS

- **Web UI**: the BitcoinTX app, behind your login.
- **MCP API** (optional, off until you turn on AI access in BitcoinTX, below): the address an AI assistant (Claude Desktop, Claude Code or any MCP client) uses to read and add transactions for you. It is the same server as the web UI; the AI uses an AI key you create in BitcoinTX, never your password.
- **A generated login**: StartOS creates your login with a random password; the app's default one never works.
- **Prices from your own Mempool**, if you run it on this server: no address to copy, no certificate, and nothing is contacted until you choose.
- **Backups**: your database, your login and BitcoinTX's own safety copies of the database are in every StartOS backup.

## Getting set up

1. Run **Set Login Credentials** when prompted. It shows the username and password once: keep them somewhere safe.
2. Run **Price Source & Privacy** when prompted. BitcoinTX starts once you've chosen who it asks for newer Bitcoin prices: **My Mempool on this server** if you run Mempool here (or install it), **Public price sites** (optionally through Tor), **Nobody**, or **Decide in BitcoinTX instead** to choose in the app. See Privacy below.
3. Start the service and open the **Web UI**. Log in with those credentials.
4. In **Settings > Account**, check the **Tax Timezone**: it decides which tax year a transaction late on December 31 belongs to.
5. In **Settings > Wallets, exchanges and banks**, add each wallet, exchange and bank you use: BitcoinTX starts with one of each (**Bank**, **Wallet**, and **Exchange** with its **Exchange USD** and **Exchange BTC**). A wallet is one set of keys; a backup of the same keys isn't a second wallet. For an exchange that sends no Form 1099-DA (usually one outside the US), turn off **This exchange sends me a Form 1099-DA**. A new account starts empty: move coins into it with a Transfer dated when they really moved.
6. Add your transactions by hand, import an exchange's CSV export in **Settings > Import from an exchange** (ready-made for River; another exchange's that has one row per transaction, once you match its columns), import BitcoinTX's own CSV (only into an empty ledger), or connect an AI assistant (optional, below).

You can change the username and password inside BitcoinTX (**Settings > Account > Reset Username & Password**).

## Using BitcoinTX

### Web interface

Record deposits, withdrawals, transfers, buys and sells in each of your wallets, exchanges and banks. Cost basis is per-wallet FIFO: each wallet and exchange uses its own oldest coins first for a sale, spend or transfer, unless you choose other coins in one of your own wallets. A transfer between your accounts keeps each lot's acquisition date and its share of the cost. Every edit or deletion, and every entry dated before your latest one, recalculates the whole ledger, so backdated entries come out right. A change that would alter the figures of an earlier tax year, one you may already have filed, shows which years and what changes, and asks first; BitcoinTX makes a copy of your ledger before it saves.

**Reports** produces Form 8949 and Schedule D as filled PDFs, a Complete Tax Report and your transaction history. For 2025 and later, each exchange's sales go into the boxes its own Form 1099-DA uses. If the 1099-DA your exchange sends reports a sale in another box, set **Broker form** on that transaction. If its figures differ and your transaction is right, you make the correction by hand on Form 8949, as BitcoinTX doesn't store a broker's figures: the Complete Tax Report's page "If your Form 1099-DA differs" says how.

If you open the **Web UI** at the server's `.local` address or one of its IP addresses, other services you open at that same address receive BitcoinTX's login cookie from your browser. This only matters if you open other services there too. To keep the cookie to BitcoinTX, give the **Web UI** a private domain and open BitcoinTX there, or, if you reach it another way, switch off its `.local` and IP addresses in the **Web UI**'s gateway tables on BitcoinTX's **Interfaces** tab ([Shared Addresses and Browser Cookies](https://docs.start9.com/start-os/interfaces.html#shared-addresses-and-browser-cookies)). Either way, first log out at the old address (**Settings > Account > Logout**). The **MCP API** is the same server: after switching addresses off, run **Connect an AI Assistant** again and update `BTCTX_URL` in your AI app.

BitcoinTX answers only the addresses enabled on its **Web UI** interface in StartOS, and restarts automatically whenever that address list changes (for example when you add or remove a domain or Tor address, or when your server gets a new IP address from your router, its IPv6 prefix changes or a VPN gateway goes up or down; a restart interrupts a request in progress, such as an import or a report). If you open it at an address that isn't enabled there and see "Refused: BitcoinTX isn't served at …", open BitcoinTX from **Interfaces > Web UI** in StartOS instead. If you reach BitcoinTX under a name of your own — such as a router's DNS name for the server, or another domain through an outside reverse proxy — add that domain on BitcoinTX's **Web UI** interface in StartOS (or configure a reverse proxy to send StartOS's own address in the `Host` header). If you just added or enabled an address and still see that refusal, restart BitcoinTX in StartOS so it picks up the current addresses.

BitcoinTX is software, not tax, legal or financial advice. It works from the records you enter: check its figures with a tax professional before you file.

### Privacy and your own node

BitcoinTX sends your ledger nowhere, and it contacts nothing until you choose who it asks for newer prices, with the **Price Source & Privacy** action (or in the app, **Settings > Privacy & Network**, if you pick **Decide in BitcoinTX instead**). A choice made in the action shows read-only in the app.

BitcoinTX values a transaction at the price when its hour began. It records one price per hour, so it won't always match a chart of one exchange at another moment. Its hourly price history, from 2013, is downloaded once from Bitstamp when your choice allows public price sites. Each year is checked against a fingerprint that comes with BitcoinTX. The download is the same for every install, so it never names one of your dates. Once downloaded, it works offline whatever you choose. The card in **Settings > Privacy & Network** shows its progress.

- **My Mempool on this server** (most private): the live price, block height and newer hours come from your Mempool service, reached inside StartOS, and no public site is contacted. This is the Mempool service installed on this server: StartOS lists it as a dependency, so install and start it if you haven't (the action marks it "installed here, recommended" once it is). For a Mempool on another machine, choose **Decide in BitcoinTX instead** (below). It has hourly prices only from when it began recording. For older values, turn on **If Mempool can't answer, ask public price sites**, which also downloads the hourly history once (with **Use Tor**, only if you agree to download it without Tor: see below), or type them in. Mempool's own requests (its exchange rates) can go over Tor with its own setting.
- **Public price sites** (Bitstamp and Kraken for prices; Blockchain.info, Blockstream or mempool.space for the block height): the sites see your server's IP address and when BitcoinTX is open (it asks for the price every 2 minutes while a page is showing), but never one of your transaction dates. To hide the IP address, turn on **Use Tor** (needs the Tor service), or send BitcoinTX's outbound traffic through a VPN. Through Tor, Bitstamp currently refuses BitcoinTX's requests for the price history, so BitcoinTX's Dashboard asks once: **Download the price history once without Tor?** **Yes** lets only Bitstamp's history downloads go without Tor (the same for every install, naming none of your dates), so Bitstamp sees your server's IP address; the live price and everything else stay on Tor. **No** keeps everything on Tor: use your own Mempool for newer values, or type them. You can change the answer in **Settings > Privacy & Network**.
- **Nobody**: fully offline. Prices BitcoinTX already has still work; you type newer values yourself. To have the hourly history and then ask nobody, choose **Public price sites** until the download finishes, then **Nobody**.
- **Decide in BitcoinTX instead**: the app's own card decides. Choose it also for a Mempool on another machine, and type its address on the card. For Mempool on another StartOS server, use the `https://` LAN IP address that server lists in Mempool's **Interfaces** tab: the one on your home network (often 192.168.x.x), not a 10.59.x.x address, which belongs to a VPN and works only through it. From here, another server's `.local` name works only if your network's DNS knows it. When the card can't trust that server's certificate, it offers **Trust this server**, for that address only; do it only on your own home network. With **Use Tor** on, StartOS lends its Tor service to that choice: the app shows "Through Tor: Tor on this server", locked on.

If you publish BitcoinTX through a tunnel to keep your home IP address private, send its outbound traffic through that tunnel too: otherwise the public price sites it asks still see your home IP address. **Nobody**, and **My Mempool on this server** with no public sites, already avoid this; so does **Use Tor**, apart from Bitstamp's history downloads if you agree to them without Tor. If you use a tunnel for another reason, such as a port your router can't forward, there's nothing to change.

The card's status line says where newer prices came from and when, or why there's none. BitcoinTX's log says where each download of past prices came from, so you can check that no public site was asked.

### Connecting an AI assistant

AI entry is optional, and off until you turn it on: nothing uses the MCP API until you turn on AI access and create an AI key in BitcoinTX (**Settings > Connect an AI Assistant**). The key is not your password: it can read your ledger, add, change or delete single entries and make a backup, but it can't log in, change your password, restore or delete everything. Turn AI access off or revoke the key there at any time.

**Privacy first:** once connected, the AI's model reads your transactions, balances and gains, and anything you paste. With a cloud AI (Claude, Grok and most others) that data goes to the provider's servers. To keep it private, use an app that runs a local model, such as LM Studio or Goose with Ollama ([setup](https://github.com/DigiMonk73/BTCTX-MCP/blob/main/mcp_server/README.md#privacy-cloud-or-local-model)).

The web UI's **Settings > Connect an AI Assistant** has the key, a setup prompt with this server's address filled in, and ready-made configurations. By hand:

1. In the web UI, **Settings > Connect an AI Assistant**: turn on **Let AI assistants use BitcoinTX** and click **Create AI key**. BitcoinTX shows it once; keep it for step 5.
2. Run **Connect an AI Assistant**. It shows the MCP address, the certificate your computer needs to trust this server, and a ready-to-paste configuration.
3. On the computer with your AI client, install [uv](https://docs.astral.sh/uv/). The connector needs Python 3.11 or newer: if that computer has only Python 3.10, run `uv python install 3.13` once.
4. Download the certificate from the action (or save it as a file under the name the action tells you) and put its full path in `BTCTX_CA_BUNDLE`.
5. Paste the **Claude Desktop configuration** into Claude Desktop (**Settings > Developer > Edit Config**) or LM Studio (**Edit mcp.json**), replace `YOUR_BITCOINTX_AI_KEY` with your key, and restart it. The **Claude Code command** works too, but keeps the key in your shell history.
6. Ask the assistant to add a transaction, for example by pasting an exchange confirmation email. It shows you a preview and saves only after you confirm.

The configuration holds your AI key: anyone who can read it can do what the key allows until you revoke it in BitcoinTX.

If BitcoinTX's address changes (StartOS can give it a new port after you restore it from a backup), run **Connect an AI Assistant** again and update `BTCTX_URL` in your AI app.

The connector's version, after `btctx-mcp==` in your AI app's configuration, should match your BitcoinTX's: **Connect an AI Assistant** shows it. When they differ, the assistant's replies say which version to set; change it in your AI app's configuration and restart the AI app. Your AI key stays the same; don't paste the action's whole configuration over yours, since it has placeholders for the key and the certificate path. Where to change it in each AI app: [Updating](https://github.com/DigiMonk73/BTCTX-MCP/blob/main/mcp_server/README.md#updating).

### Actions

- **Price Source & Privacy**: where BitcoinTX gets Bitcoin prices, as above. BitcoinTX restarts to apply it.
- **Connect an AI Assistant**: everything an AI client needs, as above.
- **Recalculate Ledger**: rebuilds every lot and gain from your transactions, like **Settings > Account > Recalculate Ledger** in the app. Your transactions are not changed. Before you run it, open **Settings > Ledger Review** in the app: it lists every figure a recalculation would change. When an update changes how BitcoinTX calculates some gains, StartOS asks for it under **Tasks** on BitcoinTX's page, once (and again after a restore, until you have run it). If you recalculated in the app instead, dismiss the task there: its trash icon, then **Dismiss**.
- **Set Login Credentials**: if you are locked out, stop BitcoinTX and run it: it sets the username back to `admin` with a new random password and signs out every browser. An AI key you created keeps working: revoke it in **Settings > Connect an AI Assistant** in the app if someone else may have it. Your transactions are not touched.

## Limitations

BitcoinTX is in English and produces US (IRS) tax forms. Beyond that:

- **BitcoinTX cannot be downgraded.** Each update may upgrade the database, and older versions refuse a newer database. BitcoinTX keeps copies of the database from before its last few upgrades in its `backups` folder. To go back, uninstall BitcoinTX, which deletes its data (those copies too), then restore a StartOS backup made before the update. Anything you entered after that backup is lost.
