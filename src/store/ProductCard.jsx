//export function ProductCard({ produto, modoAdmin, onToggleEstoque }) {
            //const { id, nome, preco, estoque, linkPagamento} = produto

       // return (
            //<div className={`produto-card ${estoque ? "" : "produto-esgotado"}`}>
               // <h3>{nome}</h3>
               // <p>{preco.toFixed(2)}</p>

               // {modoAdmin ? (
               //     <button onClick={() => onToggleEstoque(id)}>
                 //       { estoque ? "Marcar como esgotado" : "Marcar como disponível"}
               //     </button>
               // ) : estoque ? (
               //    <a href={linkPagamento} target="_blank" rel="noopener noreferrer">
               //      <button>Comprar</button>
               //    </a>
               // ) : (
             //       <span>Indisponível</span>
             //   )}
           // </div>
       // )
//}
// src/store/ProductCard.jsx
import React from "react";

const currencyFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

function parsePrecoToNumber(preco) {

  if (typeof preco === "number" && !Number.isNaN(preco)) return preco;

  if (!preco) return null;

  const s = preco.toString();

  const cleaned = s.replace(/[^\d.,-]/g, "");

  if (cleaned.indexOf(",") > -1 && cleaned.indexOf(".") > -1) {
    const noThousands = cleaned.replace(/\./g, "");
    const normalized = noThousands.replace(",", ".");
    const n = parseFloat(normalized);
    return Number.isNaN(n) ? null : n;
  }

  if (cleaned.indexOf(",") > -1) {
    const normalized = cleaned.replace(",", ".");
    const n = parseFloat(normalized);
    return Number.isNaN(n) ? null : n;
  }

  if (cleaned.indexOf(".") > -1) {
    const n = parseFloat(cleaned);
    return Number.isNaN(n) ? null : n;
  }

  const n = parseFloat(cleaned);
  return Number.isNaN(n) ? null : n;
}

export function ProductCard({ produto }) {
  if (!produto) return null;

  const nome = produto.nome || "Produto";
  const imagem = produto.imagem || "";
  const descricao = produto.descricao || "";
  const precoRaw = produto.preco ?? null;
  const link = produto.linkPagamento || "#";

  const precoNum = parsePrecoToNumber(precoRaw);

  const precoDisplay =
    typeof precoNum === "number"
      ? currencyFormatter.format(precoNum)
      : precoRaw || "—";

  return (
    <div className="bg-white rounded-xl shadow-lg p-4 flex flex-col gap-3 w-[260px]">
      {imagem ? (
        <img
          src={imagem}
          alt={nome}
          className="w-full h-40 object-cover rounded-lg"
        />
      ) : (
        <div className="w-full h-40 bg-gray-100 rounded-lg flex items-center justify-center text-gray-400">
          Sem imagem
        </div>
      )}

      <h2 className="text-lg font-semibold">{nome}</h2>
      <p className="text-sm text-gray-600 line-clamp-3">{descricao}</p>

      <div className="flex items-center justify-between mt-2">
        <span className="text-lg font-bold">{precoDisplay}</span>

        <a
          href={link}
          target="_blank"
          rel="noreferrer"
          className="bg-green-600 hover:bg-green-700 text-white px-3 py-1.5 rounded-lg text-sm"
        >
          Comprar
        </a>
      </div>
    </div>
  );
}