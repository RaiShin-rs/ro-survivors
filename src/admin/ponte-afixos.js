import { tierInfo } from "../dados/fases-e-save.js";
import { PRIMARY_STATS, PRIMARY_STAT_STEP } from "../dados/atributos.js";
import { BASIC_ATTACK_STAT, SECONDARY_STATS, affixInfo } from "../itens/afixos.js";

if (window.__rsTeste === 1 || (window.__rsOnline !== 1 && window.__rsOffline !== 1)) window.__roAff = {
  Nu: PRIMARY_STATS,
  k1: SECONDARY_STATS,
  S8: PRIMARY_STAT_STEP,
  m1: tierInfo,
  Gu: BASIC_ATTACK_STAT,
  B8: affixInfo,
};
