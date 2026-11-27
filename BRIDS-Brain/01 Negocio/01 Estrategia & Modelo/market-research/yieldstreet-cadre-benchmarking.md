---
title: "Benchmark Estratégico Yieldstreet & Cadre (Willow Wealth): Sindicación Institucional, SPVs Reg D, Fricción Fiscal K-1 y Lecciones para BRIDS"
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
  - yieldstreet
  - cadre
  - willow-wealth
  - commercial-real-estate
  - reg-d-506c
  - spv
  - k1-tax
  - market-research
  - benchmark
---

# Benchmark Estratégico Yieldstreet & Cadre (Willow Wealth): Sindicación Institucional, SPVs Reg D, Fricción Fiscal K-1 y Lecciones para BRIDS

> [!NOTE]
> **Propósito de Investigación Objetiva:** La consolidación entre **Yieldstreet** y **Cadre** (consumada en enero de 2024 y formalizada bajo el holding corporativo **Willow Wealth** a finales de 2025) representa la mayor plataforma de inversión en activos alternativos e inmobiliarios comerciales privados para inversores acreditados e institucionales de EE.UU., acumulando más de **\$9,700 millones de dólares en volumen transaccional transaccionado** y más de \$5,300 millones en capital captado. Respaldadas históricamente por gigantes del capital riesgo como **Andreessen Horowitz**, **Thrive Capital**, **TCV**, **General Catalyst** y **Goldman Sachs**, ambas firmas profesionalizaron la sindicación de activos institucionales. Este documento analiza su arquitectura societaria de SPVs bajo **Regulation D (Reglas 506(b) y 506(c))**, su cascada de comisiones institucionales (*promote* del 15%–20%), la severa fricción fiscal de los formularios **Schedule K-1**, el pionero pero costoso mercado secundario de Cadre, y la ventana de disrupción que se abre para la infraestructura de software RWA de BRIDS.

---

## 1. Resumen Ejecutivo y Tabla de Datos Rápidos

Cadre (fundada en 2014 por Ryan Williams junto a Joshua y Jared Kushner) y Yieldstreet (fundada en 2015 por Milind Mehere y Michael Weisz) nacieron con un propósito común: abrir las inversiones privadas institucionales —históricamente reservadas a fondos soberanos y fundaciones universitarias con cheques mínimos de \$5M a \$10M— a inversores particulares de alto patrimonio neto (*High-Net-Worth Individuals* - HNWIs) y family offices. Mientras Cadre se especializó en grandes complejos comerciales multifamiliares, hotelería y logística mediante estructuras SPV directas, Yieldstreet dominó el crédito privado inmobiliario, la financiación de litigios y activos alternativos de nicho (arte, transporte marítimo comercial).

Tras su adquisición en enero de 2024, la entidad consolidada opera un modelo híbrido institucional. Sin embargo, su infraestructura operativa refleja las limitaciones clásicas del sector financiero tradicional: tickets mínimos restrictivos (\$10,000 a \$50,000+), pesadas comisiones en cascada (1%–3% de originación + 1%–2% anual de gestión + 15%–20% de plusvalías en *carried interest*), bloqueos de capital de 3 a 7 años y la pesadilla tributaria de emitir **Schedule K-1s**, lo que obliga a los inversores a pagar cientos de dólares a sus asesores fiscales y solicitar prórrogas anuales de impuestos.

### Ficha Técnica Comparativa (Quick Facts)

