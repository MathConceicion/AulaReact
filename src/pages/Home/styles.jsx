import styled from 'styled-components';

export const Container = styled.div`
    background: #b752ff;
    padding: 20px;
    border-radius: 10px;
    /* Mantém o bloco com largura limitada e alinha-o à esquerda do contêiner pai */
    width: 100%;
    max-width: 480px;
    margin-left: 0;
    margin-right: auto;
    align-self: flex-start;

    h1 {
        color: #fff;
    }

    input {
        height: 35px;
        border-radius: 5px;
        border: none;
        margin-top: 30px;
        outline: none;
        padding-left: 10px;
    }
`

export const AddButton = styled.button`
    background: yellow;
    color: #000;
    height: 35px;
    padding: 5px 10px;
    cursor: pointer;
    border: none;
    border-radius: 5px;
    margin-left: 10px;
    transition: all ease 0.3s;

    &:hover {
        opacity: 0.8;
    }
`

export const Product = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 40px;
    background: #fff;
    border-radius: 5px;
    margin-top: 15px;
    padding: 0 10px;

    p {
        text-transform: capitalize; /* Deixa a primeira letra maiúscula */
        font-weight: bold;
    }
`


export const DeleteButton = styled.button`
    background: transparent;
    border: none;
    cursor: pointer;
    font-size: 18px;
`