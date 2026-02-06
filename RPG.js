function jojo() {
    js_nome = document.FormConcatena.f_nome.value;
    js_sobrenome = document.FormConcatena.f_sobrenome.value;


    js_nomecompleto = js_nome + '' + js_sobrenome;

    let classesSelecionada = Array.from(document.getElementById("classes").selectedOptions).map(opcao=> opcao.value);
    let habilidadesSelecionada = Array.from(document.getElementById("habilidades").selectedOptions).map(opcao=> opcao.value);

    if (classesSelecionada.lenght === 0) {
        alert("⚠️Erro, certifique se foi tudo selecionado");
        return;
    }
    if (habilidadesSelecionada.lenght === 0) {
        alert("⚠️Erro, certifique se foi tudo selecionado");
        return;
    }

    window.alert(`Seja Bem Vindo a nossa equipe ${js_nome}
nascido em meio de treinamentos extremos,
sendo obrigado a apreender todos os estilos de luta,
uma jornada muito importante junto com sua equipe lhe foi designada. em meio de seus treinamentos lhe foi escolhido ${classesSelecionada}
como seu estilo preferido e a ${habilidadesSelecionada} como sua habilidade mais forte.`)
}