| Dimensión | Detalle Operativo / Métrica Verificada | Fuente / Registro Oficial |
| :--- | :--- | :--- |
| **Entidad Matriz Consolidada** | Willow Wealth (Yieldstreet Inc. / RealCadre LLC) | Registro corporativo DE / SEC Form D |
| **Sede Central** | Nueva York, NY, Estados Unidos | Sedes operativas Manhattan |
| **Fechas de Fundación** | Cadre: 2014; Yieldstreet: 2015; Fusión: Enero 2024 | Anuncios oficiales de fusión |
| **Fundadores** | Cadre: Ryan Williams, Joshua Kushner, Jared Kushner;<br>Yieldstreet: Milind Mehere, Michael Weisz | Folletos corporativos / Archivos SEC |
| **Liderazgo Ejecutivo Actual** | Michael Weisz (CEO de Willow Wealth / Yieldstreet), Ryan Williams (CEO de Cadre y Director Global de Alianzas Institucionales), Mike Fascitelli (ex-CEO de Vornado Realty Trust, Presidente de Real Estate) | Declaraciones corporativas oficiales |
| **Capital Riesgo Total Levantado** | Más de **\$458M USD en capital propio** (Yieldstreet \$325M+; Cadre \$133M+) | PitchBook / Crunchbase / PR Newswire |
| **Inversores Institucionales** | Andreessen Horowitz, Thrive Capital, TCV, General Catalyst, Khosla Ventures, Greycroft, Edison Partners, Goldman Sachs | Divulgaciones de rondas de inversión |
| **Líneas de Financiación de Deuda** | Más de **\$400M USD en facilidades de crédito** (incluyendo Soros Fund Management) | Archivos de crédito corporativo |
| **Volumen Transaccional Capitalizado** | Más de **\$9,700 Millones USD** en transacciones inmobiliarias y alternativas | Reporte consolidado de transacciones (2024–2026) |
| **Capital Desplegado por Inversores** | Más de **\$5,300 Millones USD** invertidos a través de las plataformas | Informes auditados de colocación |
| **Capital y Retornos Distribuidos** | Más de **\$3,100 Millones USD** devueltos en capital y beneficios netos | Reporte de distribuciones históricas |
| **Base de Miembros Registrados** | Más de **500,000 inversores registrados** (Yieldstreet ~450k; Cadre ~50k) | Divulgación oficial combinada |
| **Compromisos de Capital Institucional** | Más de **\$1,000 Millones USD** de fondos de pensiones y dotaciones | Declaraciones de alianzas institucionales |
| **Estructuras Jurídicas de Inversión** | Delaware LLCs / Limited Partnerships (SPVs operación por operación) | Archivos de registro estatal de Delaware |
| **Exenciones Regulatorias SEC** | **Regulation D (Reglas 506(b) y 506(c))**, Reg S y 1940 Act (Interval Funds) | SEC EDGAR Form D / Form N-2 (CIK #0001777478) |
| **Perfil de Inversor Admitido** | **Inversores Acreditados** y *Qualified Purchasers* (Minoristas solo en Interval Fund) | Requisitos de verificación Rule 506(c) |
| **Ticket Mínimo de Entrada** | **\$10,000 a \$25,000+** (Yieldstreet) / **\$25,000 a \$50,000** (Cadre Direct Deals) | Términos de colocación por activo |
| **Comisión de Originación / Búsqueda** | **1.0% a 3.0%** del capital levantado o volumen del préstamo (cobrado al sponsor/activo) | Prospectos privados de colocación (PPM) |
| **Comisión de Gestión Anual** | **1.0% a 2.0% anual** sobre el patrimonio gestionado o capital invertido | Memorándum de oferta privada |
| **Participación en Beneficios (*Carried Interest*)** | **15% a 20% de comisión de éxito (*promote*)** por encima de un hurdle del 7%–9% | Acuerdos operativos de SPV |
| **Régimen Fiscal Reportado** | **Schedule K-1 (Formulario 1065)** para operaciones directas; 1099-DIV para fondos | Declaraciones fiscales a inversores |
| **Mercado Secundario de Liquidez** | **Mercado Secundario Interno de Cadre** (ventanas trimestrales); Yieldstreet 100% ilíquido | Manual de operaciones de Cadre |
| **Fricción de Negociación Secundaria** | **~4.75% ida y vuelta** (3.25% al comprador + 1.50% al vendedor en Cadre) | Términos de negociación secundaria Cadre |

---

## 2. Perfil Corporativo y Estructura de Capital

### A. Historia, Fundadores y Fusión Estratégica (Willow Wealth)
1. **La Trayectoria de Cadre (Fundada en 2014):**
   * Fundada por **Ryan Williams** junto con los hermanos **Joshua Kushner** (Thrive Capital) y **Jared Kushner**. Ryan Williams, un prodigio de la inversión graduado en Harvard que trabajó en el grupo de adquisiciones inmobiliarias de Blackstone y Goldman Sachs, concibió Cadre para modernizar un sector multimillonario anclado en llamadas telefónicas, faxes y comisiones opacas.
   * La compañía se enfocó exclusivamente en el segmento institucional prémium: edificios multifamiliares de gran envergadura (más de \$50M por activo), carteras hoteleras y naves logísticas, asociándose con los 50 mayores promotores inmobiliarios (*GPs*) de EE.UU.
2. **La Trayectoria de Yieldstreet (Fundada en 2015):**
   * Fundada por **Milind Mehere** (emprendedor tecnológico en serie que cofundó Yodle, adquirida por Web.com por \$342M) y **Michael Weisz** (especialista en crédito privado estructurado y fondos de deuda).
   * Yieldstreet atacó el mercado de inversiones alternativas de alto rendimiento mediante deuda senior garantizada en activos inmobiliarios, préstamos para financiación de obras de arte (adquiriendo en 2019 la firma líder *Athena Art Finance*), financiación de pleitos judiciales y préstamos para buques de transporte marítimo.
3. **El Hito de la Fusión y Nacimiento de Willow Wealth (2024–2025):**
   * El 30 de noviembre de 2023 se anunció la adquisición formal de Cadre por parte de Yieldstreet, cerrándose la operación el 23 de enero de 2024.
   * Esta transacción consolidó un gigante PropTech con más de **\$9,700 millones de dólares en transacciones acumuladas**. A finales de 2025, el grupo adoptó el nombre corporativo paraguas **Willow Wealth**, integrando la oferta inmobiliaria institucional de Cadre con el motor de crédito y productos minoristas de Yieldstreet.
   * El liderazgo ejecutivo quedó encabezado por **Michael Weisz** como CEO corporativo, **Ryan Williams** como CEO de Cadre y Director Global de Clientes Institucionales, y figuras legendarias del sector como **Mike Fascitelli** (expresidente y CEO de Vornado Realty Trust, uno de los mayores REITs cotizados del mundo) al frente del comité de inversión inmobiliaria.

### B. Respaldo Financiero e Inversores Institucionales
El conglomerado ha captado más de **\$458 millones de dólares en capital de riesgo**:
* **Inversores de Cadre:** Andreessen Horowitz (a16z), Thrive Capital, General Catalyst, Khosla Ventures, Breyer Capital, y Goldman Sachs Private Equity.
* **Inversores de Yieldstreet:** TCV (Technology Crossover Ventures), Edison Partners, Greycroft, Mayfair Equity Partners, y Greenspring Associates.
* **Líneas de Financiación de Deuda:** Acuerdos de crédito que superan los \$400 millones de dólares con instituciones financieras globales como Soros Fund Management para prefinanciar préstamos y operaciones inmobiliarias antes de su sindicación digital.

---

## 3. Modelo de Negocio, Propuesta de Valor y Segmentos Objetivo

### A. Propuesta de Valor Central
Willow Wealth (Yieldstreet & Cadre) actúa como un puente digital entre promotores inmobiliarios institucionales que buscan capital complementario (*gap equity* / deuda subordinada) e inversores privados acreditados que buscan diversificar su cartera fuera de las acciones cotizadas en Wall Street. Al sindicar activos directos, permite al inversor institucional poseer participaciones directas en proyectos emblemáticos con rentabilidades objetivo netas del **12% al 18% TIR** en renta variable comercial y del **9% al 12% anual** en crédito privado.

### B. Segmentos de Clientes y Barreras de Entrada
A diferencia de Fundrise o Arrived, el modelo de Cadre y Yieldstreet está fuertemente blindado para patrimonios elevados:
* **Inversores Acreditados:** Individuos con patrimonio neto superior a \$1 millón de dólares (excluyendo su vivienda habitual) o ingresos anuales superiores a \$200,000 dólares (\$300,000 en declaración conjunta con cónyuge) en los dos últimos años.
* **Qualified Purchasers (QPs):** Individuos o entidades con más de \$5 millones de dólares en inversiones líquidas, habilitados para fondos de capital privado no registrados.
* **Inversores Institucionales:** Fondos de pensiones públicos, donaciones universitarias (*endowments*) y oficinas familiares (*family offices*) que co-invierten directamente tramos de \$10M a \$50M junto con la comunidad de la plataforma.
* **Inversores Minoristas:** Excluidos de las operaciones directas; únicamente pueden acceder al *Yieldstreet Alternative Income Fund* (Interval Fund bajo la Ley de 1940).

### C. Catálogo de Activos
1. **Real Estate Commercial Equity (Cadre):** Proyectos multifamiliares Clase A y B, parques logísticos industriales e inmuebles hoteleros en mercados primarios y secundarios de alto crecimiento.
2. **Real Estate Private Credit (Yieldstreet):** Préstamos puente preferentes con garantía hipotecaria de primer rango (*first lien*) a tipo fijo o flotante sobre edificios residenciales y comerciales.
3. **Fondos Ciegos Diversificados:** *Cadre Direct Access Fund* (fondo multiactivo institucional con tickets de \$50,000 a \$100,000+) y carteras temáticas de crédito.
4. **Activos Alternativos Especializados (Yieldstreet):** Crédito contra inventario de arte contemporáneo (*Athena Art Finance*), adelantos contra acuerdos de litigación judicial y pagarés estructurados (*Alternative Income Notes*).

---

## 4. Arquitectura Operativa y Legal

### A. Estructuras Societarias y Marco Regulatorio SEC
El modelo legal de Cadre y Yieldstreet se articula a través de sociedades vehículo de propósito especial para cada operación:

```
                            ┌──────────────────────────────────┐
                            │     Willow Wealth Matriz LLC     │
                            │    (Yieldstreet / RealCadre)     │
                            └─────────────────┬────────────────┘
                                              │ Administración y Plataforma
                                              ▼
                            ┌──────────────────────────────────┐
                            │     Sponsor GP Operativo Local   │
                            │   (Promotor Inmobiliario Clase A)│
                            └─────────┬────────────────────────┘
                                      │ Joint Venture Agreement
                                      ▼
             ┌─────────────────────────────────────────────────────────┐
             │       SPV Delaware LLC / LP (Específica por Activo)      │
             │   • Emisión: SEC Regulation D Rule 506(c)               │
             │   • Verificación Obligatoria de Inversor Acreditado     │
             │   • Título de Propiedad o Hipoteca de 1er Rango         │
             └───────────┬─────────────────────────────────┬───────────┘
                         │                                 │
     Participación LP    │                                 │ Reporte Fiscal Anual
                         ▼                                 ▼
         ┌──────────────────────────────┐  ┌──────────────────────────────┐
         │     Inversores Acreditados   │  │       Schedule K-1           │
         │     (Tickets $10k - $50k+)   │  │   • Deducciones Depreciación │
         │     • Retorno Preferente 8%  │  │   • Retrasos marzo-septiembre│
         │     • Promote 15%-20% GP     │  │   • Declaraciones multi-state│
         └──────────────────────────────┘  └──────────────────────────────┘
```

1. **Vehículos de Propósito Especial (SPVs):**
   * Cada activo inmobiliario o tramo de deuda se adquiere y estructura a través de una entidad jurídica independiente constituida en Delaware: una **Delaware Limited Liability Company (LLC)** o una **Delaware Limited Partnership (LP)**.
   * La SPV suscribe un contrato de empresa conjunta (*Joint Venture*) con el promotor inmobiliario (*Operating Partner / GP*), poseyendo una participación mayoritaria de capital como socio comanditario (*Limited Partner - LP*).
2. **Exención Regulatoria: SEC Regulation D (Regla 506(c)):**
   * Las ofertas se estructuran predominantemente al amparo de la **Regla 506(c) de Regulation D** de la Ley de Valores de 1933.
   * *Ventaja:* Permite la publicidad abierta y la captación pública (*General Solicitation*) en internet, redes sociales y medios de comunicación sin límite máximo de captación de capital.
   * *Obligación Rigurosa:* La ley exige que la plataforma verifique obligatoriamente que el 100% de los inversores participantes sean inversores acreditados antes de aceptar su dinero. Esto requiere la recopilación y revisión pericial de declaraciones de la renta (Formularios W-2 / 1040), extractos bancarios de corretaje o cartas certificadas firmadas por contables públicos colegiados (CPAs), abogados o corredores de bolsa autorizados.
   * *Ofertas Offshore:* El capital internacional se suscribe bajo **Regulation S**, garantizando que los inversores no residentes en EE.UU. queden exentos de los requisitos de acreditación doméstica de la SEC.

### B. Desglose Exhaustivo de la Estructura de Comisiones
El modelo institucional de Yieldstreet y Cadre aplica la cascada tradicional de comisiones de la industria del capital privado:

1. **Comisión de Originación / Búsqueda (*Origination & Sourcing Fee*):**
   * **1.0% a 3.0% del capital total captado o del principal del préstamo**.
   * Esta comisión se deduce del volumen de la operación al momento del cierre o se cobra directamente al promotor / prestatario como coste de cierre de la transacción.
2. **Comisión Anual de Gestión (*Management Fee*):**
   * **1.0% a 2.0% anual sobre el capital invertido o el AUM**.
   * Se deduce periódicamente de los flujos de caja generados por las rentas netas o los intereses devengados antes de transferir las distribuciones a los inversores.
3. **Comisión de Administración y Mantenimiento de Entidad:**
   * **\$100 a \$150 USD anuales por inversión**, cobrados directamente al inversor para cubrir los costes de mantenimiento corporativo de la SPV en Delaware y la preparación y emisión del formulario K-1.
4. **La Cascada de Capital Privado y Comisión de Éxito (*Carried Interest / Promote*):**
   * En las operaciones directas de renta variable inmobiliaria comercial, el capital se estructura bajo una estricta cascada de distribución (*distribution waterfall*):
     * *Retorno Preferente (*Preferred Return / Hurdle*):* Los inversores (LPs) tienen derecho a percibir el **100% de las distribuciones hasta alcanzar una rentabilidad anualizada de entre el 7.0% y el 9.0%** sobre su capital invertido.
     * *Participación en Plusvalías (*Carried Interest*):* Una vez superado el retorno preferente, el flujo de caja restante y las plusvalías derivadas de la venta final del activo se reparten en una proporción del **80% para los inversores y un 15% a 20% de comisión de éxito (*promote*)** para el promotor operativo y la plataforma.

### C. Mecánica de Rentas, Flujo de Caja y la Fricción Fiscal del K-1
* **Periodicidad de Distribución:** Mensual en productos de crédito privado e intereses de deuda; trimestral en participaciones de renta variable inmobiliaria (basada en el Ingreso Operativo Neto - NOI real tras servicio de la deuda y reservas de capital CapEx).
* **El Problema Estructural del Formulario Schedule K-1 (Formulario IRS 1065):**
  * Al estructurarse como sociedades transparentes (*pass-through partnerships*), cada inversor directo en Cadre o Yieldstreet recibe anualmente un **Formulario Schedule K-1**.
  * *Ventaja:* Permite trasladar al inversor la deducción por depreciación acelerada del inmueble (*cost segregation*), blindando fiscalmente las rentas percibidas frente al impuesto sobre la renta ordinario.
  * *El Infierno Operativo del K-1:*
    1. **Coste Contable Desproporcionado:** Preparar y auditar un K-1 cuesta a la SPV entre **\$150 y \$300 USD por inversor al año**, lo que hace económicamente inviable admitir tickets pequeños de \$200 dólares.
    2. **Retrasos Crónicos y Extensiones de Impuestos:** Los K-1s rara vez están listos antes de la fecha límite de abril del IRS; habitualmente se entregan entre mayo y septiembre, forzando a los inversores a solicitar prórrogas fiscales (*tax extensions*) sistemáticas.
    3. **Declaraciones Estatales Múltiples (*Multi-State Tax Filings*):** Si un inversor residente en California invierte en una SPV de Cadre que adquiere un complejo multifamiliar en Georgia y otro en Texas, el inversor puede verse obligado por ley a presentar declaraciones de impuestos sobre la renta para no residentes en Georgia, encareciendo masivamente sus costes de asesoría fiscal.

### D. Liquidez, Bloqueos Temporales y el Mercado Secundario de Cadre
* **Horizontes de Inversión Estándar:** Bloqueo de capital (*lock-up*) absoluto de **3 a 7+ años** en operaciones directas de capital privado inmobiliario. La recuperación del capital principal depende exclusivamente de que el promotor refinancie el edificio o lo venda en el mercado abierto.
* **El Mercado Secundario Patentado de Cadre (Lanzado en 2018):**
  * Cadre fue la primera plataforma de sindicación de EE.UU. en implementar un mercado secundario privado regulado para participaciones de activos inmobiliarios comerciales.
  * Permite a los inversores que tienen participaciones en edificios estabilizados ponerlas a la venta para que otros miembros acreditados de la plataforma las compren antes de la liquidación del activo.
  * *Restricciones Operativas:* No es un mercado continuo. Abre únicamente durante **ventanas periódicas programadas (trimestrales o semestrales)**.
  * *Fijación de Precios:* Se basa en tasaciones trimestrales del NAV calculadas internamente por Cadre, sobre las cuales compradores y vendedores negocian con horquillas de precios (*bid/ask spreads*).
  * *Comisiones de Negociación Elevadas:* La plataforma y sus intermediarios cobran aproximadamente un **1.5% al vendedor y un 3.25% al comprador (totalizando cerca de un 4.75% de fricción de intermediación ida y vuelta)**, lo que encarece sustancialmente la liquidez anticipada.
* **Yieldstreet Operaciones Directas:** **100% Ilíquidas.** Los inversores no disponen de ningún mercado secundario para participaciones directas; el capital permanece inmovilizado hasta el vencimiento del crédito o la desinversión del activo.

---

## 5. Tracción de Mercado y Trayectoria Histórica Verificada

La entidad fusionada domina el segmento de sindicación alternativa privada para inversores individuales en EE.UU.:

* **Volumen Transaccional Capitalizado:** Más de **\$9,700 Millones de dólares** en proyectos inmobiliarios, facilidades de crédito y activos alternativos transaccionados desde su origen.
* **Capital Invertido por Clientes:** Más de **\$5,300 Millones de dólares** en capital privado desplegado a través de sus plataformas tecnológicas.
* **Retornos y Capital Realizado Devuelto:** Más de **\$3,100 Millones de dólares** en capital principal e intereses/plusvalías retornados exitosamente a sus inversores.
* **Base de Miembros Registrados:** Más de **500,000 inversores particulares e institucionales** registrados en el ecosistema conjunto.
* **Capital Institucional Coinvertido:** Más de **\$1,000 Millones de dólares** comprometidos en coinversiones por parte de fondos de pensiones y dotaciones institucionales.
* **Fuentes y Citaciones Verificables:**
  * SEC EDGAR: *Yieldstreet Prism Fund Inc. / Yieldstreet Alternative Income Fund* — Form N-2 / Form N-CSR ([CIK #0001777478](https://www.sec.gov/edgar/browse/?CIK=0001777478)).
  * SEC EDGAR: Múltiples expedientes *Form D* de colocaciones privadas de RealCadre LLC y Yieldstreet SPVs bajo Regulation D Rule 506(c).
  * PR Newswire / PropTechConnect: Comunicado oficial de adquisición de Cadre por Yieldstreet (23 de enero de 2024).
  * Informes anuales de cartera y publicaciones corporativas de Willow Wealth.

---

## 6. Vulnerabilidades Críticas y Modos de Fallo Históricos

El análisis objetivo de la trayectoria de Yieldstreet y Cadre arroja lecciones críticas sobre los riesgos inherentes a las plataformas de inversión alternativa:

### A. La Pesadilla Fiscal del Schedule K-1 como Barrera para el Crecimiento
El modelo de sindicación tradicional a través de SPVs transparentes crea una barrera de fricción fiscal insostenible:
* Generar cientos de K-1s colapsa los departamentos de contabilidad de los promotores y provoca quejas constantes de los usuarios por retrasos de hasta cinco meses en la entrega de sus certificados fiscales.
* El coste de \$150–\$300 por inversor hace matemáticamente inviable que Cadre o Yieldstreet ofrezcan tickets accesibles para la clase media, confinándolas al nicho exclusivo de los inversores acreditados de alto patrimonio.

### B. El Escándalo de los Préstamos de Financiación Marítima de Yieldstreet (2020)
Entre 2018 y 2020, Yieldstreet diversificó agresivamente su oferta hacia activos alternativos de nicho, incluyendo préstamos garantizados por buques comerciales destinados al desguace marítimo (*vessel deconstruction financing*):
* En 2020, un grupo de prestatarios internacionales de la industria naval cometió un presunto fraude transnacional complejo, desapareciendo buques de carga dados en garantía y dejando en suspensión de pagos más de **\$89 millones de dólares en préstamos** sindicados a miles de inversores de la plataforma.
* El impago desencadenó demandas colectivas de inversores (*class-action lawsuits*) y revisiones de la SEC sobre la idoneidad y el rigor del análisis de riesgos (*underwriting diligence*) comunicado por Yieldstreet en sus folletos de captación.
* *Lección:* La expansión hacia clases de activos exóticas donde la plataforma carece de competencia técnica directa representa un riesgo reputacional letal. El inmobiliario físico local con garantías hipotecarias directas y títulos registrados es cualitativamente superior al crédito de nicho no regulado.

### C. La Falsa Liquidez Secundaria y la Carga del 4.75%
A pesar de la narrativa de Cadre sobre su mercado secundario de vanguardia:
* El volumen real de negociación ha sido marginal comparado con el patrimonio total gestionado, debido a que las ventanas de liquidez solo abren periódicamente y los inversores no desean vender sus participaciones con los descuentos sobre NAV que exigen los compradores en mercados ilíquidos.
* La comisión combinada del **4.75%** absorbe la mayor parte del rendimiento por dividendo del primer año, desalentando el comercio activo.

---

## 7. Implicaciones Estratégicas y Foso Arquitectónico para BRIDS

Yieldstreet y Cadre validaron que los promotores inmobiliarios institucionales están dispuestos a pagar y asociarse con plataformas tecnológicas para diversificar sus fuentes de capital. Sin embargo, su infraestructura tradicional deja un vacío competitivo gigantesco que la arquitectura RWA de BRIDS en Solana puede capitalizar:

```mermaid
flowchart TD
    subgraph Traditional ["Cadre & Yieldstreet: Modelo de Corretaje Institucional"]
        C1["Inversor Acreditado ($25k-$50k)"] --> C2["SPV Delaware Tradicional"]
        C2 --> C3["Emisión Schedule K-1 ($200 coste/inversor)"]
        C3 --> C4["Comisión 1%-3% + 1%-2% AM + 20% Carry"]
        C4 --> C5["Mercado Secundario Lento (4.75% Comisión)"]
    end

    subgraph BRIDS ["BRIDS: Infraestructura RWA B2B en Solana"]
        B1["Inversor Global ($200 Mínimo)"] --> B2["Delaware Series LLC Segregada"]
        B2 --> B3["Declaración 1099-DIV Simplificada"]
        B3 --> B4["Cero AUM Fee + Cero Carry Cobrado por BRIDS"]
        B4 --> B5["Liquidación Atómica en Solana (<$0.001 Gas)"]
    end

    style C5 fill:#f8d7da,stroke:#f5c6cb,color:#721c24
    style B5 fill:#d4edda,stroke:#c3e6cb,color:#155724
```

### 1. Eliminación Radical del Peaje de Sindicación (Software vs Broker-Dealer)
* Cadre y Yieldstreet operan como intermediarios financieros fuertemente regulados que retienen entre el 1% y el 3% del capital levantado como comisión de colocación, más un 1%–2% anual de gestión y hasta un 20% de las plusvalías del promotor.
* **El Foso de BRIDS:** BRIDS no actúa como un banco de inversión ni como un asesor que compite con el promotor. BRIDS proporciona **infraestructura de software B2B** pura a precio de coste marginal (\$1,500–\$3,000 tarifa fija de configuración jurídica al promotor + \$4 de tarifa de software por fracción emitida). El promotor (*Sponsor GP*) preserva la totalidad de sus incentivos económicos y los inversores perciben el rendimiento íntegro sin intermediarios parasitarios.

### 2. Resolución de la Barrera Fiscal: Formulario 1099-DIV Automatizado
* Al estructurar las fracciones bajo un modelo que permita la emisión consolidada del **Formulario 1099-DIV** (o la generación programable del registro oficial de accionistas de la Serie LLC), BRIDS elimina el coste de \$150–\$300 por inversor que hace imposible que Cadre acepte tickets de \$200 dólares.
* Esto permite a BRIDS combinar la sofisticación de los activos comerciales institucionales con la accesibilidad de las masas de capital minorista global.

### 3. Liquidación Secundaria Atómica en Solana frente al 4.75% de Cadre
* En lugar de obligar a los inversores a esperar ventanas trimestrales para vender con una penalización del 4.75% en un ATS centralizado, las participaciones RWA de BRIDS emitidas mediante **Metaplex Core en Solana** pueden transferirse entre inversores debidamente verificados de forma atómica en menos de 400 milisegundos con un coste de red inferior a **\$0.001 dólares**.
* La verificación de idoneidad y el cumplimiento regulatorio de la Regla 506(c) se ejecutan a nivel de protocolo mediante listas blancas criptográficas (*whitelisting* fiduciario), garantizando la plena conformidad jurídica sin depender de costosos intermediarios manuales de compensación.

### 4. Gobernanza Basada en Fideicomisos de Obra en Solana (Squads v4)
* Frente a los impagos y la opacidad en la asignación de fondos observada en los préstamos fallidos de Yieldstreet, BRIDS implementa la custodia del capital de desarrollo en cajas fuertes multifirma (**Squads v4 Multisig**).
* Los fondos no se entregan al promotor en una suma alzada sin control: se desembolsan tramo a tramo de forma programable y condicionada a la presentación de certificaciones de obra arquitectónica verificadas (**AIA G702/G703**), erradicando el riesgo de malversación o desvío de capital antes de que ocurra.

---

## Historial de Revisiones (Changelog)

| Versión | Fecha | Autor / Agente | Descripción de Cambios |
| :--- | :--- | :--- | :--- |
| **v1.0** | 2026-10-30 | `worker_m1` (Teamwork Implementer) | Creación inicial del perfil exhaustivo de Yieldstreet & Cadre (Willow Wealth) conforme al estándar de 7 secciones del Contrato de Interfaz de PROJECT.md. Análisis minucioso de la consolidación corporativa de 2024, marco SEC Regulation D Rule 506(c), casuística del Schedule K-1, cascada de comisiones institucionales (15%–20% carry), auditoría de impagos marítimos y formulación del foso competitivo de software para BRIDS. Aprobado para producción. |
