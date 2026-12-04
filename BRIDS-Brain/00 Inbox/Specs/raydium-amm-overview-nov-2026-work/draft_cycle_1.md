---
title: "Raydium: Qué es y su Importancia Estratégica como AMM en Solana"
version: "1.0"
status: "draft"
created: "2026-11-27"
updated: "2026-11-27"
domain: "03 Academy"
subdomain: "Mis Conceptos"
tags:
  - "raydium"
  - "amm"
  - "solana"
  - "defi"
  - "rwa"
  - "liquidez"
  - "brids"
---

# Raydium: Qué es y su Importancia Estratégica como AMM en Solana

> [!NOTE]
> **Resumen Ejecutivo:** Análisis técnico y estratégico de **Raydium**, el creador de mercado automatizado (AMM) de referencia en **Solana**. Cubre su arquitectura (AMM v4, CPMM, CLMM y LaunchLab), su tracción documentada en RWA líquidos y la frontera frente al modelo regulado de equity inmobiliario de **BRIDS.io**.

---

## ¿Qué es Raydium?

**Raydium** es un exchange descentralizado (DEX) y **Automated Market Maker (AMM)** nativo de **Solana**, lanzado en febrero de 2021. Sin custodios ni intermediarios, ejecuta intercambios de tokens SPL y Token-2022 mediante programas on-chain contra reservas de liquidez agrupadas (*liquidity pools*).

Su infraestructura cumple cuatro funciones principales:

1. **Swaps descentralizados:** Conversión atómica de tokens en Solana con comisiones sub-centavo.
2. **Pools de liquidez:** Depósito de pares por proveedores de liquidez (LPs) a cambio de comisiones por swap.
3. **Yield Farming y Staking:** Incentivos sobre posiciones LP y staking del token nativo `$RAY`.
4. **LaunchLab:** Emisión *permissionless* con curvas de vinculación antes de migrar a mercados abiertos.

El token `$RAY` sostiene la gobernanza del protocolo y el staking, capturando parte de las comisiones de trading vía recompras y distribución de recompensas. Según el radar narrativo en la bóveda BRIDS (`2026-10-02`), más del 45% del suministro circulante de `$RAY` ha pasado por procesos de recompra.

---

## ¿Cómo funciona un AMM y qué diferencia a Raydium?

Un libro de órdenes tradicional (*CLOB*) exige creadores de mercado cotizando precios discretos de compra y venta. Un **AMM** reemplaza esa contraparte por una función matemática determinista: cualquier usuario intercambia contra la reserva del pool mientras exista liquidez disponible.

Raydium opera cuatro piezas técnicas diferenciadas:

* **AMM v4 (2021):** Programa original de producto constante $x \cdot y = k$, con comisión estándar aproximada del **0.25%** y sin soporte nativo para **Token-2022**. Históricamente reflejaba liquidez hacia el libro de órdenes de **Serum / OpenBook**, pero esa integración directa fue desactivada en favor de pools nativos y enrutamiento por API y SDK.
* **CPMM (Constant Product Market Maker):** Sucesor moderno de AMM v4. Mantiene la curva $x \cdot y = k$ para liquidez pasiva de rango completo, elimina la dependencia heredada de OpenBook, soporta nativamente **Token-2022** y habilita tiers de comisiones flexibles (ej. **0.25%** y **1%**).
* **CLMM (Concentrated Liquidity Market Maker):** Liquidez concentrada en rangos de precios personalizados, adaptada a Solana mediante PDAs `TickArray` (`TickArrayState`) que agrupan *ticks* adyacentes bajo las restricciones de tamaño de cuenta de la red. Maximiza la eficiencia de capital y ofrece tiers más ajustados (desde **~0.01%**).
* **LaunchLab:** Plataforma *permissionless* de lanzamiento con curvas de vinculación (*bonding curves* lineales, exponenciales o logarítmicas). Al alcanzar su meta, la liquidez "gradúa" automáticamente hacia un pool permanente **CPMM** o **CLMM**.

Ejecutar esta pila en Solana aporta latencia de cientos de milisegundos y tarifas sub-centavo, permitiendo rebalancear rangos CLMM o enrutar swaps fraccionados sin costos prohibitivos de gas.

```mermaid
flowchart LR
    subgraph Raydium["Infraestructura Permissionless (Raydium en Solana)"]
        LL["LaunchLab\n(Bonding Curve: lineal / exp / log)"] -->|"Graduación automática"| CPMM["CPMM\n(x * y = k + Token-2022)"]
        CLMM["CLMM\n(Liquidez concentrada + PDAs TickArray)"] -->|"Enrutamiento API / SDK"| SWAP["Swap Atómico\n(Sin KYC / Acceso abierto)"]
        CPMM -->|"Enrutamiento API / SDK"| SWAP
    end

    subgraph BRIDS["Riel Regulado de Equity RWA (BRIDS.io)"]
        KYC["Stripe Identity\n(KYC / AML / CIP)"] --> SPV["Delaware Series LLC / SPV\n(Master Securityholder File)"]
        SPV --> MC["Metaplex Core\n(Freeze & Recovery Plugins)"]
        MC --> ATS["Fase 3: ATS Regulado\n(Mercado secundario permisionado 24/7)"]
    end
```

---

## ¿Por qué es importante Raydium como AMM?

Sistémicamente, Raydium actúa como capa base de **descubrimiento de precios** y **liquidez inmediata** en Solana. Nuevos activos SPL y Token-2022 obtienen profundidad sin listados centralizados, mientras agregadores como **Jupiter** dividen órdenes entre sus pools CPMM y CLMM para minimizar el *slippage*.

