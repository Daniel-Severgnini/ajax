document.addEventListener("DOMContentLoaded", function(){
    const name = document.querySelector('#name');
    const username = document.querySelector('#username');
    const avatar = document.querySelector('#avatar');
    // selecionar apenas o elemento que contém o número (span.count)
    const repo = document.querySelector('#repo .count');
    const followers = document.querySelector('#followers .count');
    const following = document.querySelector('#following .count');
    const profile = document.querySelector('#profile');

    fetch('https://api.github.com/users/daniel-severgnini')
    .then (function(prf){
        return prf.json();
    })
    .then (function(json){
        name.innerText = json.name;
        username.innerText = json.login;
        avatar.src = json.avatar_url;
        // atualiza apenas o texto dentro das spans (preserva os <h4>)
        if (repo) repo.innerText = json.public_repos;
        if (followers) followers.innerText = json.followers;
        if (following) following.innerText = json.following;
        profile.href = json.html_url;
    })
    .catch(function(err){
        console.error('Erro ao carregar perfil do GitHub:', err);
    });
})