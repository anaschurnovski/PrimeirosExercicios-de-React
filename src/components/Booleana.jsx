function Booleana () {

    const estudandoReact = true

    return (
        estudandoReact ? <p>Estou estudando React : {estudandoReact.toString()}</p> : <p>Não estou estudando React</p>
    )
}

export default Booleana