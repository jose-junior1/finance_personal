import * as S from './styles'

const FormEntries = () => {
    return (
        <S.Form>
            <h2>Entradas</h2>
            <S.InputContainer>
                <S.InputBox>
                    <label htmlFor="salary-1">Salário líquido 1</label>
                    <input
                        id="salary-1"
                        type="number" />
                </S.InputBox>
                <S.InputBox>
                    <label htmlFor="meal-voucher-1">Vale alimentação 1</label>
                    <input
                        id="meal-voucher-1"
                        type="number" />
                </S.InputBox>
                <S.InputBox>
                    <label htmlFor="salary-2">Salário líquido 2</label>
                    <input
                        id="salary-2"
                        type="number" />
                </S.InputBox>
                <S.InputBox>
                    <label htmlFor="meal-voucher-2">Vale alimentação 2</label>
                    <input
                        id="meal-voucher-2"
                        type="number" />
                </S.InputBox>
            </S.InputContainer>
            <button type="submit">Enviar</button>
        </S.Form>
    )
}

export default FormEntries