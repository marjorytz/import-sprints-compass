import Get_Usuarios from "./scenarios/Get_Usuarios.js";
import Get_UsuarioID from "./scenarios/Get_UsuarioID.js";
import { group, sleep } from "k6";
import { htmlReport } from "https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js";

export function handleSummary(data) {
    return {
      "summary.html": htmlReport(data),
    };
}

export default () => {
    group('Endpoint Get Usuarios - API ServeRest', () => {
        Get_Usuarios();
    });

    group('Endpoint Get Usuario por ID - API ServeRest', () => {
        Get_UsuarioID();
    });
    sleep(1);
}