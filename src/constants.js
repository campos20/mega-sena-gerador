import { binomial } from "../src/math.functions";

export const CHOICES_MIN = 6;
export const CHOICES_MAX = 15;

export const MEGA_SENA_MIN = 1;
export const MEGA_SENA_MAX = 60;

// Updated by hand: the Caixa results API does not include the price of a bet.
export const MEGA_SENA_VALUE = 6; // R$ 6,00

// Every possible 6-number combination: 50,063,860
export const TOTAL_COMBINATIONS = binomial(MEGA_SENA_MAX, CHOICES_MIN);

// What it costs to play every combination once
export const FULL_COVERAGE_VALUE = TOTAL_COMBINATIONS * MEGA_SENA_VALUE;

// 2 million combinations (R$ 12 million). Not much above this, the engine can no
// longer use the whole value without repeating or making the list too long.
export const MAX_BET_VALUE = 2000000 * MEGA_SENA_VALUE;
