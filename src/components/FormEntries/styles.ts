import styled from "styled-components";
import { colors } from "../../styles/colors";

export const Form = styled.form`
    width: 600px;
    height: auto;
    display: flex;
    flex-direction: column;
    justify-content: center;
    margin: 80px auto;
    border-radius: 8px;
    box-shadow: 0 0 16px 6px ${colors.purpleGlow};
    background-color: ${colors.darkPurple1};
    color: ${colors.white};

    h2 {
        width: 100%;
        text-align: center;
        padding: 12px 0;
        border-radius: 8px 8px 0 0;
        background-color: ${colors.darkPurple3};
    }

    button {
        padding: 16px;
        margin: 8px;
        border-radius: 10px;
        border: none;
        cursor: pointer;
        font-size: 1em;
        font-weight: bold;
        background-color: ${colors.darkPurple3};
        color: ${colors.white};
        transition: transform 0.3s ease-in-out, box-shadow 0.1s ease-in-out;

        &:hover {
            transform: scale(1.012);
            background-color: transparent;
            box-shadow: 0 0 8px 4px ${colors.purpleGlow};
        }
    }
`

export const InputContainer = styled.div`
    margin: 16px 0;
    padding: 8px;
    display: grid;
    grid-template-columns: 1fr;
    gap: 10px;
`

export const InputBox = styled.div`
    width: 100%;
    height: 50px;
    display: grid;
    grid-template-columns: 200px 1fr;
    gap: 10px;
    align-items: center;

    label {
        font-weight: bold;
        font-size: 18px;
        cursor: pointer;
    }

    input {
        height: 100%;
        padding: 8px;
        border: 1px solid transparent;
        border-radius: 8px;
        outline: none;
        background-color: ${colors.darkPurple2};
        color: ${colors.white};
        font-size: 1em;

        &:focus {
            border-color: ${colors.green};
        }
    }
`