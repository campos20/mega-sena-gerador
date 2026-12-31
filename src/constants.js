import { binomial } from "../src/math.functions";

export const CHOICES_MIN = 6;
export const CHOICES_MAX = 15;

export const MEGA_SENA_MIN = 1;
export const MEGA_SENA_MAX = 60;

// Updated by hand: the Caixa results API does not include the price of a bet.
export const MEGA_SENA_VALUE = 6; // R$ 6,00

// For now, we do not allow very large values for bets, only about 6 million.
export const MAX_BET_VALUE =
  binomial(CHOICES_MAX, CHOICES_MIN) * MEGA_SENA_VALUE * 200;

// Every possible 6-number combination: 50,063,860
export const TOTAL_COMBINATIONS = binomial(MEGA_SENA_MAX, CHOICES_MIN);
