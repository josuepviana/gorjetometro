import "./CalculadoraGorjeta.css";
import { useState } from "react";

export default function CalculadoraGorjeta() {
  const [valorConta, setValorConta] = useState("");
  const [percentualGorjeta, setPercentualGorjeta] = useState(10);
  const [quantidadePessoas, setQuantidadePessoas] = useState(2);

  const valorFinal = parseFloat(valorConta) || 0;
  const valorGorjeta = (valorFinal * percentualGorjeta) / 100;
  const valorTotal = valorFinal + valorGorjeta;
  const valorPorPessoa = valorTotal / quantidadePessoas;

  const conversaoMonetaria = (val) =>
    val.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  return (
    <div id="calculadora-gorjeta">
      <h1>Gorjetômetro</h1>
      <div class="input-group">
        <label>Valor da Conta: </label>
        <input
          type="number"
          value={valorConta}
          onChange={(e) => {
            const valor = Math.min(Number(e.target.value), 100000);
            setValorConta(valor === 0 ? "" : String(valor));
          }}
          max="100000"
          min="0"
        />
      </div>
      <div class="input-group">
        <label>Gorjeta: {percentualGorjeta}% </label>
        {[10, 15, 20, 25].map((percent) => (
          <button
            key={percent}
            onClick={() => setPercentualGorjeta(percent)}
            style={{
              fontWeight: percentualGorjeta === percent ? "bold" : "normal",
            }}
          >
            {percent}%
          </button>
        ))}
        <div class="input-group">
          <input
            type="range"
            min="0"
            max="50"
            value={percentualGorjeta}
            onChange={(e) => setPercentualGorjeta(Number(e.target.value))}
          />
        </div>
      </div>
      <div class="input-group">
        <label>Quantidade de Pessoas: </label>
        <button
          onClick={() => setQuantidadePessoas(quantidadePessoas - 1)}
          disabled={quantidadePessoas <= 1}
        >
          -
        </button>
        <span>{quantidadePessoas}</span>
        <button onClick={() => setQuantidadePessoas(quantidadePessoas + 1)}>
          +
        </button>
      </div>
      <div class="input-group">
        <p>Gorjeta Total: {conversaoMonetaria(valorGorjeta)}</p>
        <p>Valor Total com Gorjeta: {conversaoMonetaria(valorTotal)}</p>
        <p>Valor por Pessoa: {conversaoMonetaria(valorPorPessoa)}</p>
      </div>
    </div>
  );
}
