document.getElementById('formulaire').addEventListener('submit', function(e){
    e.preventDefault();
    const nom = document.getElementById('nom');
    const mail = document.getElementById('mail');
    const message = document.getElementById('messages');
    const error = document.getElementById('error');
    
    if (nom.value == ''){
        error.style.display ='block'
    }else if (mail.value == ''){
        error.style.display ='block'
    }else if (message.value == ''){
        error.style.display ='block'
        
    }else {
        const succès = document.querySelector('#succès');
        succès.innerText = 'Message envoyé avec succès';
        succès.style.color = 'green';
    }
    reset();

});