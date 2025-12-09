import { ProductCard } from './ProductCard'

export function ProductGrid({ produtos, modoAdmin, onToggleEstoque }) {
            if (produtos.length === 0) {
                return <p>Nenhum produto encontrado</p>
            }

        return (
            <div>
                {produtos.map((p) => (
                    <ProductCard
                      key={p.id}
                      produto={p}
                      modoAdmin={modoAdmin}
                      onToggleEstoque={onToggleEstoque}
                    />
                ))}
            </div>
        )
}