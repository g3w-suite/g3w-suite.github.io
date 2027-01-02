---
title: G3W-Suite per le Pubbliche Amministrazioni
description: Scopri i mpoduli e le potenzialità di G3W-SUITE nell'ambito dell'integrazione di Uffici e Servizi della PA
---

# G3W-Suite per le Pubbliche Amministrazioni

[Features](/en/about/#open-source-ecosystem) · [Demo](/en/docs/demo/) · [Components](/en/about/#g3w-admin) · [People](/en/about/#governing-board) · [Versions and compatibility](/en/docs/versions-and-compatibility/)

Scopri i mpoduli e le potenzialità di G3W-SUITE nell'ambito dell'integrazione di Uffici e Servizi della PA

Per le Pubbliche Amministrazioni (**Comuni, Province, Città Metropolitane, Regioni ed Enti territoriali**), G3W-SUITE rappresenta una soluzione strategica per trasformare i propri archivi geografici in Sistemi Informativi Territoriali (SIT) e gestionali cartografici online. 
Essendo strettamente integrato con **QGIS Desktop e QGIS Server**, l'ente evita costi di licenza proprietaria, eredita senza perdita di qualità vestizioni grafiche, layout di stampa e relazioni tra tabelle, e rispetta i requisiti di trasparenza, interoperabilità e sicurezza richiesti dalla transizione digitale della PA (inclusa la conformità agli **standard AgID/OWASP** e l'iscrizione al **Catalogo dei servizi cloud qualificati ACN**). 

## Principali ambiti applicativi nella PA

 - **Pianificazione Urbanistica e Governo del Territorio**: pubblicazione di Piani Regolatori (PRG, PGT, PUG), vincoli paesaggistici, piani di protezione civile e zonizzazioni acustiche, consultabili sia dagli uffici interni sia dai cittadini e dai professionisti.
 - **Gestione del Patrimonio e Manutenzione Infrastrutture**: censimento e aggiornamento sul campo (anche da tablet/smartphone) di reti tecnologiche, catasto strade, illuminazione pubblica, verde urbano, segnaletica e demanio.
 - **Sportello al Cittadino e Open Data**: erogazione di servizi geografici standard (OGC) e portali tematici pubblici per la consultazione autonoma dei dati territoriali dell'ente. 

## Elenco e descrizione dei moduli dedicati

L'architettura modulare di G3W-SUITE permette agli enti pubblici di attivare componenti specifici per rispondere alle esigenze amministrative, tecniche e normative: 

## Modulo Catasto

![{{t 'G3W-Catasto'}}](/img/g3w-catasto.avif)

**Censuario catastale, DOCFA e Planimetrie**

Modulo dedicato al collegamento tra la cartografia catastale e i dati del censuario catastale, entrambi derivanti dell’Agenzia delle Entrate.

Sia la cartografia che i dati censuari sono disponibili, gratuitamente, tramite apposita convenzione che le singole Amministrazione Comunali dovranno stipulare con l'[Agenzia delle Entrate](https://www.agenziaentrate.gov.it/portale/schede/fabbricatiterreni/portale-per-i-comuni):

Lo strumento permetterà di interrogare, su mappa, le singole particelle catastali e visualizzare le informazioni relative alla particella stessa (T) o ai subalterni associati (F):
 - **storico degli stadi dell'immobile**
 - **storico delle titolarità**
 - **DocFa**
 - **Planimetrie iniziali** (dati a pagamento richiedibili presso l’Agenzia del Territorio)

Sarà anche possibile estrarre il PDF della scheda censuaria visualizzata.

Il modulo permetterà di aggiornare cartografia catastale e dati derivanti dal censuario dell’Agenzia delle Entrate in totale autonomia e con cadenza temporale preferita.

