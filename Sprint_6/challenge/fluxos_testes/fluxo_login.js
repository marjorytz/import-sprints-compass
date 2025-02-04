import { group, sleep } from "k6";
import { options } from "../configs_testes.js"; // Importa as configurações
import { htmlReport } from "https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js";
import post_login from '../scenarios/login/post_login.js';

export { options }; // Exporta para que o K6 reconheça os cenários

export const metrics = {
   ...post_login.metrics,
}

export function handleSummary(data) {
    return {
      "login_smoke_test.html": htmlReport(data),
   };
}

export default function () {
   post_login();

   sleep(1);
}
