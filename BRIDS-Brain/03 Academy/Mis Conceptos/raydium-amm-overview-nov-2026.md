---
title: "Raydium: Qué es y su Importancia Estratégica como AMM en Solana"
spec_id: "SPEC-RAYDIUM-AMM-OVERVIEW-NOV-2026"
category: "03 Academy/Mis Conceptos"
author_agents:
  - "market-research-analyst"
  - "business-consultant"
reviewer_agent: "sdd-reviewer"
quality_score: 9
quality_threshold: 8.5
hitl_1_approved_at: "2026-11-27T22:21:01.527Z"
hitl_2_approved_at: "2026-11-28"
status: approved
version: "1.0"
created_at: 2026-11-28
updated_at: 2026-11-28
tags:
  - brids
  - sdd-approved
  - hitl-validated
  - deliverable
---

# Raydium: Qué es y su Importancia Estratégica como AMM en Solana

> [!NOTE]
> **Aprobación Integral SDD + HITL:** Validado por el motor Evaluador-Optimizador (**9/9.0**) y con doble aprobación humana (**HITL-1 Spec** y **HITL-2 Deliverable**).
> **Sub-Agentes Autores:** `market-research-analyst`, `business-consultant` | **Revisor:** `sdd-reviewer`

# Raydium: Qué es y su Importancia Estratégica como AMM en Solana

> [!NOTE]
> **Resumen Ejecutivo:** Análisis técnico y estratégico de **Raydium**, el creador de mercado automatizado (AMM) de referencia en **Solana**. Cubre su arquitectura (AMM v4, CPMM, CLMM y LaunchLab), su tracción documentada en RWA líquidos y cómo se diferencia —y complementa— con el modelo regulado de bienes raíces de **BRIDS.io** y el uso de agregadores como **Jupiter**.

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
    subgraph Raydium["Raydium (Mercado Abierto sin KYC)"]
        LL["LaunchLab\n(Lanzamiento con curva)"] -->|"Gradúa"| CPMM["CPMM / CLMM\n(Pools de liquidez públicos)"]
        CPMM -->|"Enrutado vía Jupiter"| SWAP["Swap instantáneo 24/7\n(Sin verificación de identidad)"]
    end

    subgraph BRIDS["BRIDS.io (Bienes Raíces Regulados)"]
        KYC["Stripe Identity\n(Verificación KYC)"] --> SPV["SPV Delaware\n(Dueña legal del inmueble)"]
        SPV --> MC["Metaplex Core\n(Freeze & Recovery)"]
        MC --> ATS["Fase 3: ATS Regulado\n(Compra/venta entre usuarios verificados)"]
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

En términos simples: **Raydium es como una casa de cambio automática y abierta**, donde cualquiera conecta su billetera y cambia tokens en segundos sin mostrar identificación. **BRIDS.io**, en cambio, es la infraestructura de software para que inversionistas compren **participaciones legales de propiedades reales en EE.UU.** (desde **200 USD**), respaldadas por una empresa dueña del inmueble (**Delaware Series LLC / SPV**), mientras BRIDS cobra solo tarifas fijas de software (**4 USD** por fracción y setup de **1,000 a 2,500+ USD**) sin actuar como *broker-dealer*.

### ¿Por qué los inmuebles de BRIDS NO se venden en Raydium?

| Pregunta | En Raydium (AMM abierto) | En BRIDS.io (Inmuebles regulados) |
| :--- | :--- | :--- |
| **¿Quién puede comprar?** | Cualquier wallet anónima del mundo. | Solo inversionistas verificados con **Stripe Identity** (KYC/AML) anotados en el libro de socios del SPV. |
| **¿Qué pasa si pierdes tu wallet?** | Pierdes tus fondos de forma irreversible. | **Metaplex Core** (`Freeze` y `Recovery`) bloquea movimientos indebidos y reemite tu título a una nueva wallet tras verificar tu identidad. |
| **¿Dónde se guarda el dinero?** | En pools de trading expuestos a volatilidad y pérdida impermanente. | En bóvedas multifirma **Squads v4** para pagar obras y repartir rentas trimestrales en `USDC` sin riesgo especulativo. |
| **¿Qué dice la ley?** | Funciona para criptoactivos abiertos sin registro de socios. | Las participaciones privadas (Reg D 506(c) / Reg S) prohíben venderse libremente a personas no verificadas. |

