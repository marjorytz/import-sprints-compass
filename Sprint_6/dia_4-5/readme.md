## Dia 4-5
Entendendo resultados e métricas.

### Fundamentos do teste de software

#### Vídeo - Conhecendo o K6 para os testes de carga

**O que é um teste de carga?** <br>
Refere-se ao teste como um subconjunto do processo de um teste de **desempenho de software**, que normalmente também inclui vários outros tipos de testes, como testes de estresse, testes de imersão, testes de pico, testes de resistência, testes de volume e testes de escabilidadem entre outros tipos de testes.

**O que é o K6?** <br>
É uma ferramenta de teste de carga de **código aberto** e gratuita e com essa ferramenta é capaz de **detectar regressões de desempenho** e problemas mais cedo. Utiliza a linguagem **JavaScript** para a criação dos cenários de teste.

**Casos de uso da ferramenta K6?**
* **Teste de carga:** É otimizado para consumo mínimo de recursos do sistema.

* **Monitoramento de desempenho:** Fornece ótimos primitivos para automação de testes de desempenho.

**Para rodar o K6:**

```
k6 run index.js --vus 10 --duration 10s
```

Documentação do K6: [Documentação K6](https://grafana.com/docs/k6/latest/)

---

#### Vídeo - Como configurar uma rampa de VUs (usuários simultâneos) nos seus testes de carga na ferramenta k6?

**O que é uma rampa de VUs?**<br>
Se trata de uma execução de interações configurada um período de tempo especificado em seus testes de carga.

```
k6 run index.js --config .\settings\settings.json
```

---

#### Vídeo - Apreendendo a utilizar o K6 HTML Report Exporter em seus testes de carga
Para Gerar um HTML Report precisa fazer o import desse módulo:

```javascript
import { htmlReport } from "https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js";
```

E adicionar a seguinte função:

```javascript
export function handleSummary(data) {
    return {
      "summary.html": htmlReport(data),
    };
}
```

Depois de rodar o código ele irá criar uma página html onde estará todos os dados.

Documentação do HTML Reporter: [Documentação](https://github.com/benc-uk/k6-reporter)

---

#### Vídeo - Apreendendo a utilizar os options em seus testes de carga

**O que é o Options no K6?**<br>
São opções que configuram o comportamento de execução de teste no K6. Por exemplo, as opções são como você define tags de teste, limites, agentes do usuário e o número de usuários virtuais e iterações.

---
