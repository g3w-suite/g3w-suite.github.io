---
title: Admire Nyakudya - G3W-Suite
description: Admire Nyakudya contributed to G3W-SUITE's Docker deployment, including setup scripts, QGIS Server configuration and optional frontend activation.
---

# Admire Nyakudya

![Admire Nyakudya](https://github.com/NyakudyaA.png?size=400)

**I work on the deployment side of G3W-SUITE, improving its Docker stack and service configuration.**

[GitHub profile](https://github.com/NyakudyaA) · [G3W-SUITE-Docker](https://github.com/g3w-suite/g3w-suite-docker)

## In G3W-SUITE

I refactored the Docker image build by moving setup and startup into dedicated scripts and coordinating changes to Docker Compose and NGINX. The same update documented QGIS Server settings, added a PostGIS health check, and gave the database a named persistent volume. [Docker refactor](https://github.com/g3w-suite/g3w-suite-docker/commit/e434e8f).

I also made the optional frontend app configurable with the `FRONTEND_APP` environment variable. When enabled, the entrypoint runs the migrations and collects the static assets needed by the app; otherwise, it skips those steps. [Frontend activation](https://github.com/g3w-suite/g3w-suite-docker/commit/0c120b4).

## Beyond G3W-SUITE

I maintain a [GIS work repository](https://github.com/NyakudyaA/gis_work) for geospatial helper scripts and notes. It brings together shell utilities, SQL examples, command references and Kubernetes notes.

[Back to the project](/en/about/ "outline-button")
