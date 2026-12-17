import rl from 'readline-sync'
import {exibirMenu, exibirEstoque,exibirStats} from "./cli/menu.js";

let executando = true
while (executando) {

    exibirMenu()
    let opcao = rl.questionInt("Selecione uma opcao:\n",
        {limitMessage: "Opcao invalida"})

    switch (opcao) {
        case 1:
            await exibirEstoque()
            rl.question("Pressione ENTER para continuar\n\n\n")
            break;
        case 2:
            await exibirStats()
            break;
        case 3:
            // inserir produto
            break;
        case 4:
            // editar produto
            break;
        case 5:
            // excluir produto(s)
            break;
        case 0:
            executando = false
            break;
        default:
            console.log("Opcao invalida")
            break;
    }
}
console.log("Encerrando...")
process.exit(0)
