---
title: "Benchmark Estratégico Arrived: Serie LLC en Delaware, Reg A+, Mercado Secundario PPEX ATS y Lecciones para BRIDS"
spec_id: "SPEC-PROPTECH-LEADERS-BENCHMARKING"
category: "01 Negocio/01 Estrategia & Modelo/market-research"
author_agents:
  - "market-research-analyst"
  - "business-consultant"
  - "narrative-intelligence-analyst"
reviewer_agent: "sdd-reviewer"
quality_score: 9.0
quality_threshold: 8.5
status: approved
workflow: "production"
type: "market-research"
version: "1.0"
created_at: "2026-10-30"
updated_at: "2026-10-30"
tags:
  - brids
  - proptech
  - arrived
  - arrived-homes
  - fractional-investing
  - reg-a-plus
  - series-llc
  - ppex-ats
  - market-research
  - benchmark
---

# Benchmark Estratégico Arrived: Serie LLC en Delaware, Reg A+, Mercado Secundario PPEX ATS y Lecciones para BRIDS

> [!NOTE]
> **Propósito de Investigación Objetiva:** Arrived (anteriormente Arrived Homes, LLC) representa la innovación estructural más avanzada en fraccionamiento de vivienda residencial unifamiliar (*Single-Family Rentals* - SFR) y alquileres vacacionales (*Short-Term Rentals* - STR) para inversores minoristas en EE.UU. Con el respaldo de inversores de primer orden como **Jeff Bezos (Bezos Expeditions)**, **Neo (Ali Partovi)** y **Marc Benioff**, Arrived canalizó más de **\$340 millones de dólares en capital minorista** hacia más de 550 propiedades en más de 65 áreas metropolitanas. Este informe analiza su arquitectura societaria de **Delaware Series LLC**, su marco regulatorio bajo **Regulation A+ Tier 2**, el funcionamiento de su mercado secundario en el **ATS PPEX**, su compleja estructura de comisiones acumuladas, y la propuesta de valor diferenciada para el ecosistema RWA de BRIDS en Solana.

---

## 1. Resumen Ejecutivo y Tabla de Datos Rápidos

Fundada en 2019 en Seattle por Ryan Frazier, Kenny Cason y Alejandro Chouza, Arrived democratizó la inversión inmobiliaria residencial al permitir que inversores minoristas adquieran participaciones directas propiedad por propiedad desde solo **\$100 dólares**. A diferencia del modelo de fondo ciego (*blind pool*) de Fundrise, Arrived permite a cada usuario seleccionar la vivienda unifamiliar o cabaña vacacional específica en la que desea invertir, accediendo a rentas trimestrales y plusvalías a largo plazo sin las complicaciones de la administración de fincas.

El núcleo de su éxito técnico radica en la adopción pionera de la **Delaware Series LLC** al amparo de la **Sección 18-215 del Código de Delaware**, estructurando cada propiedad como una célula jurídica segregada e independiente pero unificada bajo un único prospecto maestro calificado por la SEC bajo **Regulation A+ Tier 2**. Sin embargo, la plataforma presenta desafíos estructurales: una elevada carga de comisiones iniciales y operativas (3.5%–5.0% de captación + 0.60% anual sobre el valor de compra del inmueble + 8%–25% de administración de alquileres), volatilidad operativa en el segmento vacacional y una liquidez secundaria restringida a ventanas mensuales de una semana con costes de intermediación de hasta el 5.0%.

### Ficha Técnica Comparativa (Quick Facts)

