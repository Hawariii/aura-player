import { world, system } from "@minecraft/server";

import { UPDATE_INTERVAL } from "../utils/constants.js";
import { isAuraEnabled, getAura } from "../data/playerData.js";
import { getOrbitPositions } from "./orbit.js";
import { PARTICLES } from "./particles.js";

export function initializeAuraManager() {
    system.runInterval(() => {
        for (const player of world.getPlayers()) {
            try {
                if (!isAuraEnabled(player)) continue;

                const aura = getAura(player);
                const particle = PARTICLES[aura];

                if (!particle) continue;

                const positions = getOrbitPositions(player);

                for (const position of positions) {
                    player.dimension.spawnParticle(
                        particle,
                        position
                    );
                }
            } catch (error) {
                console.warn(`[Aura Player] ${error}`);
            }
        }
    }, UPDATE_INTERVAL);
}
