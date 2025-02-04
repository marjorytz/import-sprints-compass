import { group, sleep } from "k6";
import { options } from "../configs_testes.js"; // Importa as configurações
import { htmlReport } from "https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js";
import get_produtoID from '../scenarios/produtos/get_produtoID.js';
import get_produtos from '../scenarios/produtos/get_produtos.js';
import post_del_produto from '../scenarios/produtos/post_del_produtos.js';

export { options }; // Exporta para que o K6 reconheça os cenários

export const metrics = {
   ...get_produtoID.metrics,
   ...get_produtos.metrics,
   ...post_del_produto.metrics,
}

export function handleSummary(data) {
    return {
      "produtos_smoke_test.html": htmlReport(data),
   };
}

export default function () {
   get_produtos();

   post_del_produto();

   get_produtoID();

   sleep(1);
}
