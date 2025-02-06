import { Trend, Rate, Counter } from 'k6/metrics';

export const metrics = {
    taxaDeSucessoCad: new Rate('taxa_sucesso_cadastro_user'),
    taxaDeErroCad: new Rate('taxa_erro_cadastro_user'),
    tempoExecucaoCad: new Trend('tempo_execucao_cadastro_user'),
    quantRequisicoesCad: new Counter('quant_requisicoes_cadastro_user'),

    taxaDeSucessoLogin: new Rate('taxa_sucesso_login'),
    taxaDeErroLogin: new Rate('taxa_erro_login'),
    tempoExecucaoLogin: new Trend('tempo_execucao_login'),
    quantRequisicoesLogin: new Counter('quant_requisicoes_login'),

    taxaDeSucessoProd: new Rate('taxa_sucesso_criacao_produto'),
    taxaDeErroProd: new Rate('taxa_erro_criacao_produto'),
    tempoExecucaoProd: new Trend('tempo_execucao_criacao_produto'),
    quantRequisicoesProd: new Counter('quant_requisicoes_criacao_produto'),

    taxaDeSucessoList: new Rate('taxa_sucesso_listagem_produtos'),
    taxaDeErroList: new Rate('taxa_erro_listagem_produtos'),
    tempoExecucaoList: new Trend('tempo_execucao_listagem_produtos'),
    quantRequisicoesList: new Counter('quant_requisicoes_listagem_produtos'),

    taxaDeSucessoDelProd: new Rate('taxa_sucesso_exclusao_produto'),
    taxaDeErroDelProd: new Rate('taxa_erro_exclusao_produto'),
    tempoExecucaoDelProd: new Trend('tempo_execucao_exclusao_produto'),
    quantRequisicoesDelProd: new Counter('quant_requisicoes_exclusao_produto'),

    taxaDeSucessoDel: new Rate('taxa_sucesso_exclusao_user'),
    taxaDeErroDel: new Rate('taxa_erro_exclusao_user'),
    tempoExecucaoDel: new Trend('tempo_execucao_exclusao_user'),
    quantRequisicoesDel: new Counter('quant_requisicoes_exclusao_user'),
};