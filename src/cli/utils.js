import rl from 'readline-sync'

export const formatarMoeda = (valor) =>
    Number(valor).toLocaleString(
        "pt-BR", {style: "currency", currency: "BRL"}
    );

export const pausar = () =>
    rl.question('\nPressione ENTER para continuar...\n')

