import Get_Usuarios from "./scenarios/Get_Usuarios.js";
import { group, sleep } from "k6";

export default () => {
    group('Endpoint Get Usuarios - Controller Usuarios - ServeRest', () => {
        Get_Usuarios();
    });

    sleep(1);
}