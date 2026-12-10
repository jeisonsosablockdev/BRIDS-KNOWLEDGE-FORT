---
title: "Analisis Institucional: Solana HastraFi y Figure (HELOC RWA, Arquitectura y Comparativa con BRIDS.io)"
spec_id: "SPEC-SOLANA-HASTRAFI-FIGURE-RWA-ANALYSIS"
category: "01 Negocio/01 Estrategia & Modelo"
author_agents:
  - "founder-ghostwriter"
  - "business-consultant"
reviewer_agent: "sdd-reviewer"
quality_score: 9
quality_threshold: 8.5
hitl_1_approved_at: "2026-11-27T21:45:19.303Z"
hitl_2_approved_at: "2026-11-27"
status: approved
version: "1.2"
created_at: 2026-11-27
updated_at: 2026-12-05
tags:
  - brids
  - sdd-approved
  - hitl-validated
  - deliverable
---

# Analisis Institucional: Solana HastraFi y Figure (HELOC RWA, Arquitectura y Comparativa con BRIDS.io)

> [!NOTE]
> **Aprobación Integral SDD + HITL:** Validado por el motor Evaluador-Optimizador (**9/9.0**) y con doble aprobación humana (**HITL-1 Spec** y **HITL-2 Deliverable**).
> **Sub-Agentes Autores:** `founder-ghostwriter`, `business-consultant` | **Revisor:** `sdd-reviewer`

# 🏦 Análisis Institucional: HastraFi y Figure en Solana (Deuda Home Equity RWA vs. Modelo BRIDS.io)