[Demo](https://v40.g3wsuite.it "github-button") [Features](/en/docs/publish-a-webgis-service/ "outline-button")



## Modulo CDU

![{{t 'G3W-CDU'}}](/img/g3w-cdu.avif)

**Certificato Destinazione Urbanistica**

Modulo dedicato alla realizzazione automatica di Certificati di Destinazione Urbanistica.
 - predisposizione e pubblicazione di un progetto QGIS contenente i vincoli ed, in generale, le informazioni geografiche, oggetto del CDU
 - utilizzo privato del modulo da parte di soggetti abilitati
 - individuazione in mappa delle particelle oggetto del CDU
 - preview dei risultati (riportati anche superficie e percentuale di sovrapposizione) con la possibilità di escludere manualmente parte dei risultati nel caso l’operatore valuti tale risultato oggetto di una non corretta riproiezione del dato catastale
 - trasferimento automatizzato del risultato finale su modelli personalizzati di CDU, successivamente modificabili (file .odt)
 - realizzare CDU relativi a strumenti di pianificazione storicizzati

[Demo](https://v40.g3wsuite.it "github-button") [Features](/en/docs/publish-a-webgis-service/ "outline-button")


## Modulo Normative

![{{t 'G3W-Norme'}}](/img/g3w-norme.avif)

**Associazione norme alle singole zonizzazioni**

Modulo dedicato alla gestione su DB delle varie normative di piano e al collegamento dei singoli articoli alle zonizzazione del territorio.

Il modulo permette la duplicazione dei testi normativi per la realizzazione di varianti.
Interrogando gli strumenti di pianificazione da servizi WebGis sarà possibile consultare pdf riepilogativi degli articoli collegati alle zone interrogate.

[Demo](https://v40.g3wsuite.it "github-button") [Features](/en/docs/publish-a-webgis-service/ "outline-button")


## [Gestionali cartografici on line](/en/docs/components-of-g3w-suite/#g3w-suite-docker)

![{{t 'Gestionali cartografici on line'}}](/img/g3w-editing.avif)

**Editing on line multi utente**

Grazie all'integrazione con la componetene di editing di QGIS, è possibile realizzare servizi WebGis dedicati alla gestione cartografica ed alfanumerica di qualsiasi elemento territoriale (aree verdi e alberature, arredi pubblici, segnaletica stradale, affissioni...) nelle competenze di un'Amministrazione.

Il modulo è corredato da report sintetici, grafici analitici, gestione degli interventi, scadenzario e quant’altro necessario per una corretta e puntuale verifica di quanto di competenza.

[Demo](https://v40.g3wsuite.it "github-button") [Features](/en/docs/publish-a-webgis-service/ "outline-button")



## [Raccolta dati su campo](/en/docs/components-of-g3w-suite/#g3w-admin-portal)

![{{t 'G3W Mergin Maps'}}](/img/g3w-mergin.avif)

**Integrazione con Mergin Maps**

Grazie all'integrazione con la app dedicato al rilievo su campo [Mergin Maps](https://it.merginmaps.com/) è possibile creare sessioni di censimento, dedicate a qualsiasi elemento territoriale gestito dall’Amministrazione, anche in territori non coperti da rete internet.

La sincronizzazione automatica dei dati censiti dai diversi rilevatori permette la verifica di lavoro in ambiente WebGis e la gestione di eventuali incongruenze.
 
[Demo](https://v40.g3wsuite.it "github-button") [Features](/en/docs/publish-a-webgis-service/ "outline-button")


## [Esposizione Metadati INSPIRE/RNDT Metadata Exposure](/en/docs/components-of-g3w-suite/#g3w-admin-pdnd)

![{{t 'INSPIRE/RNDT Metadata Exposure'}}](/img/g3w-metadati.avif)

**Metadata · PyCSW**

Associa i tuoi dati a metadati strutturati secondo le specifiche RNDT e INSPIRE.

Rendi disponibili i tuoi metadati tramite servizi WCS (utilizzando PyWCS) e consenti l'harvesting da parte di cataloghi di metadati istituzionali.

Una soluzione semplici per esporre i metadati sul [Repertorio Nazionale dei Dati Territoriali](https://geodati.gov.it) e su qualsiasi portale OpenData.

[Demo](https://v40.g3wsuite.it "github-button") [Features](/en/docs/publish-a-webgis-service/ "outline-button")


## [Esposizione dati tramite PDND](/en/docs/components-of-g3w-suite/#g3w-admin-pdnd)

![{{t 'PDND Exposure'}}](/img/g3w-pdnd.avif)

**PDND · API**

Integrazione di G3W-SUITE con la Piattaforma Digitale Nazionale Dati (PDND) italiana. 

Gestisce l'autenticazione tramite token (voucher token), come previsto dalle linee guida italiane sull'interoperabilità, rendendo le API WebGIS conformi agli standard AgID.

[Demo](https://v40.g3wsuite.it "github-button") [Features](/en/docs/publish-a-webgis-service/ "outline-button")


## [Integrazione dati da altri gestionali](/en/docs/components-of-g3w-suite/#collaborative-editing)

![{{t 'Integration with third-party software'}}](/img/g3w-api.avif)

**Integration · API**

Integra i dati dei gestionali della tua PA (Anagrafe, Pratiche edilizie e quant'altro necessario) con la componente cartografica:
- scambio di dati in formato JSON/GeoJSON: chiamate asincrone (AJAX/Fetch) tra G3W-SUITE e sistemi gestionali di terze parti o applicazioni aziendali.
- API personalizzate in plugin back-end: sviluppo di endpoint dedicati all'interno dei plugin per esporre dati o geoprocessi al front-end JavaScript.

[Demo](https://v40.g3wsuite.it "github-button") [Features](/en/docs/publish-a-webgis-service/ "outline-button")



# Caratteristiche del servizio

## [Servizio in cluoud o in house](/en/docs/components-of-g3w-suite/#collaborative-editing)

![{{t 'G3W SaaS'}}](/img/g3w-saas.avif)

**SaaS · ACN**

Integra i dati dei gestionali della tua PA (Anagrafe, Pratiche edilizie e quant'altro necessario) con la componente cartografica:
- scambio di dati in formato JSON/GeoJSON: chiamate asincrone (AJAX/Fetch) tra G3W-SUITE e sistemi gestionali di terze parti o applicazioni aziendali.
- API personalizzate in plugin back-end: sviluppo di endpoint dedicati all'interno dei plugin per esporre dati o geoprocessi al front-end JavaScript.

[Demo](https://v40.g3wsuite.it "github-button") [Features](/en/docs/publish-a-webgis-service/ "outline-button")


## [Manutenzione ed assistenza tecnica](/en/docs/components-of-g3w-suite/#collaborative-editing)

![{{t 'G3W Manutenzione e assistenza'}}](/img/g3w-man.avif)

**Flat · Pacchetti orari**

Integra i dati dei gestionali della tua PA (Anagrafe, Pratiche edilizie e quant'altro necessario) con la componente cartografica:
- scambio di dati in formato JSON/GeoJSON: chiamate asincrone (AJAX/Fetch) tra G3W-SUITE e sistemi gestionali di terze parti o applicazioni aziendali.
- API personalizzate in plugin back-end: sviluppo di endpoint dedicati all'interno dei plugin per esporre dati o geoprocessi al front-end JavaScript.

[Demo](https://v40.g3wsuite.it "github-button") [Features](/en/docs/publish-a-webgis-service/ "outline-button")


## [Formazione dedicata](/en/docs/components-of-g3w-suite/#collaborative-editing)

![{{t 'G3W formazione'}}](/img/g3w-training.avif)

**On line · In presenza**

Integra i dati dei gestionali della tua PA (Anagrafe, Pratiche edilizie e quant'altro necessario) con la componente cartografica:
- scambio di dati in formato JSON/GeoJSON: chiamate asincrone (AJAX/Fetch) tra G3W-SUITE e sistemi gestionali di terze parti o applicazioni aziendali.
- API personalizzate in plugin back-end: sviluppo di endpoint dedicati all'interno dei plugin per esporre dati o geoprocessi al front-end JavaScript.

[Demo](https://v40.g3wsuite.it "github-button") [Features](/en/docs/publish-a-webgis-service/ "outline-button")
