import { group, sleep } from "k6";
import { options } from "../configs_testes.js"; // Importa as configurações
import { htmlReport } from "https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js";

export { options }; // Exporta para que o K6 reconheça os cenários

export function handleSummary(data) {
    return {
      "fluxo_completo.html": htmlReport(data),
   };
}