En **Real World Assets (RWA) líquidos**, los reportes de la bóveda BRIDS (`2026-10-02`, `2026-11-19` y `solana-hastrafi-figure-rwa-analysis.md`) confirman dos hitos concretos:

1. **Volumen récord en acciones tokenizadas:** Raydium superó los **6,000 millones USD** en volumen acumulado de acciones tokenizadas en Solana, incluyendo **1,800 millones USD** en septiembre mediante **xStocks** (`$SPYx` con 494 millones USD, `$NVDAx` con 257 millones USD y `$SPCXx` con 175 millones USD).
2. **Liquidez para crédito inmobiliario:** Raydium participa en el **Solana DeFi & RWA Consortium** junto a Kamino, Gauntlet y Phantom, donde tokens de deuda respaldados por HELOCs de **HastraFi y Figure** (`PRIME` y `wYLDS`) obtienen liquidez inmediata.

Esto valida que los inversores de Solana ya usan AMMs de alto rendimiento para operar activos vinculados a EE.UU. y crédito inmobiliario líquido.

---

## Relevancia y Límites Estratégicos para BRIDS.io

El contraste con **BRIDS.io** delimita exactamente dónde termina un AMM *permissionless* y dónde empieza la infraestructura regulada de propiedad inmobiliaria.

BRIDS.io provee software SaaS e infraestructura Web3 en Solana para sindicación de **equity inmobiliario fraccionado en EE.UU.** (*Fix & Flip*, *Fix & Hold* y *Desarrollo Integral*) desde **200 USD**. Cada participación representa cuota societaria en una **Delaware Series LLC / SPV** titular del inmueble, bajo separación estricta **Dual-Entity**: **BRIDS Inc.** (Delaware C-Corp tecnológica protegida bajo la Sección 15(a)(1) del Exchange Act, cobrando tarifa fija de **4 USD** por fracción y setup de **1,000 a 2,500+ USD**) desacoplada del SPV emisor, sin actuar como *broker-dealer*.

Por mandato regulatorio, **el equity de un SPV bajo Regulation D 506(c) o Regulation S no cotiza en un AMM permissionless como Raydium en Fases 1 y 2**:

* **Identidad verificada obligatoria:** Todo inversionista pasa KYC/AML/CIP en **Stripe Identity** y queda inscrito en el *Master Securityholder File* del SPV; un pool abierto admitiría tenedores anónimos.
* **Gobernanza y recuperación on-chain:** BRIDS emplea **Metaplex Core** (85% menos costo de almacenamiento) con `Freeze` y `Recovery` (`PermanentFreezeDelegate` y `PermanentTransferDelegate`) para bloqueos estatutarios y reemisión ante pérdida de llave privada. La libre circulación en pools CPMM o CLMM rompería esa trazabilidad fiduciaria.
* **Tesorería no custodial:** La recaudación y dividendos trimestrales en `USDC` corren sobre bóvedas **Squads Multi-Sig v4**, evitando exposición a pérdida impermanente.

La hoja de ruta en tres fases marca esa transición: **Fase 1** (Reg S + Reg D 506(c) + *Foreign Finders*), **Fase 2** (adquisición de *Broker-Dealer Shell* bajo FINRA Rule 1017 para Reg CF) y **Fase 3** (**ATS regulado** ante SEC/FINRA sobre Solana).

Aun sin listar participaciones SPV en Raydium, BRIDS aprovecha tres aprendizajes clave del ecosistema AMM de Solana:

1. **Liquidez en `USDC`:** La profundidad de pools estables en Raydium respalda la conversión rápida de `USDC` para flujos globales y rentas trimestrales.
2. **Demanda RWA comprobada:** Los **6,000 millones USD** en activos tokenizados demuestran apetito on-chain por rendimiento real en USD.
3. **Diseño de liquidación para Fase 3:** La ejecución atómica de Solana sirve de base técnica para construir un mercado secundario permisionado 24/7 dentro del futuro ATS.

---

## Referencias y Fuentes

* **Documentación Oficial de Raydium (AMM v4, CPMM, CLMM, LaunchLab, `TickArray`, `$RAY`):** [docs.raydium.io](https://docs.raydium.io/raydium/)
* **Radar Narrativo RWA (2026-10-02):** `BRIDS-Brain/01 Negocio/01 Estrategia & Modelo/narrative-intelligence/2026-10-02-narrative-radar-solana-rwa-weekly-radar.md` — volumen >6,000 millones USD ([X: @tokens](https://x.com/tokens/status/2106143186427228426)), xStocks septiembre ([X: @tokens](https://x.com/tokens/status/2106100663226884158)), [Arrakis Research](https://arrakis.finance/tokenized-equities).
* **Radar Narrativo RWA (2026-11-19):** `BRIDS-Brain/01 Negocio/01 Estrategia & Modelo/narrative-intelligence/2026-11-19-narrative-radar-solana-rwa-weekly-radar.md`
* **Análisis HastraFi y Figure en Solana:** `BRIDS-Brain/01 Negocio/01 Estrategia & Modelo/solana-hastrafi-figure-rwa-analysis.md`
* **Contexto Maestro de Producto y Marketing (v1.4.0):** `BRIDS-Engine/context/product-marketing-context.md`
* **Índice Maestro de Fuentes Cripto y RWA:** `BRIDS-Brain/01 Negocio/01 Estrategia & Modelo/market-research/crypto-market-intelligence-and-data-sources.md`
