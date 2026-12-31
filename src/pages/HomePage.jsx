import { useState } from "react";
import { BetsTable } from "../components/BetsTable";
import { HowItWorks } from "../components/HowItWorks";
import { Options } from "../components/Options";
import { MAX_BET_VALUE, MEGA_SENA_VALUE } from "../constants";
import { generateBets } from "../engine";
import { valueDisplay } from "../math.functions";

export const HomePage = () => {
  const [value, setValue] = useState(MEGA_SENA_VALUE.toFixed(2));
  const [bets, setBets] = useState([]);
  const [unusedValue, setUnusedValue] = useState(0);
  const [errorMessage, setErrorMessage] = useState("");
  const [fixedInput, setFixedInput] = useState({
    numbers: [],
    isValid: true,
  });

  const handleGenerate = (evt) => {
    evt.preventDefault();

    if (value > MAX_BET_VALUE) {
      setErrorMessage(`O valor máximo é ${valueDisplay(MAX_BET_VALUE)}`);
      return;
    }

    if (value < MEGA_SENA_VALUE) {
      setErrorMessage(`O valor mínimo é ${valueDisplay(MEGA_SENA_VALUE)}`);
      return;
    }

    setErrorMessage("");
    const newBets = generateBets(value, fixedInput.numbers);
    const cost = newBets.reduce((total, bet) => total + bet.cost, 0);
    const leftover = value - cost;
    setUnusedValue(leftover >= MEGA_SENA_VALUE ? leftover : 0);
    setBets(newBets);
  };

  return (
    <div>
      <form className="container">
        <div className="row">
          <div className="col-12" align="center">
            <h1>Gerador de Jogos da Mega-Sena</h1>
          </div>
        </div>
        <div className="row">
          <div className="col-12" align="center">
            <p>
              Digite o valor da vaquinha: R${" "}
              <input
                id="value-input"
                onChange={(e) => setValue(e.target.value)}
                value={value}
                min={MEGA_SENA_VALUE}
                max={MAX_BET_VALUE}
                type="number"
                step="0.01"
                required
              />
            </p>
          </div>
        </div>
        <div className="row m-2" align="center">
          <div className="col-12">
            <button onClick={handleGenerate} className="btn btn-primary">
              Gerar
            </button>
          </div>
        </div>

        {errorMessage.length > 0 && (
          <p className="alert alert-danger">{errorMessage}</p>
        )}

        {unusedValue > 0 && (
          <p className="alert alert-warning">
            Com esses números fixos, não foi possível usar{" "}
            {valueDisplay(unusedValue)} sem repetir jogos ou gerar uma lista
            grande demais.
          </p>
        )}

        <BetsTable bets={bets} />
        <Options
          fixedInput={fixedInput}
          setFixedInput={setFixedInput}
          setErrorMessage={setErrorMessage}
        />
      </form>

      <HowItWorks />
    </div>
  );
};
