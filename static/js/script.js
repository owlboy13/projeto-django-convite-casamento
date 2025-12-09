// FUNCIONALIDADES PARA A PÁGINA PRINCIPAL

document.addEventListener('DOMContentLoaded', function() {
    // Elementos da página principal
    const btnNo = document.getElementById('btnNo');
    const funnyMessage = document.getElementById('funnyMessage');
    const attemptsElement = document.getElementById('attempts');
    const progressBar = document.getElementById('progressBar');
    
    // Verificar se estamos na página principal
    if (!btnNo) return;
    
    // Variáveis
    let attempts = 0;
    const maxAttempts = 8;
    let btnNoPosition = null;
    let messageTimeout = null;
    
    // Resetar posição inicial do botão NÃO
    function resetButtonPosition() {
        btnNo.style.position = 'relative';
        btnNo.style.left = 'auto';
        btnNo.style.top = 'auto';
        btnNoPosition = null;
    }
    
    // Inicializar posição do botão
    resetButtonPosition();
    
    // Mover botão NÃO (corrigido)
    function moveNoButton(event) {
        if (!btnNo) return;
        
        // Prevenir comportamento padrão
        if (event) {
            event.preventDefault();
        }
        
        const buttonsContainer = document.querySelector('.buttons-container');
        if (!buttonsContainer) return;
        
        // Obter dimensões atualizadas
        const containerRect = buttonsContainer.getBoundingClientRect();
        const btnRect = btnNo.getBoundingClientRect();
        
        // Limites dentro do container visível
        const minX = 0;
        const minY = 0;
        const maxX = containerRect.width - btnRect.width;
        const maxY = containerRect.height - btnRect.height;
        
        // Se o botão já está em uma posição, evitar ficar muito perto
        let newX, newY;
        let attemptsToFind = 0;
        const maxPlacementAttempts = 20; // Limite de tentativas para encontrar posição
        
        do {
            // Garantir que a nova posição esteja dentro dos limites
            newX = Math.random() * maxX;
            newY = Math.random() * maxY;
            
            // Manter dentro dos limites visíveis
            newX = Math.max(minX, Math.min(newX, maxX));
            newY = Math.max(minY, Math.min(newY, maxY));
            
            attemptsToFind++;
            
            // Se não encontrou boa posição após várias tentativas, usar qualquer posição
            if (attemptsToFind >= maxPlacementAttempts) {
                break;
            }
            
        } while (
            btnNoPosition && 
            Math.abs(newX - btnNoPosition.x) < 40 && 
            Math.abs(newY - btnNoPosition.y) < 40
        );
        
        // Garantir valores válidos
        if (isNaN(newX) || isNaN(newY) || newX < 0 || newY < 0) {
            newX = Math.random() * (maxX * 0.7);
            newY = Math.random() * (maxY * 0.7);
        }
        
        // Aplicar nova posição
        btnNo.style.position = 'absolute';
        btnNo.style.left = newX + 'px';
        btnNo.style.top = newY + 'px';
        btnNo.style.zIndex = '100';
        
        btnNoPosition = { x: newX, y: newY };
        
        // Aumentar contador
        attempts++;
        attemptsElement.textContent = attempts;
        
        // Atualizar barra de progresso
        const progressPercentage = (attempts / maxAttempts) * 100;
        progressBar.style.width = progressPercentage + '%';
        
        // Mostrar mensagem divertida
        if (funnyMessage) {
            funnyMessage.style.display = 'flex';
            
            // Limpar timeout anterior se existir
            if (messageTimeout) {
                clearTimeout(messageTimeout);
            }
            
            // Esconder mensagem após 2 segundos
            messageTimeout = setTimeout(() => {
                funnyMessage.style.display = 'none';
            }, 2000);
        }
        
        // Efeitos visuais no botão
        btnNo.style.transform = 'scale(0.95)';
        setTimeout(() => {
            btnNo.style.transform = 'scale(1)';
        }, 200);
        
        // Mudar texto do botão conforme as tentativas
        const messages = [
            "Não poderei ir",
            "Oops! Errei o botão?",
            "Vamos tentar o SIM!",
            "O SIM é mais legal!",
            "Sério, o SIM!",
            "Última chance pro NÃO!",
            "OK, você venceu!",
            "Agora clique no SIM! 😊"
        ];
        
        if (attempts <= messages.length) {
            btnNo.querySelector('span').textContent = messages[attempts - 1];
        }
        
        // Desabilitar após máximo de tentativas
        if (attempts >= maxAttempts) {
            btnNo.disabled = true;
            btnNo.style.opacity = '0.6';
            btnNo.style.cursor = 'not-allowed';
            btnNo.innerHTML = '<i class="fas fa-heart-broken"></i><span>Já entendi! Clique no SIM!</span>';
            
            // Resetar posição após desabilitar
            setTimeout(() => {
                btnNo.style.position = 'relative';
                btnNo.style.left = 'auto';
                btnNo.style.top = 'auto';
            }, 100);
        }
        
        // Criar efeito de coração
        createHeartEffect(newX + btnRect.width/2, newY + btnRect.height/2);
        
        // Debug no console (remover em produção)
        console.log(`Botão movido para: x=${newX.toFixed(0)}, y=${newY.toFixed(0)}`);
        console.log(`Limites: maxX=${maxX.toFixed(0)}, maxY=${maxY.toFixed(0)}`);
    }
    
    // Criar efeito de coração
    function createHeartEffect(x, y) {
        const heart = document.createElement('div');
        heart.innerHTML = '❤';
        heart.style.position = 'absolute';
        heart.style.left = x + 'px';
        heart.style.top = y + 'px';
        heart.style.fontSize = '20px';
        heart.style.opacity = '0.8';
        heart.style.zIndex = '99';
        heart.style.pointerEvents = 'none';
        heart.style.animation = `heartFloat 1s ease-out forwards`;
        heart.style.transform = 'translate(-50%, -50%)';
        
        const buttonsContainer = document.querySelector('.buttons-container');
        if (buttonsContainer) {
            buttonsContainer.appendChild(heart);
        }
        
        // Remover após animação
        setTimeout(() => {
            if (heart.parentNode) {
                heart.remove();
            }
        }, 1000);
    }
    
    // Adicionar animação de coração flutuante
    if (!document.querySelector('#heartFloatAnimation')) {
        const heartStyle = document.createElement('style');
        heartStyle.id = 'heartFloatAnimation';
        heartStyle.textContent = `
            @keyframes heartFloat {
                0% {
                    transform: translate(-50%, -50%) scale(1);
                    opacity: 0.8;
                }
                100% {
                    transform: translate(-50%, -100px) scale(0.5);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(heartStyle);
    }
    
    // EVENTOS - CORRIGIDOS
    
    // Evento mouseover com debounce (evitar múltiplos movimentos rápidos)
    let mouseoverTimeout;
    btnNo.addEventListener('mouseover', function(e) {
        clearTimeout(mouseoverTimeout);
        mouseoverTimeout = setTimeout(() => {
            moveNoButton(e);
        }, 50); // Pequeno delay para evitar movimento excessivo
    });
    
    // Evento click
    btnNo.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        moveNoButton(e);
    });
    
    // Evento touchstart para dispositivos móveis
    btnNo.addEventListener('touchstart', function(e) {
        e.preventDefault();
        e.stopPropagation();
        moveNoButton(e);
    });
    
    // Prevenir arrastar acidental
    btnNo.addEventListener('dragstart', function(e) {
        e.preventDefault();
    });
    
    // Resetar posição se o mouse sair da área do container
    const buttonsContainer = document.querySelector('.buttons-container');
    if (buttonsContainer) {
        buttonsContainer.addEventListener('mouseleave', function() {
            // Pequeno delay antes de resetar
            setTimeout(() => {
                if (btnNoPosition && attempts < maxAttempts) {
                    resetButtonPosition();
                }
            }, 1000);
        });
    }
    
    // Garantir que o botão não fique fora da tela ao redimensionar
    window.addEventListener('resize', function() {
        if (btnNoPosition && attempts < maxAttempts) {
            resetButtonPosition();
        }
    });
    
    // Efeito no botão SIM
    const btnYes = document.querySelector('.btn-yes');
    if (btnYes) {
        btnYes.addEventListener('mouseover', function() {
            this.style.transform = 'translateY(-3px) rotate(2deg)';
        });
        
        btnYes.addEventListener('mouseout', function() {
            this.style.transform = 'translateY(0) rotate(0deg)';
        });
        
        btnYes.addEventListener('mousedown', function() {
            this.style.transform = 'translateY(-1px) scale(0.98)';
        });
        
        btnYes.addEventListener('mouseup', function() {
            this.style.transform = 'translateY(-3px)';
        });
    }
    
    // DEBUG: Adicionar borda ao container para visualizar limites
    if (buttonsContainer) {
        buttonsContainer.style.position = 'relative';
        buttonsContainer.style.minHeight = '120px';
        buttonsContainer.style.overflow = 'hidden'; // IMPORTANTE: conter o botão
    }
    
    console.log('Script carregado - Botão NÃO corrigido!');
});