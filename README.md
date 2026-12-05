

https://github.com/user-attachments/assets/374c1a81-60a8-404c-85fe-e99e77771e22

<p align="center">
<img src="assets/opening.gif" alt="Matías Acuña — Software Discography" width="840" />
</p>

[English version](README.en.md) · [Versión interactiva](https://matiasacunia.github.io/MatiasAcunia/)

<p align="center">
<a href="#discografía">Discografía</a> · <a href="#contraportadas">Contraportadas</a> · <a href="#tecnologías-y-herramientas">Tecnologías</a> · <a href="#próximos-proyectos">Próximos proyectos</a> · <a href="#conectemos">Contacto</a>
</p>

<details>
<summary><strong>▶ Escuchar la banda sonora</strong> · 3 pistas</summary>

https://github.com/user-attachments/assets/e4f83e49-fdf9-49da-a36e-ad5e43529348

</details>

# Matías Acuña

**Estudiante del Tecnólogo en Informática · Desarrollo backend**

Estudiante del Tecnólogo en Informática (4.º semestre), orientado al desarrollo backend. Me interesa entender cómo funcionan los sistemas por dentro: desde las estructuras de datos hasta la persistencia, el diseño de interfaces y la integración de componentes.

Aprendo construyendo proyectos. Intento partir de un problema concreto, diseñar una solución pequeña, implementarla y mejorarla mediante pruebas e iteraciones. Me interesa tanto el código como las decisiones que lo hacen mantenible.

[GitHub](https://github.com/MatiasAcunia) · [LinkedIn](https://www.linkedin.com/in/mat%C3%ADas-acu%C3%B1a-324763435/) · [matiasacu0408@gmail.com](mailto:matiasacu0408@gmail.com)

## Discografía

### Edición destacada

<p align="center">
<a href="https://github.com/MatiasAcunia/inventory-kit"><img src="assets/featured.svg" alt="InventoryKit" width="840" /></a>
</p>

Biblioteca reutilizable de Python para gestionar inventarios. Persistencia SQLite basada en eventos, consultas dinámicas, fuentes externas y análisis estadístico. Mi aporte se centró en la arquitectura, el motor de consultas y la integración técnica del equipo.

<p align="center">
<a href="https://github.com/MatiasAcunia/MaccasDSA"><img src="assets/maccasdsa.svg" alt="MaccasDSA" width="400" /></a>
<a href="https://github.com/MatiasAcunia/ProjectoMongoDB"><img src="assets/gestion-academica.svg" alt="Gestión académica" width="400" /></a>
</p>

<p align="center">
<a href="https://github.com/MatiasAcunia/proyectoEDA"><img src="assets/editor-texto.svg" alt="Editor de texto" width="400" /></a>
<a href="https://github.com/MatiasAcunia/ProyectoUTEC"><img src="assets/consultas-utec.svg" alt="Consultas UTEC" width="400" /></a>
</p>

## Contraportadas

Cada edición incluye el problema, la solución y los componentes técnicos.

<details>
<summary>MA–01 · InventoryKit — abrir contraportada</summary>

InventoryKit nació como una forma de reutilizar operaciones que suelen repetirse en aplicaciones de gestión: registrar productos, entradas, salidas y ajustes, consultar existencias y analizar movimientos. Su persistencia SQLite conserva un historial de eventos, lo que permite reconstruir stock a partir de los movimientos registrados. La biblioteca separa la API pública, el almacenamiento, la construcción de consultas, la integración de fuentes externas y las estadísticas. El dashboard de demostración consume esa misma API, en lugar de duplicar la lógica de negocio. En el trabajo grupal me concentré en el diseño de la arquitectura, el motor de consultas y la integración de los componentes. El proyecto incluye ejemplos y pruebas automatizadas para comprobar contratos, transacciones, persistencia, filtros y análisis.

<details>
<summary>01 / Problema y arquitectura</summary>

**Problema:** Evitar reimplementar la lógica de stock y consultas en cada aplicación.

**Diseño:** Una biblioteca con API pública, persistencia basada en movimientos y adaptadores de datos. El dashboard demuestra cómo consumirla.

</details>

<details>
<summary>02 / Código, ejecución y verificación</summary>

Ejemplos reproducibles y pruebas automatizadas de transacciones, filtros, persistencia y estadísticas.

[API](https://github.com/MatiasAcunia/inventory-kit/blob/main/inventorykit/__init__.py) · [Motor de consultas](https://github.com/MatiasAcunia/inventory-kit/blob/main/inventorykit/query.py) · [Pruebas](https://github.com/MatiasAcunia/inventory-kit/tree/main/tests) · [Demostración](https://github.com/MatiasAcunia/inventory-kit/blob/main/dashboard/app.py)

[README / Instrucciones](https://github.com/MatiasAcunia/inventory-kit#readme)

</details>

**Estado:** Proyecto académico · [Repositorio](https://github.com/MatiasAcunia/inventory-kit)

</details>

<details>
<summary>MA–02 · MaccasDSA — abrir contraportada</summary>

MaccasDSA es un proyecto personal para estudiar los fundamentos de la programación mediante implementaciones propias en Java. En lugar de limitarme a utilizar las colecciones de la biblioteca estándar, trabajo con representaciones internas, operaciones, invariantes y casos límite de los tipos abstractos de datos. El repositorio organiza las implementaciones y sus pruebas, y documenta las estructuras y la aplicabilidad de los algoritmos. Maven y JUnit permiten construir y verificar el comportamiento de cada componente. El objetivo es mejorar mi criterio para elegir estructuras y analizar su complejidad, no simplemente acumular ejercicios. Es un proyecto en evolución, con una hoja de ruta que separa lo disponible de las próximas incorporaciones.

<details>
<summary>01 / Problema y arquitectura</summary>

**Problema:** Comprender las estructuras de datos a partir de su implementación, no solo de su API.

**Diseño:** Java, especificaciones de tipos abstractos y organización por estructuras.

</details>

<details>
<summary>02 / Código, ejecución y verificación</summary>

Pruebas unitarias con JUnit y evolución incremental según la hoja de ruta.

[Implementación](https://github.com/MatiasAcunia/MaccasDSA/tree/main/src/main) · [Pruebas](https://github.com/MatiasAcunia/MaccasDSA/tree/main/src/test) · [Hoja de ruta](https://github.com/MatiasAcunia/MaccasDSA/blob/main/docs/ROADMAP.md) · [Especificaciones](https://github.com/MatiasAcunia/MaccasDSA/tree/main/docs/tads)

[README / Instrucciones](https://github.com/MatiasAcunia/MaccasDSA#readme)

</details>

**Estado:** En desarrollo · [Repositorio](https://github.com/MatiasAcunia/MaccasDSA)

</details>

<details>
<summary>MA–03 · Gestión académica — abrir contraportada</summary>

Este proyecto académico modela la gestión de estudiantes, cursos e inscripciones mediante una aplicación de consola en Java y una base de datos MongoDB. El interés técnico está en separar la interfaz de usuario de las operaciones de negocio y del acceso a persistencia documental. El diseño permite trabajar con entidades y relaciones propias del dominio académico sin acoplar todas las operaciones a una única clase. El repositorio utiliza Maven para gestionar dependencias, y su documentación describe la configuración de la conexión a MongoDB. Fue una oportunidad para aplicar conceptos de persistencia, organización de código y modelado de datos fuera de una base relacional.

<details>
<summary>01 / Problema y arquitectura</summary>

**Problema:** Gestionar estudiantes, cursos e inscripciones sobre una base documental.

**Diseño:** Separación entre acceso a MongoDB, servicios de negocio e interfaz de consola.

</details>

<details>
<summary>02 / Código, ejecución y verificación</summary>

El README explica la configuración y la ejecución. No se atribuye cobertura de pruebas no comprobada.

[Código](https://github.com/MatiasAcunia/ProjectoMongoDB/tree/main/src/main) · [Dependencias](https://github.com/MatiasAcunia/ProjectoMongoDB/blob/main/pom.xml) · [Documentación](https://github.com/MatiasAcunia/ProjectoMongoDB/blob/main/README.md)

[README / Instrucciones](https://github.com/MatiasAcunia/ProjectoMongoDB#readme)

</details>

**Estado:** Proyecto académico · [Repositorio](https://github.com/MatiasAcunia/ProjectoMongoDB)

</details>

<details>
<summary>MA–04 · Editor de texto — abrir contraportada</summary>

Este editor de texto académico fue desarrollado en C++ para practicar diseño modular y tipos abstractos de datos. El problema se descompone en módulos especializados para el editor, el texto, las líneas y el diccionario. Cada módulo separa sus declaraciones de su implementación, y las operaciones del programa se construyen a partir de esas interfaces. El proyecto utiliza Make para organizar la compilación e incluye archivos de entrada para explorar su funcionamiento. Su valor está en el trabajo con representaciones y contratos de bajo nivel, así como en comprender cómo las estructuras de datos condicionan el diseño y el comportamiento de una aplicación.

<details>
<summary>01 / Problema y arquitectura</summary>

**Problema:** Modelar las operaciones de un editor mediante tipos abstractos de datos.

**Diseño:** Módulos de texto, línea, diccionario y editor con interfaces separadas.

</details>

<details>
<summary>02 / Código, ejecución y verificación</summary>

Compilación con Make y archivos de entrada incluidos en el repositorio.

[Editor](https://github.com/MatiasAcunia/proyectoEDA/blob/main/editor.cpp) · [Texto](https://github.com/MatiasAcunia/proyectoEDA/blob/main/texto.cpp) · [Construcción](https://github.com/MatiasAcunia/proyectoEDA/blob/main/makefile) · [Entrada](https://github.com/MatiasAcunia/proyectoEDA/blob/main/entrada)

[README / Instrucciones](https://github.com/MatiasAcunia/proyectoEDA#readme)

</details>

**Estado:** Proyecto académico · [Repositorio](https://github.com/MatiasAcunia/proyectoEDA)

</details>

<details>
<summary>MA–05 · Consultas UTEC — abrir contraportada</summary>

Este proyecto integrador explora la automatización de consultas institucionales utilizando Python, n8n y Gemini. La propuesta combina un flujo de procesamiento, una base documental y una etapa de validación, de forma que las consultas que no pueden resolverse adecuadamente se deriven a revisión humana. El código separa el procesamiento, las llamadas HTTP, la validación y la persistencia de resultados; el repositorio también contiene el workflow de n8n, documentación de diseño y pruebas del procesador. El interés principal es tratar el modelo como un componente de un sistema verificable, en lugar de confiar únicamente en una respuesta generada. El proyecto permanece en desarrollo.

<details>
<summary>01 / Problema y arquitectura</summary>

**Problema:** Automatizar consultas institucionales sin ocultar los casos que requieren revisión humana.

**Diseño:** Procesador Python, flujo n8n, base documental y validación explícita de resultados.

</details>

<details>
<summary>02 / Código, ejecución y verificación</summary>

Documentación de pruebas y pruebas del procesador.

[Diseño](https://github.com/MatiasAcunia/ProyectoUTEC/blob/main/docs/diseno.md) · [Procesador](https://github.com/MatiasAcunia/ProyectoUTEC/blob/main/processor.py) · [Workflow](https://github.com/MatiasAcunia/ProyectoUTEC/blob/main/n8n/workflow-consultas.json) · [Pruebas](https://github.com/MatiasAcunia/ProyectoUTEC/tree/main/tests)

[README / Instrucciones](https://github.com/MatiasAcunia/ProyectoUTEC#readme)

</details>

**Estado:** En desarrollo · [Repositorio](https://github.com/MatiasAcunia/ProyectoUTEC)

</details>

## Tecnologías y herramientas

| Categoría | Tecnologías |
|---|---|
| Lenguajes | Java · Python · C++ · SQL |
| Persistencia | SQLite · MongoDB |
| Datos y aplicaciones | Pandas · Requests · Streamlit |
| Herramientas y pruebas | Git · GitHub · Maven · JUnit · unittest · Make |
| IA y automatización | n8n · Gemini |

## Enfoque actual y disponibilidad

Actualmente profundizo en Java, Python, estructuras de datos y diseño de software. Mi objetivo es incorporarme al mundo laboral como desarrollador backend junior o mediante una pasantía en Montevideo, idealmente compatible con mis estudios. Me interesa participar en proyectos reales, aprender de un equipo y aportar soluciones que pueda probar, mantener y mejorar.

## Próximos proyectos

Ideas y objetivos de aprendizaje, no lanzamientos completados.

<details>
<summary>Backend y APIs REST</summary>

Construir aplicaciones propias con Java, Spring Boot, PostgreSQL y Docker, con persistencia, pruebas e integración.

</details>

<details>
<summary>Datos deportivos</summary>

Explorar una biblioteca de análisis de datos futbolísticos con Python y SQL analítico.

</details>

<details>
<summary>IA aplicada</summary>

Desarrollar proyectos de análisis de datos y visión artificial, con herramientas verificables y modelos como componentes del sistema.

</details>

## Conectemos

[GitHub](https://github.com/MatiasAcunia) · [LinkedIn](https://www.linkedin.com/in/mat%C3%ADas-acu%C3%B1a-324763435/) · [matiasacu0408@gmail.com](mailto:matiasacu0408@gmail.com)

[Volver a la discografía](#discografía)
