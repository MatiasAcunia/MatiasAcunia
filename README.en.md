<p align="center">
<img src="assets/opening-en.gif" alt="Matías Acuña — Software Discography" width="840" />
</p>

[Versión en español](README.md) · [Interactive edition](https://matiasacunia.github.io/MatiasAcunia/en.html)

<p align="center">
<a href="#discography">Discography</a> · <a href="#technologies-and-tools">Technologies</a> · <a href="#upcoming-projects">Upcoming projects</a> · <a href="#contact">Contact</a>
</p>

<p align="center">
<img src="assets/turntable.svg" alt="Turntable" width="300" />
</p>

<details>
<summary><strong>▶ Listen to the soundtrack</strong> · 6 tracks</summary>

https://github.com/user-attachments/assets/374c1a81-60a8-404c-85fe-e99e77771e22

</details>

# Matías Acuña

**Computer Technology student · Backend development**

Fourth-semester Computer Technology student focused on backend development. I am interested in how systems work internally, from data structures to persistence, interface design and component integration.

I learn by building projects: starting with a concrete problem, designing a small solution, implementing it and improving it through testing and iteration. I care about both code and the decisions that make it maintainable.

[GitHub](https://github.com/MatiasAcunia) · [LinkedIn](https://www.linkedin.com/in/mat%C3%ADas-acu%C3%B1a-324763435/) · [matiasacu0408@gmail.com](mailto:matiasacu0408@gmail.com)

## Discography

Open each release to read its liner notes.

<details>
<summary><strong>MA–01 · InventoryKit</strong> · Liner notes<br>
<img src="assets/featured-en.svg" alt="InventoryKit" width="840" />
</summary>

InventoryKit began as a way to reuse operations that recur in management applications: registering products, receipts, removals and adjustments, querying stock and analyzing movements. Its SQLite persistence preserves an event history, allowing stock to be reconstructed from recorded movements. The library separates its public API, storage, query construction, external data integration and statistics. The demonstration dashboard consumes the same API rather than duplicating business logic. My contribution to the group project focused on architecture, the query engine and component integration. The repository includes examples and automated tests covering contracts, transactions, persistence, filters and analytics.

<details>
<summary>Problem and architecture</summary>

**Problem:** Avoid reimplementing stock and query logic in every application.

**Design:** A library with a public API, event-based persistence and data adapters. The dashboard demonstrates its use.

</details>

<details>
<summary>Code and verification</summary>

Reproducible examples and automated tests covering transactions, filters, persistence and statistics.

[API](https://github.com/MatiasAcunia/inventory-kit/blob/main/inventorykit/__init__.py) · [Query engine](https://github.com/MatiasAcunia/inventory-kit/blob/main/inventorykit/query.py) · [Tests](https://github.com/MatiasAcunia/inventory-kit/tree/main/tests) · [Demo](https://github.com/MatiasAcunia/inventory-kit/blob/main/dashboard/app.py)

</details>

**Status:** Academic project · [Repository](https://github.com/MatiasAcunia/inventory-kit)

</details>

[Repository ↗](https://github.com/MatiasAcunia/inventory-kit)

<details>
<summary><strong>MA–02 · MaccasDSA</strong> · Liner notes<br>
<img src="assets/maccasdsa-en.svg" alt="MaccasDSA" width="400" />
</summary>

MaccasDSA is a personal project for studying programming fundamentals through my own Java implementations. Rather than only using standard library collections, I work with internal representations, operations, invariants and edge cases of abstract data types. The repository organizes implementations and tests and documents data structures and algorithm applicability. Maven and JUnit support building and verifying components. The goal is to improve my judgment when selecting structures and analyzing complexity, not merely accumulate exercises. It is an evolving project with a roadmap distinguishing existing work from future additions.

<details>
<summary>Problem and architecture</summary>

**Problem:** Understand data structures through their implementation, not only their API.

**Design:** Java implementations organized around abstract data type specifications.

</details>

<details>
<summary>Code and verification</summary>

JUnit unit tests and incremental work guided by the roadmap.

[Implementation](https://github.com/MatiasAcunia/MaccasDSA/tree/main/src/main) · [Tests](https://github.com/MatiasAcunia/MaccasDSA/tree/main/src/test) · [Roadmap](https://github.com/MatiasAcunia/MaccasDSA/blob/main/docs/ROADMAP.md) · [Specifications](https://github.com/MatiasAcunia/MaccasDSA/tree/main/docs/tads)

</details>

**Status:** In development · [Repository](https://github.com/MatiasAcunia/MaccasDSA)

</details>

[Repository ↗](https://github.com/MatiasAcunia/MaccasDSA)

<details>
<summary><strong>MA–03 · Gestión académica</strong> · Liner notes<br>
<img src="assets/gestion-academica-en.svg" alt="Gestión académica" width="400" />
</summary>

This academic project models students, courses and enrollment using a Java console application and MongoDB. Its technical focus is separating user interaction, business operations and document persistence. The design supports domain entities and relationships without coupling every operation to a single class. The repository uses Maven to manage dependencies, and its documentation describes MongoDB connection configuration. It provided an opportunity to apply persistence, code organization and data modeling concepts outside a relational database.

<details>
<summary>Problem and architecture</summary>

**Problem:** Manage students, courses and enrollment with a document database.

**Design:** Separate MongoDB access, business services and the console interface.

</details>

<details>
<summary>Code and verification</summary>

The README describes configuration and execution; no unverified test coverage is claimed.

[Source](https://github.com/MatiasAcunia/ProjectoMongoDB/tree/main/src/main) · [Dependencies](https://github.com/MatiasAcunia/ProjectoMongoDB/blob/main/pom.xml) · [Documentation](https://github.com/MatiasAcunia/ProjectoMongoDB/blob/main/README.md)

</details>

**Status:** Academic project · [Repository](https://github.com/MatiasAcunia/ProjectoMongoDB)

</details>

[Repository ↗](https://github.com/MatiasAcunia/ProjectoMongoDB)

<details>
<summary><strong>MA–04 · Editor de texto</strong> · Liner notes<br>
<img src="assets/editor-texto-en.svg" alt="Editor de texto" width="400" />
</summary>

This academic C++ text editor was developed to practice modular design and abstract data types. The problem is divided into specialized editor, text, line and dictionary modules. Each module separates declarations from implementation, and program operations build on these interfaces. The project uses Make to organize compilation and includes input files for exploring its behavior. Its value lies in working with low-level representations and contracts, and understanding how data structures shape an application's design and behavior.

<details>
<summary>Problem and architecture</summary>

**Problem:** Model text editor operations using abstract data types.

**Design:** Text, line, dictionary and editor modules with separate interfaces.

</details>

<details>
<summary>Code and verification</summary>

Make-based build and input files included in the repository.

[Editor](https://github.com/MatiasAcunia/proyectoEDA/blob/main/editor.cpp) · [Text](https://github.com/MatiasAcunia/proyectoEDA/blob/main/texto.cpp) · [Build](https://github.com/MatiasAcunia/proyectoEDA/blob/main/makefile) · [Input](https://github.com/MatiasAcunia/proyectoEDA/blob/main/entrada)

</details>

**Status:** Academic project · [Repository](https://github.com/MatiasAcunia/proyectoEDA)

</details>

[Repository ↗](https://github.com/MatiasAcunia/proyectoEDA)

<details>
<summary><strong>MA–05 · Consultas UTEC</strong> · Liner notes<br>
<img src="assets/consultas-utec-en.svg" alt="Consultas UTEC" width="400" />
</summary>

This integrative project explores institutional inquiry automation using Python, n8n and Gemini. It combines a processing workflow, a document knowledge base and validation so that inquiries that cannot be resolved adequately can be escalated for human review. The code separates processing, HTTP calls, validation and result persistence; the repository also contains the n8n workflow, design documentation and processor tests. Its primary interest is treating the model as a component of a verifiable system rather than relying solely on a generated answer. The project remains in development.

<details>
<summary>Problem and architecture</summary>

**Problem:** Automate institutional inquiries without hiding cases requiring human review.

**Design:** Python processor, n8n workflow, knowledge base and explicit result validation.

</details>

<details>
<summary>Code and verification</summary>

Testing documentation and processor tests.

[Design](https://github.com/MatiasAcunia/ProyectoUTEC/blob/main/docs/diseno.md) · [Processor](https://github.com/MatiasAcunia/ProyectoUTEC/blob/main/processor.py) · [Workflow](https://github.com/MatiasAcunia/ProyectoUTEC/blob/main/n8n/workflow-consultas.json) · [Tests](https://github.com/MatiasAcunia/ProyectoUTEC/tree/main/tests)

</details>

**Status:** In development · [Repository](https://github.com/MatiasAcunia/ProyectoUTEC)

</details>

[Repository ↗](https://github.com/MatiasAcunia/ProyectoUTEC)

## Technologies and tools

| Category | Technologies |
|---|---|
| Languages | Java · Python · C++ · SQL |
| Persistence | SQLite · MongoDB |
| Data and applications | Pandas · Requests · Streamlit |
| Tools and testing | Git · GitHub · Maven · JUnit · unittest · Make |
| AI and automation | n8n · Gemini |

## Current focus and availability

I am developing my Java, Python, data structures and software design skills. My goal is to enter the software industry through a junior backend role or internship in Montevideo, ideally compatible with my studies. I want to contribute to real projects, learn from a team and build solutions I can test, maintain and improve.

## Upcoming projects

Learning goals and ideas, not completed releases.

<details>
<summary>Backend and REST APIs</summary>

Build applications with Java, Spring Boot, PostgreSQL and Docker, with persistence, tests and integration.

</details>

<details>
<summary>Sports data</summary>

Explore a football analytics library with Python and analytical SQL.

</details>

<details>
<summary>Applied AI</summary>

Build data analysis and computer vision projects with verifiable tools and models as system components.

</details>

## Contact

[GitHub](https://github.com/MatiasAcunia) · [LinkedIn](https://www.linkedin.com/in/mat%C3%ADas-acu%C3%B1a-324763435/) · [matiasacu0408@gmail.com](mailto:matiasacu0408@gmail.com)

[Back to discography](#discography)
