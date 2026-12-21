import rl from 'readline-sync'
import {exibirEstoque, exibirMenu, exibirStats} from "./interface.js";
import {pausar} from "./utils.js";

let rodando = true
while (rodando) {

    exibirMenu()

    let opcao = rl.keyIn("Selecione uma opcao:\n", {
        limitMessage: "Opcao invalida! Escolha entre 0 e 5.\n",
        limit: '012345\x03'
    })

    switch (opcao) {
        case '1':
            await exibirEstoque()
            pausar()
            break;
        case '2':
            await exibirStats()
            pausar()
            break;
        case '3':
            // inserir produto
            pausar()
            break;
        case '4':
            // editar produto
            break;
        case '5':
            // excluir produto(s)
            break;
        case '0':
            console.log("Encerrando...")
            process.exit(0)
    }
}