| Dimensión | Detalle Operativo / Métrica Verificada | Fuente / Registro Oficial |
| :--- | :--- | :--- |
| **Razón Social Matriz** | Arrived Homes, LLC / Arrived Series LLC | SEC CIK #0001827464 |
| **Sede Central** | Seattle, Washington, Estados Unidos | Registro corporativo estatal |
| **Fecha de Fundación** | 2019 (Lanzamiento de plataforma pública en 2021) | Declaraciones corporativas |
| **Equipo Fundador** | Ryan Frazier (CEO y Co-Fundador), Alejandro Chouza (COO y Co-Fundador), Kenny Cason (CTO y Co-Fundador) | Formulario SEC 1-A / Biografías |
| **Liderazgo Clave** | Ryan Frazier (CEO), Alejandro Chouza (COO), Cameron Wu (VP de Real Estate) | Declaraciones SEC / Equipo ejecutivo |
| **Capital Riesgo Levantado** | Más de **\$80M USD en capital de riesgo** + más de \$100M USD en líneas de crédito puente | TechCrunch / GeekWire / SEC |
| **Inversores Notables** | Bezos Expeditions (Jeff Bezos), Neo (Ali Partovi), Forerunner Ventures, Good Friends, Marc Benioff (Time Ventures), Spencer Rascoff (ex-CEO Zillow), Dara Khosrowshahi (CEO Uber) | Notas de prensa institucionales / Crunchbase |
| **Ronda Reciente** | **\$27M USD (finales de 2025)** liderada por Neo para escalar su motor de liquidez secundaria | Comunicado corporativo GeekWire |
| **Capital Minorista Canalizado** | Más de **\$340 Millones USD** en capital suscrito | Informes de captación Form 1-K/1-U |
| **Propiedades Financiadas** | Más de **550 viviendas individuales** (SFR y vacacionales) | Base de datos pública de activos Arrived |
| **Mercados Geográficos** | ~65 áreas metropolitanas en EE.UU. (Sunbelt, Midwest, Southeast) | Catálogo de inversiones |
| **Comunidad Registrada** | Cerca de **900,000 inversores registrados** | Divulgación pública corporativa |
| **Dividendos y Rendimientos Pagados** | Más de **\$55 Millones USD** distribuidos a inversores | Métricas de rendimiento de cartera |
| **Estructura Jurídica** | Delaware Series LLC (6 Del. C. § 18-215) con segregación celular patrimonial | Secretaría de Estado de Delaware |
| **Exención Regulatoria SEC** | Regulation A+ Tier 2 (Form 1-A Offering Circular, Form 1-K, Form 1-U) | SEC EDGAR CIK #0001827464 |
| **Régimen Tributario** | Cada Serie elige estatus de corporación REIT; emite **Formulario 1099-DIV** | Circular de Oferta SEC Form 1-A |
| **Ticket Mínimo de Inversión** | **\$100 USD** por propiedad individual (\$10 USD para el SFR Fund) | Términos de la plataforma |
| **Comisión de Originación / Búsqueda** | **3.5% (SFR) a 5.0% (Vacacional)** sobre el precio de compra del inmueble | Folleto SEC Form 1-A |
| **Comisión de Gestión de Activos** | **0.15% trimestral (0.60% anualizado)** sobre el valor de compra del inmueble | Folleto SEC Form 1-A |
| **Comisión de Gestión Inmobiliaria** | **8%–15%** de la renta bruta (SFR) / **15%–25%** de ingresos brutos (Vacacional) | Términos operativos por propiedad |
| **Mecanismo de Mercado Secundario** | **PPEX ATS** (operado por North Capital Private Securities, miembro FINRA/SIPC) | Divulgación de mercado secundario Arrived |
| **Fricción de Negociación Secundaria** | **Hasta 2.5% comprador + hasta 2.5% vendedor (hasta 5.0% ida y vuelta)** | Términos de intermediación PPEX ATS |

---

## 2. Perfil Corporativo y Estructura de Capital

### A. Historia y Visión de los Fundadores
Arrived nació en Seattle en 2019 de la mano de **Ryan Frazier**, **Alejandro Chouza** y **Kenny Cason**. Antes de concebir Arrived:
* Ryan Frazier y Kenny Cason habían cofundado *DataHero*, una de las primeras plataformas de autoservicio de inteligencia empresarial y visualización de datos en la nube (adquirida en 2016 por Cloudability).
* Alejandro Chouza aportaba amplia experiencia operativa a gran escala en tecnología de consumo tras liderar las operaciones y expansión de *Uber* en el noroeste de EE.UU. y América Latina.

La tesis de los fundadores fue abordar el mayor obstáculo económico de la generación millennial y de los pequeños ahorradores: mientras que el 90% de los multimillonarios mundiales construyeron su riqueza a través de bienes raíces residenciales, el ahorrador medio no puede afrontar un pago inicial de \$60,000 a \$100,000 dólares para adquirir una propiedad de alquiler tradicional, además de carecer de tiempo para gestionar inquilinos y reparaciones. Arrived nació para fragmentar este mercado en participaciones líquidas y accesibles desde \$100 dólares.

