export default function FichaImovelComercial() {
    return (
        <div>

            <h2> Ficha de Cadastro de Imovel Comercial</h2>
            <form>
                <fieldset>
                    <label htmlFor="razaoSocial">Razão Social:</label>
                    <input type="text" name="razaoSocial" id="razaoSocial" required/> <br />
                    
                    <label htmlFor="cnpj">CNPJ:</label>
                    <input type="text" name="cnpj" id="cnpj" required /> <br />

                    <label htmlFor="inscricaoEstadual">Inscrição Estadual:</label>
                    <input type="text" name="inscricaoEstadual" id="inscricaoEstadual" required /> <br />
                    
                    <label htmlFor="endereco">E-mail:</label>
                    <input type="email" name="endereco" id="endereco" required /> <br />
                    
                    <label htmlFor="telefone">Nome do Responsável:</label>
                    <input type="text" name="telefone" id="telefone" required /> <br />

                    <button type="submit">Enviar dados</button>
                </fieldset>
            </form>

            


        </div>
    )
}