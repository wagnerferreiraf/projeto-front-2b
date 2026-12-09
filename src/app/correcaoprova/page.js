'use client';
import { useEffect, useState } from "react";
import styles from "./page.module.css";

export default function Home() {
  const [fornecedores, setFornecedores] = useState([]);
  const [fornecedor, setFornecedor] = useState(null);

  useEffect(() => {
    const buscarFornecedores = async () => {
      try {
        const response = await fetch('https://stock.dev.vilhena.ifro.edu.br/api/fornecedores');
        if (!response.ok) {
          throw new Error('Erro ao buscar dados');
        }
        const data = await response.json();
        console.log(data);
        setFornecedores(data);
      } catch (e) {
        console.log(e.message);
      }
    };

    buscarFornecedores();
  }, []);


  return (
    <div>
      <main>
        <table>
          <thead><tr>
            <th>ID</th>
            <th>NOME</th>
            <th>CNPJ</th>
            <th>TELEFONE</th>
            <th>EMAIL</th>
          </tr></thead>
          <tbody>
            {
              fornecedores.map((f) => (
                <tr key={f.id} onClick={() => { setFornecedor(f) }}>
                  <td>{f.id}</td>
                  <td>{f.nome}</td>
                  <td>{f.cnpj}</td>
                  <td>{f.telefone}</td>
                  <td>{f.email}</td>
                </tr>
              ))
            }
          </tbody>
        </table>
      </main>
      {fornecedor &&
        <div className={styles.cardFornecedor} onClick={() => setFornecedor(null)}>
          <p>Nome: {fornecedor.nome}</p>
          <p>CNPJ: {fornecedor.cnpj}</p>
          <p>Telefone: {fornecedor.telefone}</p>
          <p>Email: {fornecedor.email}</p>
        </div>
      }
    </div>
  );
}
