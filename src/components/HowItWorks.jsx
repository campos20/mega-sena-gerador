import {
  CHOICES_MAX,
  CHOICES_MIN,
  MEGA_SENA_VALUE,
  TOTAL_COMBINATIONS,
} from "../constants";
import { binomial } from "../math.functions";

const prices = [];
for (let size = CHOICES_MIN; size <= CHOICES_MAX; size++) {
  const combinations = binomial(size, CHOICES_MIN);
  prices.push({
    size,
    combinations,
    cost: combinations * MEGA_SENA_VALUE,
    odds: Math.round(TOTAL_COMBINATIONS / combinations),
  });
}

export const HowItWorks = () => (
  <section className="container mt-5">
    <h2>Como gerar jogos da Mega-Sena para o bolão</h2>
    <p>
      Digite o valor arrecadado na vaquinha e clique em Gerar. O gerador monta
      apostas de {CHOICES_MIN} a {CHOICES_MAX} números sem repetir nenhuma
      combinação de 6 números, para o bolão não pagar duas vezes pelo mesmo
      jogo. Em Opções, você pode escolher até 5 números fixos para aparecer em
      todas as apostas.
    </p>

    <h2>Quanto custa cada jogo da Mega-Sena</h2>
    <p>
      Quanto mais números na aposta, maior o preço e maior a chance de acertar
      as 6 dezenas.
    </p>
    <div className="table-responsive">
      <table className="table table-striped table-bordered text-center">
        <thead>
          <tr>
            <th scope="col">Números na aposta</th>
            <th scope="col">Combinações</th>
            <th scope="col">Preço</th>
            <th scope="col">Chance de acertar a sena</th>
          </tr>
        </thead>
        <tbody>
          {prices.map(({ size, combinations, cost, odds }) => (
            <tr key={size}>
              <td>{size}</td>
              <td>{combinations.toLocaleString("pt-BR")}</td>
              <td>
                {cost.toLocaleString("pt-BR", {
                  style: "currency",
                  currency: "BRL",
                })}
              </td>
              <td>1 em {odds.toLocaleString("pt-BR")}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    <p className="text-muted">
      Este site não é oficial, não tem vínculo com a Caixa e não vende apostas.
      Confira os preços antes de jogar.
    </p>
  </section>
);