> [!NOTE] Resumen Ejecutivo
> La integración de **Figure Technology Solutions**, **HastraFi (Hastra)** y **Solana** representa uno de los puentes más avanzados entre el crédito inmobiliario tradicional en EE.UU. —específicamente líneas de crédito sobre el valor de la vivienda (**HELOCs**)— y las finanzas descentralizadas (**DeFi**).
> En nuestro radar de inteligencia narrativa ([ver captura en X de @SolanaHub_](https://x.com/SolanaHub_/status/2106111985855176741)), se registró cómo **ReflectMoney** abrió pre-depósitos para activos respaldados por préstamos *home equity* con **HastraFi y Figure**. Este documento desglosa su arquitectura técnica, estructura regulatoria, composabilidad en Solana y su posicionamiento frente al modelo de equity inmobiliario fraccionado de **BRIDS.io**.

---

## 1. Definición Rápida: ¿Qué es un HELOC?

Un **HELOC** (*Home Equity Line of Credit*) es una línea de crédito rotativa con garantía hipotecaria sobre el patrimonio ya pagado (*equity*) de una vivienda en EE.UU. El propietario solo paga intereses sobre el monto dispuesto durante el período de retiro y amortiza el saldo posteriormente. En este ecosistema, **Figure** origina estos préstamos digitalmente y empaqueta sus flujos de intereses en deuda tokenizada (`$YLDS` / `PRIME`, ~8% anual) distribuida en **Solana**.

---

## 2. Actores Clave y Estructura del Ecosistema

1. **Figure Technology Solutions (Originador Institucional):**
   * Marketplace de capital nativo en blockchain y prestamista no bancario cofundado por Mike Cagney, especializado en originación de préstamos sobre el valor de la vivienda (**HELOCs**) y crédito al consumo.
   * Opera originalmente sobre **Provenance Blockchain**, donde ha originado miles de millones de dólares en crédito hipotecario y de consumo, y actúa como incubador detrás de Hastra.
2. **HastraFi / Hastra (Capa de Rendimiento RWA Multi-Chain):**
   * Protocolo de rendimiento real (*real-world yield*) incubado por **Figure** y la **Provenance Blockchain Foundation**.
   * Su función es empaquetar productos de deuda institucional originados por Figure (HELOCs y posteriormente otras categorías de crédito al consumo como préstamos automotrices) y distribuir su rendimiento hacia redes de alta liquidez como **Solana** ([hastra.io](https://hastra.io)).
3. **Reflect Money (Distribución y Stablecoins con Rendimiento en Solana):**
   * Protocolo nativo de Solana de *"Software-as-a-Stablecoin"* (ganador del Solana Radar Hackathon) enfocado en eliminar capital ocioso en stablecoins (ej. `USDC+`) mediante estrategias y mercados de préstamo en Solana (Kamino, Jupiter) y herramientas como *Create* para emitir stablecoins personalizadas con rendimiento.
   * Su integración de pre-depósitos respaldados por *home equity* de HastraFi y Figure conecta la demanda minorista/DeFi de Solana directamente con flujo de crédito inmobiliario estadounidense.

---

## 3. Arquitectura de Tokens y Flujo Técnico (Pipeline HELOC → Solana)

El sistema opera mediante una arquitectura multicapa que separa la originación regulada del colateral de su liquidez en DeFi:

```mermaid
flowchart LR
    A["Figure Technology Solutions\n(Originación HELOCs Off-chain / Provenance)"] --> B["$YLDS\n(Stablecoin regulada SEC con rendimiento)"]
    B --> C["wYLDS\n(Wrapper on-chain en Solana sin lock-up)"]
    C --> D["Staking en HastraFi\n(Tokens PRIME / AUTO)"]
    D --> E["Solana DeFi & RWA Consortium\n(Kamino, Raydium, Gauntlet, Phantom, ReflectMoney)"]
```

1. **Originación Subyacente (Figure):** Figure origina HELOCs en EE.UU., generando flujos de intereses pagados por propietarios de viviendas.
2. **`$YLDS` (Stablecoin Registrada ante la SEC):** Figure utiliza `$YLDS`, una stablecoin que devenga intereses emitida por una compañía de inversión registrada ante la SEC, sirviendo como puente regulado entre los activos de crédito y la liquidez digital.
3. **`wYLDS` (Wrapper Líquido):** Envoltorio on-chain que permite a los usuarios mantener exposición pasiva y automatizada al rendimiento de Figure directamente en sus wallets sin períodos de bloqueo (*lock-up*).
4. **`PRIME` y `AUTO` (Tokens de Recibo / Staking en Hastra):** Al hacer staking de `wYLDS` en el protocolo Hastra, los usuarios reciben **`PRIME`** (reclamo líquido sobre los pools de préstamos HELOC de Figure, con rendimientos históricos reportados en torno al ~8% anualizado) o **`AUTO`** (orientado a crédito automotriz).
5. **RWA Consortium en Solana:** Figure y Hastra conformaron un consorcio en Solana junto a **Kamino**, **Raydium**, **Gauntlet** y **Phantom**, permitiendo usar `PRIME` y `wYLDS` como colateral para estrategias de *looping*, préstamo y provisión de liquidez en tiempo real.

---

## 4. Evaluación Estratégica y de Riesgos (Due Diligence)

### Fortalezas del Modelo HastraFi / Figure
* **Cumplimiento Regulatorio en Origen (`$YLDS`):** Al utilizar un vehículo registrado ante la SEC como base del rendimiento, mitigan el riesgo de emisión no registrada en la capa de deuda.
* **Liquidez y Composabilidad DeFi:** A diferencia del equity inmobiliario tradicional (ilíquido), `PRIME` es componible dentro de Kamino y Raydium desde el día uno.
* **Escala de Originación:** Figure aporta miles de millones en originación previa, evitando el problema de arranque en frío (*cold-start*) de oferta de activos.

### Limitaciones y Riesgos Estructurales
* **Exposición Exclusiva a Deuda (Sin Plusvalía Inmobiliaria):** El tenedor de `PRIME` o `wYLDS` recibe rendimiento fijo/variable de un préstamo al consumidor (HELOC), pero **no posee propiedad fraccionada del inmueble** ni captura la apreciación del activo (*upside* patrimonial).
* **Riesgo de Tasa de Interés y Prepago:** Si las tasas hipotecarias bajan y los deudores refinancian sus HELOCs, el rendimiento del pool se comprime.
* **Complejidad Multi-Capa (Provenance ↔ Solana ↔ DeFi):** El usuario final depende de puentes/wrappers (`$YLDS` → `wYLDS` → `PRIME`) y de la salud de protocolos de terceros (Kamino/ReflectMoney) si realiza *looping*.

---

## 5. Comparativa Directa: HastraFi / Figure vs. BRIDS.io

| Dimensión | HastraFi / Figure (Solana) | BRIDS.io (Solana) |
| :--- | :--- | :--- |
| **Clase de Activo** | **Deuda / Crédito al Consumo** (HELOCs, Auto Loans). | **Equity Inmobiliario Fraccionado** en EE.UU. (Fix & Flip, Fix & Hold, Desarrollo Integral). |
| **Propiedad Legal** | Derecho de crédito sobre pool de préstamos (`$YLDS` / `PRIME`). | Participación societaria directa en **Delaware Series LLC / SPV** titular del inmueble (*Master Securityholder File*). |
| **Retorno para el Inversor** | Yield de intereses de deuda (~8% histórico en PRIME). | Flujo de caja trimestral en USDC (**Fix & Hold**) + **apreciación/plusvalía del inmueble**. |
| **Arquitectura Tecnológica** | Provenance + wrappers `wYLDS` / `PRIME` + DeFi Consortium (Kamino, Raydium). | **Solana nativo:** Metaplex Core (85% menos almacenamiento, `Freeze` & `Recovery` plugins) + **Squads Multi-Sig v4**. |
| **Protección ante Pérdida de Llave** | Estándar autocustodial DeFi (pérdida de wallet = pérdida operativa de acceso si no hay custodia). | **Protocolo Institucional de Recuperación:** Revalidación biométrica vía **Stripe Identity** + cotejo con SPV + reemisión vía Metaplex Core. |
| **Modelo de Negocio** | Spread financiero, originación de préstamos y tarifas de protocolo DeFi. | **SaaS Puro Asset-Light (Model B):** Setup **$0 Piloto → $3,500–$12,500 USD** + **$4 USD fijos/NFT emitido** (B2B SaaS/Registry Fee, 0% fees porcentuales), >80% margen bruto. |
| **Enfoque B2B** | Originación propia de Figure + distribución en protocolos DeFi. | **Plataforma abierta para Desarrolladores/Sponsors ("Stripe + Carta para RWA")** reduciendo tiempos de sindicación hasta 5x. |

---

## 6. Implicaciones y Oportunidades para BRIDS.io

1. **Posicionamiento Complementario ("Equity vs. Deuda"):**
   * HastraFi/Figure validan que **existe apetito masivo en Solana por activos respaldados por bienes raíces en EE.UU.** y que el ecosistema DeFi (Phantom, Raydium, Kamino, ReflectMoney) ya está educado en flujos RWA.
   * BRIDS no debe competir en tasa de deuda de corto plazo; debe posicionarse como la **capa de propiedad real y plusvalía inmobiliaria** para el mismo inversor de Solana que ya confía en activos inmobiliarios estadounidenses, pero quiere ser dueño de la propiedad (vía SPV Delaware) y no solo acreedor de un HELOC.
2. **Diferenciación en Protección al Inversor Retail ("Sofia" y "Alex"):**
   * Mientras los tokens DeFi de crédito asumen riesgo de smart contract compuesto y pérdida irreversible de llaves privadas, BRIDS ofrece **recuperación jurídica-biométrica** (Stripe Identity + Metaplex Core + SPV).
3. **Disciplina de Fase 1 (Sin Especulación DeFi Prematura):**
   * En Fase 1, BRIDS evita integraciones DeFi de margen/colateralización sobre participaciones privadas Reg D/S con lock-up y prioriza la ejecución core (checkout fiat/USDC, custodia por hitos Squads v4 y Freeze/Recovery). Cualquier interoperabilidad secundaria queda estrictamente supeditada a la licencia **ATS regulado en Fase 3**.

---

## 7. Fuentes y Trazabilidad
* **Corpus Interno BRIDS (`narrative-intelligence/`):** Captura de `@SolanaHub_` sobre ReflectMoney, HastraFi y Figure ([https://x.com/SolanaHub_/status/2106111985855176741](https://x.com/SolanaHub_/status/2106111985855176741)) y contexto maestro `product-marketing-context.md` (v1.4.0).
* **Fuentes Públicas Verificadas:** Figure Technology Solutions ([figure.com](https://www.figure.com)), Hastra Protocol ([hastra.io](https://hastra.io)), CoinGecko / KuCoin / RootData / SolanaFloor / RWA.xyz (reportes sobre `$YLDS`, `wYLDS`, `PRIME`, HELOCs y RWA Consortium en Solana) y documentación pública de Reflect Money (Solana Radar Hackathon, `USDC+`).

---

## 🔄 Historial de Revisiones SDD (Changelog)
- **v1.2 (2026-12-05):** Recorte de explicación pedagógica extensa de HELOC y especulación prematura de Fase 3 (Kamino/ReflectMoney); alineación al modelo canónico Model B (`$0` Piloto → `$3,500–$12,500` + `$4/NFT` fijo) y foco de Fase 1.
- **v1.1 (2026-11-27):** Incorporar sección pedagógica sobre definición y funcionamiento de un HELOC para no expertos.
- **v1.0 (2026-11-27):** Aprobado por el usuario e integrado en el vault tras 1 ciclo de optimización con nota de 9/9.0.

## 🔗 Trazabilidad
- Artefacto de Especificación: [[00 Inbox/Specs/solana-hastrafi-figure-rwa-analysis.spec.md]]
- Contexto de Marca: [[01 Brand Context/product-marketing-context.md]]
