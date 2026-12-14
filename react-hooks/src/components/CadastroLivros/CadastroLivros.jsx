import { useState, useEffect } from "react";
import "./CadastroLivros.css";

export default function CadastroLivros() {
    const [titulo, setTitulo] = useState("");
    const [autor, setAutor] = useState("");
    const [anoPublicacao, setAnoPublicacao] = useState("");
    const [livros, setLivros] = useState([]);
    const [idEdicao, setIdEdicao] = useState(null);

    const url = "http://localhost:8080/livros";

    async function listar() {
        const resposta = await fetch(url);

        if (!resposta.ok) {
            console.log("Erro ao listar:", resposta.status);
            return;
        }

        const dados = await resposta.json();
        setLivros(dados);
    }

    useEffect(() => {
        listar();
    }, []);

    async function cadastrar() {
        const novoLivro = {
            titulo: titulo.trim(),
            autor: autor.trim(),
            anoPublicacao: Number(anoPublicacao)
        };

        const resposta = await fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(novoLivro)
        });

        const livroSalvo = await resposta.json();
        setLivros((anteriores) => [...anteriores, livroSalvo]);
    }

    function habilitarEdicao(livro) {
        setTitulo(livro.titulo);
        setAutor(livro.autor);
        setAnoPublicacao(String(livro.anoPublicacao));
        setIdEdicao(livro.id);
    }

    async function editar() {
        const livroAtualizado = {
            titulo: titulo.trim(),
            autor: autor.trim(),
            anoPublicacao: Number(anoPublicacao)
        };

        const resposta = await fetch(`${url}/${idEdicao}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(livroAtualizado)
        });

        const livroSalvo = await resposta.json();

        setLivros((anteriores) =>
            anteriores.map((livro) => (livro.id === idEdicao ? livroSalvo : livro))
        );
    }

    async function remover(id) {
        await fetch(`${url}/${id}`, {
            method: "DELETE"
        });

        setLivros((anteriores) => anteriores.filter((livro) => livro.id !== id));

        if (id === idEdicao) {
            limpar();
        }
    }

    function limpar() {
        setTitulo("");
        setAutor("");
        setAnoPublicacao("");
        setIdEdicao(null);
    }

    async function salvar() {
        if (titulo.trim() === "" || autor.trim() === "" || anoPublicacao === "") {
            return;
        }

        if (idEdicao === null) {
            await cadastrar();
        } else {
            await editar();
        }

        limpar();
    }


    return (
        <div className="cadastro-livros">
            <h2>Cadastro de Livros</h2>

            <input
                value={titulo}
                onChange={(e) => setTitulo(e.target.value)}
                placeholder="Título"
            />

            <input
                value={autor}
                onChange={(e) => setAutor(e.target.value)}
                placeholder="Autor"
            />

            <input
                value={anoPublicacao}
                onChange={(e) => setAnoPublicacao(e.target.value)}
                placeholder="Ano de publicação"
            />

            <button onClick={salvar}>
                {idEdicao === null ? "Cadastrar" : "Editar"}
            </button>

            <button onClick={limpar}>Limpar</button>

            <hr />

            <h2>Livros cadastrados</h2>

            {livros.map((livro) => (
                <div key={livro.id} className="livro-card">
                    <h3>{livro.titulo}</h3>
                    <p>Autor: {livro.autor}</p>
                    <p>Ano: {livro.anoPublicacao}</p>

                    <button onClick={() => habilitarEdicao(livro)}>
                        Editar
                    </button>

                    <button onClick={() => remover(livro.id)}>
                        Excluir
                    </button>
                </div>
            ))}
        </div>
    );

}