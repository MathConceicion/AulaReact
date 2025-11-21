import { useRef, useState } from 'react' // React hooks
import { v4 } from 'uuid' // Gera ids únicos
import { AddButton, Container, Product, DeleteButton } from './styles';

// useRef
// useState / estado -> É uma variável que quando alterada, atualiza a interface

function Home() {
  const [produtos, setProdutos] = useState([])
  const inputRef = useRef()

  function cliqueiNoBotao() {
    console.log(v4()) // Gera um id único
    setProdutos([{ id: v4(), nome: inputRef.current.value }, ...produtos])
    inputRef.current.value = ''
  } // ... mantém os valores anteriores do array

  function deletarProduto(id) {
    setProdutos(produtos.filter(produto => produto.id !== id)) // Retorna um novo array sem o produto com o id especificado
  }


  return (
    <Container>
      <h1>Lista de Compras</h1>
      <input placeholder="produto..." ref={inputRef} />
      <AddButton onClick={cliqueiNoBotao}>Adicionar</AddButton>

      {produtos.map(produto => (
        <Product key={produto.id}>
          <p>{produto.nome}</p>
          <DeleteButton onClick={() => deletarProduto(produto.id)}>🗑️</DeleteButton>
        </Product> // Toda vez que enviar um parâmetro para uma função dentro do onClick, é necessário usar uma arrow function
      ))}
    </Container >
  )
}

export default Home
