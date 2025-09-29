async function autoVote(times = 10, delay = 2000) {
    const tinaTurnerValue = '13151'; 
    const katyPerryValue = '13150';

    for (let i = 0; i < times; i++) {
        
        const tinaCheckbox = document.querySelector(`input[value="${tinaTurnerValue}"]`);
        if (tinaCheckbox) tinaCheckbox.checked = false; // Define como false para desmarcar

        const katyCheckbox = document.querySelector(`input[value="${katyPerryValue}"]`);
        if (katyCheckbox) katyCheckbox.checked = true;

        const voteButton = document.querySelector('.basic-vote-button');
        if (voteButton) voteButton.click();

        console.log(`Voto ${i + 1} enviado`);

        await new Promise(r => setTimeout(r, delay));
    }
}

// Inicia a votação: 10000 votos, 300ms de intervalo
autoVote(10000, 300);