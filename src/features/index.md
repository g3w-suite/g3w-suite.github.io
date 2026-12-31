---
title: G3W-Suite - Capabilities
description: Bring QGIS projects into everyday work with an open, modular WebGIS built for collaboration.
---

# G3W-Suite - Capabilities

Discover how to create your own spatial infrastructure using G3W-SUITE and its dedicated modules

[Features](/en/about/#open-source-ecosystem) · [Demo](/en/docs/demo/) · [Components](/en/about/#g3w-admin) · [People](/en/about/#governing-board) · [Versions and compatibility](/en/docs/versions-and-compatibility/)


## [Publishing QGIS projects as WebGIS services](/en/docs/publish-a-webgis-service/)

![{{t 'G3W-ADMIN WebGis publication'}}](/img/site-qgis-published.avif)

**QGIS and QGIS Server**

Publish your QGIS projects and generate corresponding WebGIS services that retain not only your cartographic and data-related settings, but also print layouts (including atlases), 1:N joins and relations, interactive charts, temporal animations, and much more.

[Demo](https://v311.g3wsuite.it "github-button") [Features](/en/docs/publish-a-webgis-service/ "outline-button")


## [Permission management and map customization](/en/docs/components-of-g3w-suite/#g3w-client)

![{{t 'user and permission management'}}](/img/site-admin-users.avif)

**G3W-ADMIN · User and permission management**

Manage users, roles, and user groups, and define maps that are either public or accessible via credentials.
Apply filters and constraints to layers to tailor geographic, informational, and functional content to individual users.
Integrate users from your existing infrastructure using LDAP and OAuth 2.0, including two-factor authentication.

[g3w-suite/g3w-client](https://github.com/g3w-suite/g3w-client "github-button") [Features](/en/docs/users-and-macro-groups/ "outline-button")


## [Development of web-based GIS management systems](/en/docs/try-online-editing/)

![{{t 'Development of web-based GIS management systems'}}](/img/site-g3w-editing.avif)

**G3W Capabilities · Editing on line**

Create web-based GIS management systems for your territorial assets by leveraging the capabilities of QGIS—covering both geometric editing and the management of alphanumeric data (forms, widgets, constraints, etc.).
Enable multi-user editing to facilitate collaborative data collection.

[g3w-suite/g3w-admin-processing](https://github.com/g3w-suite/g3w-admin-processing "github-button") [Features](/en/docs/try-online-editing/ "outline-button")


## [Online Geographic Analysis](/en/docs/components-of-g3w-suite/#g3w-suite-docker)

![{{t 'Online Geographic Analysis'}}](/img/site-g3wsuite-processing.avif)

**Deployment · Docker**

Thanks to integration with the QGIS Processing API, you can bring your geographic analysis models—created in QGIS using the Model Designer—directly onto your web map.
Simplify complex analyses by streamlining access to your map data and allowing users to utilize their own data as model inputs.

[g3w-suite/processing](https://github.com/g3w-suite/g3w-admin-processing "github-button") [Features](/en/news/model-builder-processing "outline-button")


## [Exposing OGC services](/en/docs/components-of-g3w-suite/#g3w-admin-portal)

![{{t 'Exposing OGC services'}}](/img/site-g3wsuite-ogc.avif)

**OGC services · QGIS Server**

Expose your data via various OGC services using QGIS Server:
 - WMS and WMTS
 - WFS, WFS-T, and WFS3
 - WCS
 
[g3w-suite/ogc](https://github.com/g3w-suite/g3w-admin-portal "github-button") [Features](/en/docs/project-properties/#qgis-server "outline-button")


## [INSPIRE/RNDT Metadata Exposure](/en/docs/components-of-g3w-suite/#g3w-admin-pdnd)

![{{t 'INSPIRE/RNDT Metadata Exposure'}}](/img/site-g3wsuite-metadati.avif)

**Metadata · PyCSW**

Associate your data with metadata structured according to RNDT and INSPIRE specifications.
Expose your metadata via WCS services (using PyWCS) and enable harvesting by institutional metadata catalogs.

[g3w-suite/g3w-admin-pdnd](https://github.com/g3w-suite/g3w-admin-pdnd "github-button") [Features](/en/docs/components-of-g3w-suite/#g3w-admin-pdnd "outline-button")


## [Mergin Maps Integration](/en/docs/components-of-g3w-suite/#collaborative-editing)

![{{t 'Mergin Maps Integration'}}](/img/site-g3wsuite-mergin.avif)

**Data collection · Mergin Maps**

Thanks to the integration with MerginMaps (https://merginmaps.com/), you can independently manage field data collection, automatic synchronization with a database, and web-based review and validation.
Field data collection and WebGIS publication are combined into a single workflow—from surveying to sharing.

[Mergin Maps / collect data](https://github.com/g3w-suite/g3w-admin/tree/dev/g3w-admin/editing "github-button") [Features](/en/news/merginmaps/ "outline-button")


## [Integration with third-party software](/en/docs/components-of-g3w-suite/#collaborative-editing)

![{{t 'Integration with third-party software'}}](/img/site-g3wsuite-api.avif)

**Integration · API**

 - use of native REST APIs: programmatic reading or modification of users, permissions, and projects. 
 - JSON/GeoJSON data exchange: asynchronous calls (AJAX/Fetch) between G3W-SUITE and third-party management systems or enterprise applications. 
 - custom APIs in back-end plugins: development of dedicated endpoints within plugins to expose data or geoprocesses to the JavaScript front-end.

[g3w-admin / editing](https://github.com/g3w-suite/g3w-admin/tree/dev/g3w-admin/editing "github-button") [Features](/en/docs/components-of-g3w-suite/#collaborative-editing "outline-button")



## Participate in the project

Check out the public roadmap, join the community discussions or sponsor G3W-SUITE development.

[g3w-suite on GitHub](https://github.com/g3w-suite "github-button") [Public roadmap](https://github.com/orgs/g3w-suite/projects/12 "outline-button") [Discussions](https://github.com/g3w-suite/community/discussions "outline-button")

### {{t 'Governing board'}}

- [![Walter Lorenzetti](https://github.com/wlorenzetti.png?size=240) Walter Lorenzetti (@wlorenzetti)](/en/about/walter-lorenzetti/)
- [![Leonardo Lami](https://github.com/leonardolami.png?size=240) Leonardo Lami](/en/about/leonardo-lami/)
- [![Francesco Boccacci](https://github.com/volterra79.png?size=240) Francesco Boccacci (@volterra79)](/en/about/francesco-boccacci/)
- [![Matteo Tosi](https://github.com/Raruto.png?size=240) Matteo Tosi (@Raruto)](/en/about/matteo-tosi/)

### Contributors

- [![Alessandro Pasotti](https://github.com/elpaso.png?size=240) Alessandro Pasotti (@elpaso)](/en/about/alessandro-pasotti/)
- [![Andrea Antonello](https://github.com/moovida.png?size=240) Andrea Antonello (@moovida)](/en/about/andrea-antonello/)
- [![Tudor Barascu](https://github.com/tudorbarascu.png?size=240) Tudor Barascu (@tudorbarascu)](/en/about/tudor-barascu/)
