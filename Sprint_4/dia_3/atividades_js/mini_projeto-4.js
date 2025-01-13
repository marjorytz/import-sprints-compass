verificarVelocidade(130);

function verificarVelocidade(velocidade){
    const velocidadeMax = 70;
    const kmPorPonto = 5;
    if(velocidade <= velocidadeMax){
        console.log('Ok');
    }
    else {
        const pontos = Math.floor((velocidade - velocidadeMax) / kmPorPonto);
        if(pontos >= 12)
            console.log('Carteira Suspensa');
        else
            console.log('Pontos', pontos);
    }
}