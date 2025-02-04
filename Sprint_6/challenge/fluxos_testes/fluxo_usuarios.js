import { group, sleep } from "k6";
import { options } from "../configs_testes.js"; // Importa as configurações
import { htmlReport } from "https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js";
import get_usuarioID from '../scenarios/usuarios/get_usuarioID.js';
import get_usuarios from '../scenarios/usuarios/get_usuarios.js';
import post_del_usuario from '../scenarios/usuarios/post_del_usuario.js';

export { options }; // Exporta para que o K6 reconheça os cenários

export const metrics = {
   ...get_usuarioID.metrics,
   ...get_usuarios.metrics,
   ...post_del_usuario.metrics,
}

export function handleSummary(data) {
    return {
      "usuarios_smoke_test.html": htmlReport(data),
   };
}

export default function () {
   get_usuarios();

   post_del_usuario();

   get_usuarioID();

   sleep(1);
}