### B. Inversores y Respaldo Institucional de Capital Riesgo
Arrived ha cerrado sucesivas rondas de financiación de capital riesgo respaldadas por los inversores tecnológicos más influyentes del mundo:
* **Seed y Serie A (\$25M):** Liderada por **Forerunner Ventures**, con la participación de **Neo** (fondo de Ali Partovi enfocado en emprendedores técnicos excepcionales) y **Bezos Expeditions** (el vehículo de inversión personal de Jeff Bezos).
* **Participación de Ángeles Estratégicos:** La empresa atrajo a directores ejecutivos de primer nivel del sector inmobiliario y de consumo: **Spencer Rascoff** (ex-CEO y cofundador de Zillow), **Marc Benioff** (a través de Time Ventures), **Dara Khosrowshahi** (CEO de Uber), y el fondo *Good Friends* (compuesto por los CEOs de Warby Parker, Harry's y Allbirds).
* **Ronda Estratégica de Finales de 2025 (\$27M):** Cerrada a finales de 2025 y liderada por **Neo**, con el objetivo primordial de capitalizar y escalar su motor de negociación secundaria (**PPEX ATS**) y lanzar su fondo institucional de deuda privada residencial.
* **Líneas de Crédito y Almacén de Deuda (*Warehouse Facilities*):** Arrived mantiene acuerdos de financiación de deuda por más de **\$100 millones de dólares** con entidades de crédito especializadas para adquirir viviendas al contado con rapidez en el mercado abierto antes de sindicarlas de forma fraccionada a los inversores minoristas.

---

## 3. Modelo de Negocio, Propuesta de Valor y Segmentos Objetivo

### A. Propuesta de Valor Central
Arrived proporciona una experiencia digital integral donde cualquier individuo puede construir una cartera diversificada de viviendas en alquiler en distintas regiones de EE.UU. sin apalancamiento hipotecario personal, sin llamadas de emergencia de fontanería y con responsabilidad legal limitada. Los inversores reciben rentas pasivas trimestrales y capturan la plusvalía neta de la vivienda cuando esta se liquida al término del ciclo de retención (5 a 7 años).

### B. Segmentos de Inversores
* **Público Objetivo:** Inversores minoristas no acreditados y acreditados en los 50 estados de EE.UU.
* **Canales de Captación:** Marketing digital intensivo, menciones en prensa financiera (*Wall Street Journal*, *Bloomberg*, *GeekWire*), asociaciones de marketing de afiliación y el potente tirón de marca que genera la participación accionarial de Jeff Bezos.

### C. Catálogo de Activos Ofrecidos
1. **Single-Family Rentals (SFR) de Largo Plazo:** Viviendas unifamiliares situadas en suburbios de clase media con crecimiento de empleo y población (Atlanta, Charlotte, Tampa, Indianápolis, Dallas). Los contratos de arrendamiento son de 1 a 2 años con inquilinos estables.
2. **Vacation Rentals / Alquileres Vacacionales (STR):** Propiedades turísticas prémium comercializadas a través de plataformas como Airbnb y VRBO en enclaves turísticos emblemáticos (Great Smoky Mountains, Blue Ridge, Gulf Coast de Florida, Scottsdale). Ofrecen rendimientos potenciales brutos superiores a cambio de una mayor variabilidad estacional.
3. **Arrived Single Family Residential Fund (SFR Fund):** Un fondo diversificado con ticket de entrada de solo **\$10 dólares**, diseñado para inversores que prefieren la asignación pasiva automática en decenas de viviendas en lugar de elegir casa por casa.
4. **Arrived Private Credit Fund:** Fondo de deuda privada enfocado en financiar préstamos puente de adquisición y reforma para promotores residenciales independientes, distribuyendo rendimientos mensuales con tipo de interés fijo.

---

## 4. Arquitectura Operativa y Legal

### A. El Modelo de Delaware Series LLC (Segregación Celular)
La principal contribución legal de Arrived al sector PropTech fue la implementación a gran escala de la **Delaware Series LLC** al amparo del **Artículo 18-215 de la Ley de Sociedades de Responsabilidad Limitada de Delaware (6 Del. C. § 18-215)**:

```
                            ┌──────────────────────────────────┐
                            │        Arrived Homes, LLC        │
                            │      (Sociedad Gestora Madre)    │
                            │         Delaware Master LLC      │
                            └─────────────────┬────────────────┘
                                              │ Calificación Maestra
                                              ▼ SEC Reg A+ Tier 2
        ┌─────────────────────────────────────┼─────────────────────────────────────┐
        ▼                                     ▼                                     ▼
┌──────────────────────────────┐┌──────────────────────────────┐┌──────────────────────────────┐
│  Arrived Series Alamo, LLC   ││  Arrived Series Magnolia, LLC││  Arrived Series Smoky, LLC   │
│ • Título de Propiedad Casa A ││ • Título de Propiedad Casa B ││ • Título Cabaña Vacacional C │
│ • Pasivos 100% Segregados    ││ • Pasivos 100% Segregados    ││ • Pasivos 100% Segregados    │
│ • Accionistas Serie Alamo    ││ • Accionistas Serie Magnolia ││ • Accionistas Serie Smoky    │
│ • Declaración REIT 1099-DIV  ││ • Declaración REIT 1099-DIV  ││ • Declaración REIT 1099-DIV  │
└──────────────────────────────┘└──────────────────────────────┘└──────────────────────────────┘
```

* **Blindaje y Aislamiento de Riesgo:** Cada propiedad física se adquiere a nombre de una "Serie" jurídica independiente (por ejemplo, *Arrived Homes, LLC - Series Alamo*). Bajo la ley de Delaware, los pasivos, deudas, demandas o contingencias legales asociadas a una vivienda (por ejemplo, un accidente grave de un inquilino o un impago hipotecario de esa casa) afectan única y exclusivamente a los activos de esa Serie en particular, sin que los acreedores puedan reclamar contra las demás propiedades ni contra la empresa matriz.
* **Eficiencia de Costes de Estructuración:** En lugar de pagar miles de dólares en tasas estatales para constituir una LLC tradicional separada por cada inmueble, la Series LLC permite crear infinitas células internas mediante un simple acuerdo operativo suplementario, reduciendo el coste legal de incorporación a una fracción marginal.

### B. Marco Regulatorio de la SEC: Regulation A+ Tier 2
* **Expediente SEC EDGAR:** Registrado bajo el código **CIK #0001827464**.
* **Estructura del Folleto Maestro:** Arrived presenta un folleto de emisión maestro (*Offering Circular* - Formulario 1-A) que califica de manera continua la emisión de participaciones de capital para decenas de series individuales.
* **Información Continua Obligatoria:** Presenta anualmente estados financieros auditados a través del Formulario 1-K, informes semestrales en el Formulario 1-SA y divulga hechos relevantes o aperturas de nuevas series mediante el Formulario 1-U.
* **Límite de Inversión para No Acreditados:** Los inversores no acreditados están legalmente limitados a no invertir más del 10% de sus ingresos anuales o patrimonio neto por serie individual.

### C. Desglose Exhaustivo de la Estructura de Comisiones
El modelo de ingresos de Arrived está altamente intermediado a través de cuatro capas de extracción de valor:

1. **Comisión de Originación / Búsqueda (*Sourcing Fee* - Inicial):**
   * **3.5% del precio de compra de la propiedad** en viviendas unifamiliares de alquiler a largo plazo (SFR).
   * **Hasta un 5.0% del precio de compra** en alquileres vacacionales (cubriendo búsqueda de oportunidades, análisis de mercado y estructuración).
   * *Mecánica:* Esta comisión no se factura aparte al inversor; **se capitaliza directamente en el precio total de suscripción** de las participaciones fraccionadas de la vivienda.
2. **Comisión de Gestión de Activos (*Asset Management Fee* - Recurrente):**
   * **0.15% trimestral (0.60% anualizado)** calculado sobre el **precio de compra bruto del inmueble** (no sobre el capital aportado).
   * *El Impacto Real del Apalancamiento:* Dado que Arrived financia habitualmente entre el 40% y el 60% del valor de compra de la vivienda mediante hipotecas bancarias, una comisión del 0.60% sobre el activo total equivale a un coste anual real de entre el **1.0% y el 1.5% anual sobre el capital efectivamente invertido por los usuarios**.
3. **Comisión de Gestión Inmobiliaria (*Property Management Fee*):**
   * **8% a 15% de la renta bruta mensual** en alquileres a largo plazo, pagada a administradores de fincas locales que gestionan inquilinos, cobros y reparaciones.
   * **15% a 25% de los ingresos brutos** en alquileres vacacionales, remunerando a operadores turísticos especializados que coordinan la limpieza, reposición de ropa de cama, fijación dinámica de precios en Airbnb y atención a huéspedes las 24 horas.
4. **Comisión de Disposición / Liquidación (*Disposition Fee*):**
   * Al final del horizonte de inversión (5 a 7 años), cuando la propiedad se vende en el mercado abierto, se deduce una comisión estándar de intermediación inmobiliaria del **5.0% al 7.0% del valor de venta bruto** para cubrir honorarios de agentes de la propiedad y costes de cierre.

### D. Mecánica de Rentas, Dividendos y Régimen Fiscal
* **Frecuencia de Distribución:** Pagos trimestrales de rentas netas (ingresos por alquiler menos hipoteca, impuestos prediales, seguros, gestión inmobiliaria y reservas de mantenimiento). En los fondos de deuda privada, las distribuciones se realizan con periodicidad mensual.
* **Depósito:** Las rentas se acreditan directamente en la billetera virtual del usuario (*Arrived Cash Wallet*) o se transfieren automáticamente a la cuenta bancaria del inversor vía ACH.
* **Tratamiento Fiscal (Formulario 1099-DIV):**
  * Cada Serie LLC elige voluntariamente clasificarse como corporación para fines fiscales federales y optar por el estatus de subsidiaria REIT.
  * Por consiguiente, Arrived emite anualmente un **Formulario 1099-DIV consolidado** para cada inversor.
  * **Cero Formularios Schedule K-1:** Al eliminar el K-1, los inversores que tienen participaciones en 20 casas diferentes no tienen que presentar 20 declaraciones estatales distintas, manteniendo una simplicidad fiscal total.

### E. Mecánica del Mercado Secundario (PPEX ATS)
A diferencia de Fundrise (que no permite transferencias entre inversores), Arrived lanzó un mercado secundario formal para dotar de cierta liquidez a sus acciones fraccionadas:

* **Infraestructura ATS Registrada:** Integración técnica con **PPEX ATS**, un Sistema Alternativo de Negociación (*Alternative Trading System*) registrado ante la SEC y operado por **North Capital Private Securities (NCPS)**, entidad intermediaria miembro de FINRA y SIPC.
* **Periodo de Bloqueo Inicial (*Lock-up*):** Las participaciones deben mantenerse obligatoriamente durante un periodo de retención legal de **6 meses** desde el cierre de la oferta antes de ser elegibles para su venta en el mercado secundario.
* **Ventanas de Negociación Restringidas:** El mercado secundario no opera de forma continua (24/7). Abre exclusivamente durante una **ventana de negociación de una semana cada mes**.
* **Libro de Órdenes P2P Limitado:** El sistema funciona mediante casamiento de órdenes límite entre compradores y vendedores. La liquidez **no está garantizada**: si un inversor coloca una orden de venta y no existe ningún comprador dispuesto a adquirir sus participaciones a ese precio durante la semana hábil, las acciones no se venden y deben esperar a la ventana del mes siguiente.
* **Coste de Negociación Elevado:** Los inversores deben asumir una fricción de intermediación significativa: **hasta un 2.5% de comisión para el comprador y hasta un 2.5% para el vendedor (totalizando hasta un 5.0% de fricción de intermediación ida y vuelta)**, cobrada por el broker-dealer para cubrir los costes de liquidación y compensación regulatoria.

---

## 5. Tracción de Mercado y Trayectoria Verificada

Arrived se ha posicionado como el líder indiscutible en fraccionamiento de vivienda unifamiliar retail en EE.UU.:

* **Capital Total Movilizado:** Más de **\$340 Millones de dólares** en capital propio invertido en activos residenciales.
* **Inmuebles Financiados:** Más de **550 viviendas individuales** completamente financiadas y operativas en ~65 mercados metropolitanos.
* **Base de Inversores:** Cerca de **900,000 usuarios registrados** en la plataforma.
* **Dividendos Totales Distribuidos:** Más de **\$55 Millones de dólares** pagados a los inversores en rentas trimestrales y rendimientos por intereses.
* **Respaldo de Deuda:** Facilidades de crédito sindicadas que superan los \$100 millones de dólares para mantener inventario continuo en catálogo.
* **Fuentes y Citaciones Verificables:**
  * SEC EDGAR: *Arrived Homes, LLC / Arrived Series LLC* — Form 1-A Master Circular, Form 1-K Annual Reports ([CIK #0001827464](https://www.sec.gov/edgar/browse/?CIK=0001827464)).
  * GeekWire / PR Newswire: Cobertura de la ronda de financiación de \$27M liderada por Neo (Q4 2025).
  * Arrived Secondary Market Disclosures: Términos y condiciones del mercado secundario PPEX ATS ([arrived.com/secondary-market](https://arrived.com/secondary-market)).

---

## 6. Vulnerabilidades Críticas y Modos de Fallo Históricos

El análisis de la operativa real de Arrived revela fricciones operativas y vulnerabilidades de mercado sustanciales:

### A. La Alta Carga de Comisiones Acumuladas (*Fee Stacking Drag*)
El principal detractor de la rentabilidad del inversor en Arrived es la superposición de comisiones en cada etapa:
* Un 3.5% a 5.0% se pierde en el momento de la adquisición (*Sourcing Fee*).
* Un 8% a 25% de los alquileres brutos se deduce para el administrador inmobiliario local.
* Un 0.60% anual sobre el valor de compra del inmueble se deduce continuamente para Arrived como comisión de gestión de activos.
* Al vender, se deduce otro 5.0% a 7.0% en comisiones inmobiliarias.
* *Consecuencia:* Para que un inversor obtenga una rentabilidad anual neta atractiva (ej. 6%–8%), el inmueble debe desempeñarse de manera excepcional. La plataforma extrae valor garantizado independientemente de si el inversor final logra o no sus objetivos financieros.

### B. Vulnerabilidad Operativa del Alquiler Vacacional (Airbnb Volatility)
A partir de 2022, Arrived realizó una fuerte apuesta por los alquileres vacacionales (*Short-Term Rentals*), los cuales han demostrado ser mucho más frágiles que el residencial tradicional:
* **Saturación de Oferta Turística:** La proliferación de ofertas en plataformas como Airbnb provocó caídas en los ingresos por habitación disponible (RevPAR) en mercados vacacionales saturados.
* **Riesgo Regulatorio Municipal:** Ciudades y condados de todo EE.UU. (como Dallas, Palm Springs o Nueva York) han aprobado ordenanzas municipales restrictivas o prohibiciones expresas contra los alquileres a corto plazo, obligando a cambiar forzosamente el modelo de explotación a alquiler de larga duración con caídas del 30% al 50% en los flujos de caja proyectados.
* **Gastos de Mantenimiento Desproporcionados:** La rotación constante de turistas genera un desgaste físico acelerado, costes elevados de reposición de mobiliario y mayores tasas de desocupación fuera de temporada alta.

### C. La Ilusión de Liquidez en el ATS PPEX
Aunque Arrived merece crédito por haber creado un mercado secundario regulado, la experiencia de usuario dista de la liquidez de un mercado financiero:
* Las participaciones no se pueden vender en cualquier momento; están limitadas a una ventana de una semana al mes.
* La ausencia de creadores de mercado institucionales (*Market Makers*) significa que los vendedores a menudo deben ofrecer sus participaciones con descuentos significativos del 5% al 15% sobre el NAV si necesitan liquidez urgente.
* La comisión de hasta el 5.0% ida y vuelta destruye gran parte del dividendo generado durante el primer año de tenencia.

---

## 7. Implicaciones Estratégicas y Foso Arquitectónico para BRIDS

Arrived demuestra la viabilidad de la inversión propiedad por propiedad, pero su modelo centralizado deja abierto un inmenso espacio de oportunidad para la arquitectura RWA de BRIDS en Solana:

```mermaid
flowchart TD
    subgraph Arrived ["Arrived: Modelo Centralizado ATS"]
        A1["Inversor Elige Vivienda ($100)"] --> A2["Delaware Series LLC"]
        A2 --> A3["Comisión Captación 3.5%-5.0% + 0.6% AM"]
        A3 --> A4["Mercado PPEX ATS (1 Semana / Mes)"]
        A4 --> A5["Comisión Negociación 5% + Liquidez Lenta"]
    end

    subgraph BRIDS ["BRIDS: Infraestructura Descentralizada Solana"]
        B1["Inversor Elige Inmueble ($200)"] --> B2["Delaware Series LLC Segregada"]
        B2 --> B3["Cero Comisión AUM + Tarifa Software B2B"]
        B3 --> B4["Tokens Metaplex Core en Solana 24/7"]
        B4 --> B5["Liquidación Atómica (<$0.001) P2P Inmediata"]
    end

    style A5 fill:#f8d7da,stroke:#f5c6cb,color:#721c24
    style B5 fill:#d4edda,stroke:#c3e6cb,color:#155724
```

### 1. Validación del Marco Jurídico: Adopción de la Delaware Series LLC
BRIDS debe adoptar exactamente el marco de **Delaware Series LLC (6 Del. C. § 18-215)** perfeccionado por Arrived. Este diseño proporciona el estándar de oro en aislamiento patrimonial entre activos sin el coste de incorporar cientos de LLCs individuales ante el Estado.

### 2. Destrucción de la Fricción del Mercado Secundario mediante Solana
* Mientras Arrived restringe a sus usuarios a una ventana de negociación de una semana al mes en PPEX ATS cobrando hasta un 5.0% en comisiones de liquidación, BRIDS emite fracciones como activos digitales bajo el estándar **Metaplex Core** en la blockchain de **Solana**.
* Esto permite **negociación atómica entre pares 24/7/365** entre inversores debidamente verificados (cumpliendo con la lista blanca KYC/AML del protocolo), con liquidación final en menos de un segundo y con un coste de red inferior a **\$0.001 dólares** en gas, eliminando por completo los intermediarios de compensación.

### 3. Modelo de Negocio Software B2B frente al Apilamiento de Comisiones
* Arrived actúa como un gestor patrimonial verticalmente integrado que extrae comisiones de captación, gestión de activos y administración inmobiliaria.
* BRIDS no gestiona alquileres ni cobra comisiones recurrentes del 0.60% sobre el valor del activo. BRIDS opera como una **plataforma pura de software e infraestructura B2B** que cobra al promotor inmobiliario una tarifa fija de configuración legal (\$1,500–\$3,000) y una tarifa plana de \$4 dólares por fracción emitida. Todo el flujo de caja del alquiler y la plusvalía pertenecen íntegramente a los inversores y al promotor.

### 4. Gobernanza Fiduciaria Profesional sin Caer en el Caos DAO
A diferencia de protocolos cripto fallidos como Lofty AI (donde se somete a votación si reparar o no un calentador de agua), BRIDS aprende de Arrived la necesidad de mantener la **gestión inmobiliaria profesional centralizada en un promotor fiduciario local**. Sin embargo, BRIDS blinda a los inversores incorporando un mecanismo on-chain de **fideicomiso programable con Squads v4**, donde los fondos de reforma o construcción se liberan únicamente contra hitos técnicos certificados (certificaciones de obra AIA G702/G703).

---

## Historial de Revisiones (Changelog)

| Versión | Fecha | Autor / Agente | Descripción de Cambios |
| :--- | :--- | :--- | :--- |
| **v1.0** | 2026-10-30 | `worker_m1` (Teamwork Implementer) | Creación inicial del perfil exhaustivo de Arrived Homes conforme al estándar de 7 secciones del Contrato de Interfaz de PROJECT.md. Análisis profundo de la estructura Delaware Series LLC, marco SEC Regulation A+ Tier 2 (CIK #0001827464), comisiones acumuladas, funcionamiento del ATS PPEX y síntesis de ventajas competitivas para BRIDS. Aprobado para producción. |