### Raydium vs. Jupiter: ¿BRIDS necesita lidiar directo con Raydium?

Para la experiencia de usuario y entrada en `USDC`, **no**:

* **Jupiter es el "buscador / enrutador"** *(como Skyscanner o Google Flights)*: no tiene pools propios; busca el mejor precio en toda Solana y divide la orden automáticamente.
* **Raydium es uno de los "motores de liquidez" detrás** *(una de las aerolíneas donde realmente están los fondos)*.

Si BRIDS facilita que un usuario convierta `SOL` u otro token a `USDC` para invertir, basta con usar **Jupiter** (o las rampas/billeteras del usuario como Sphere o Phantom), que por debajo ya se conecta a Raydium, Orca y Meteora. Lidiar directamente con el SDK de Raydium solo sería necesario si algún día se quisiera **crear y fondear un pool propio** de liquidez secundaria (ya que Jupiter enruta órdenes, pero no crea pools), o para monitorear dónde vive la liquidez real de RWA en Solana.

### Entonces, ¿en qué sí ayuda Raydium a BRIDS (hoy y a futuro)?

1. **Liquidez subyacente para `USDC` (vía Jupiter):** Mantiene profundidad en Solana para que los usuarios conviertan fácilmente entre `SOL` y `USDC` al entrar o al usar sus rentas trimestrales.
2. **Validación de demanda real:** Los más de **6,000 millones USD** en activos ligados a EE.UU. en Raydium prueban que la comunidad de Solana busca rendimientos reales en dólares, no solo especulación.
3. **Referencia para el mercado secundario futuro (Fase 3):** Hoy BRIDS opera emisiones privadas (Fase 1) y avanzará hacia licencia de *Broker-Dealer* (Fase 2). En **Fase 3**, cuando BRIDS lance su propio **ATS regulado** (una bolsa secundaria autorizada por SEC/FINRA sobre Solana), los usuarios verificados podrán comprar y vender sus participaciones inmobiliarias 24/7 con la misma velocidad que ofrece Solana en Raydium, pero dentro de un entorno 100% legal.

---

## Referencias y Fuentes

* **Documentación Oficial de Raydium (AMM v4, CPMM, CLMM, LaunchLab, `TickArray`, `$RAY`):** [docs.raydium.io](https://docs.raydium.io/raydium/)
* **Radar Narrativo RWA (2026-10-02):** `BRIDS-Brain/01 Negocio/01 Estrategia & Modelo/narrative-intelligence/2026-10-02-narrative-radar-solana-rwa-weekly-radar.md` — volumen >6,000 millones USD ([X: @tokens](https://x.com/tokens/status/2106143186427228426)), xStocks septiembre ([X: @tokens](https://x.com/tokens/status/2106100663226884158)), [Arrakis Research](https://arrakis.finance/tokenized-equities).
* **Radar Narrativo RWA (2026-11-19):** `BRIDS-Brain/01 Negocio/01 Estrategia & Modelo/narrative-intelligence/2026-11-19-narrative-radar-solana-rwa-weekly-radar.md`
* **Análisis HastraFi y Figure en Solana:** `BRIDS-Brain/01 Negocio/01 Estrategia & Modelo/solana-hastrafi-figure-rwa-analysis.md`
* **Contexto Maestro de Producto y Marketing (v1.4.0):** `BRIDS-Engine/context/product-marketing-context.md`
* **Índice Maestro de Fuentes Cripto y RWA:** `BRIDS-Brain/01 Negocio/01 Estrategia & Modelo/market-research/crypto-market-intelligence-and-data-sources.md`


## 🔄 Historial de Revisiones SDD (Changelog)
- **v1.0 (2026-11-28):** Aprobado por el usuario e integrado en el vault tras 5 ciclos de optimización con nota de 9/9.0.

## 🔗 Trazabilidad
- Artefacto de Especificación: [[00 Inbox/Specs/raydium-amm-overview-nov-2026.spec.md]]
- Contexto de Marca: [[01 Brand Context/product-marketing-context.md]]
