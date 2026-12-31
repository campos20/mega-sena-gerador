import { FULL_COVERAGE_VALUE, TOTAL_COMBINATIONS } from "../constants";

export const AboutPage = () => {
  return (
    <div className="container">
      <h1>Sobre</h1>
      <p>
        App despretencioso para facilitar a geração de jogos da mega-sena entre
        vaquinhas.
      </p>
      <p>
        Cobrir todas as {TOTAL_COMBINATIONS.toLocaleString("pt-BR")} combinações
        possíveis custaria{" "}
        {FULL_COVERAGE_VALUE.toLocaleString("pt-BR", {
          style: "currency",
          currency: "BRL",
        })}
        .
      </p>
      <p>
        O site é open-source e você pode contribuir{" "}
        <a href="https://github.com/campos20/mega-sena-gerador">aqui</a>.
      </p>
    </div>
  );
};
