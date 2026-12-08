import { useEffect, useState } from "react";

export default function LivrosList() {
    const [livros, setLivros] = useState([]);
    const [livroSelecionado, setLivroSelecionado] = useState(null);

    useEffect(() => {
        async function loadLivros() {
            const response = await fetch("http://localhost:9090/livros")
            const data = await response.json();
            setLivroSelecionado(data.results);
        }

        loadLivros();
    }, []);

    async function buscarLivro(url) {
        const response = await fetch(url);
        const data = await response.json();
        setLivroSelecionado(data);
    }

    return (
        <div>
            <div className="livro-container">
                {livros.map((livro, index) => (
                    <div
                        key={index}
                        className="livro"
                        onClick={() => buscarLivro(livro.url)}
                    >
                        <h3>{livro.name}</h3>
                    </div>
                ))}
            </div>
        </div>
    )
}