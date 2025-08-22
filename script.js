// Variáveis globais do jogo
        let currentLevel = 1;
        let playerPos = { x: 1, y: 1 };
        let moves = 0;
        let keys = 0;
        let coins = 0;
        let gameState = {};
        let totalScore = 0;
        let playerHealth = 3; // Vida inicial do jogador
        const maxHealth = 3; // Vida máxima

        // Definição dos níveis do labirinto
        const levels = [
            // Nível 1 - Torre dos Novatos
            [
                [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
                [1,2,0,0,0,1,0,0,0,0,0,1,0,3,1],
                [1,0,1,1,0,1,0,1,1,1,0,1,0,1,1],
                [1,0,1,0,0,0,0,1,0,0,0,0,0,0,1],
                [1,0,0,0,1,1,0,0,0,1,1,1,1,0,1],
                [1,1,1,0,1,0,0,1,0,0,0,0,1,0,1],
                [1,0,0,0,0,0,1,1,1,0,1,0,0,0,1],
                [1,0,1,1,1,0,0,0,0,0,1,0,1,1,1],
                [1,0,0,0,1,0,1,0,1,0,0,0,0,6,1],
                [1,1,1,0,0,0,1,0,1,1,1,0,1,0,1],
                [1,0,0,0,1,0,0,0,0,0,0,0,1,0,1],
                [1,0,1,1,1,1,1,1,0,1,0,1,1,0,1],
                [1,0,0,0,0,0,0,0,0,1,0,0,0,0,1],
                [1,6,1,0,1,0,1,1,0,0,0,1,0,4,1],
                [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
            ],
            
            // Nível 2 - Câmara das Armadilhas
            [
                [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
                [1,2,0,7,0,1,0,7,0,0,0,1,0,3,1],
                [1,0,1,1,0,1,0,1,1,1,0,1,0,1,1],
                [1,0,1,7,0,0,0,1,0,7,0,0,0,0,1],
                [1,0,0,0,1,1,0,0,0,1,1,1,1,0,1],
                [1,1,1,0,1,7,0,1,0,0,0,0,1,0,1],
                [1,0,0,0,0,0,1,1,1,0,1,0,0,0,1],
                [1,0,1,1,1,0,7,0,7,0,1,0,1,1,1],
                [1,0,0,0,1,0,1,0,1,0,0,0,0,6,1],
                [1,1,1,0,0,0,1,7,1,1,1,0,1,0,1],
                [1,0,0,0,1,0,0,0,0,0,0,0,1,0,1],
                [1,0,1,1,1,1,1,1,0,1,0,1,1,0,1],
                [1,0,7,0,0,0,0,0,0,1,0,0,7,0,1],
                [1,6,1,0,1,0,1,1,0,0,0,1,0,4,1],
                [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
            ],
            
            // Nível 3 - Santuário dos Portais
            [
                [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
                [1,2,0,0,0,8,0,0,0,0,0,1,0,3,1],
                [1,0,1,1,0,1,0,1,1,1,0,1,0,1,1],
                [1,0,1,0,0,0,0,1,0,0,0,0,0,0,1],
                [1,0,0,0,1,1,0,0,0,1,1,1,1,0,1],
                [1,1,1,0,1,0,0,1,0,8,0,0,1,0,1],
                [1,0,0,0,0,0,1,1,1,0,1,0,0,0,1],
                [1,0,1,1,1,0,0,0,0,0,1,0,1,1,1],
                [1,0,0,0,1,0,1,0,1,0,0,0,0,6,1],
                [1,1,1,0,0,0,1,0,1,1,1,0,1,8,1],
                [1,0,0,0,1,0,0,0,0,0,0,0,1,0,1],
                [1,0,1,1,1,1,1,1,0,1,0,1,1,0,1],
                [1,0,0,0,0,0,0,0,0,1,0,0,0,0,1],
                [1,6,1,0,1,8,1,1,0,0,0,1,0,4,1],
                [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
            ],
            
            // Nível 4 - Labirinto das Ilusões
            [
                [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
                [1,2,0,9,0,7,0,3,0,9,0,7,0,9,1],
                [1,0,1,0,1,0,1,0,1,0,1,0,1,0,1],
                [1,0,9,0,7,0,9,0,7,0,9,0,7,0,1],
                [1,1,0,1,0,1,0,1,0,1,0,1,0,1,1],
                [1,0,0,9,0,7,0,9,0,7,0,9,0,0,1],
                [1,0,1,0,1,0,1,5,1,0,1,0,1,0,1],
                [1,0,7,0,9,0,7,0,7,0,9,0,7,0,1],
                [1,1,0,1,0,1,0,1,0,1,0,1,0,1,1],
                [1,0,0,9,0,7,0,9,0,7,0,9,0,0,1],
                [1,0,1,0,1,0,1,0,1,0,1,0,1,0,1],
                [1,0,9,0,7,0,9,0,7,0,9,0,7,0,1],
                [1,1,0,1,0,1,0,1,0,1,0,1,0,1,1],
                [1,6,0,8,0,6,0,8,0,6,0,8,0,4,1],
                [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
            ],
            
            // Nível 5 - Fortaleza do Arquimago
            [
                [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
                [1,2,0,7,0,0,0,5,0,0,0,7,0,3,1],
                [1,0,1,1,1,0,1,1,1,0,1,1,1,0,1],
                [1,0,1,9,0,0,0,8,0,0,0,9,1,0,1],
                [1,0,0,0,1,7,1,0,1,7,1,0,0,0,1],
                [1,7,1,0,1,0,0,0,0,0,1,0,1,7,1],
                [1,0,0,0,0,0,1,5,1,0,0,0,0,0,1],
                [1,0,1,8,1,0,1,9,1,0,1,8,1,0,1],
                [1,0,0,0,0,0,1,5,1,0,0,0,0,0,1],
                [1,7,1,0,1,0,0,0,0,0,1,0,1,7,1],
                [1,0,0,0,1,7,1,0,1,7,1,0,0,0,1],
                [1,0,1,9,0,0,0,8,0,0,0,9,1,0,1],
                [1,0,1,1,1,0,1,1,1,0,1,1,1,0,1],
                [1,6,0,7,0,6,0,3,0,6,0,7,0,4,1],
                [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
            ]
        ];

        // Mapeamento dos elementos do jogo
        const gameElements = {
            player: '🧙‍♂️',
            exit: '⭐',
            key: '🔮',
            door: '🛡️',
            coin: '💎',
            trap: '⚡',
            teleport: '🌀',
            mirror: '🪞'
        };

        /**
         * Navegação entre telas
         */
        function showScreen(screenId) {
            document.querySelectorAll('.screen').forEach(screen => {
                screen.classList.remove('active');
            });
            document.getElementById(screenId).classList.add('active');
        }

        function startGame() {
            showScreen('game-screen');
            initGame();
        }

        function showInstructions() {
            showScreen('instructions-screen');
        }

        function showCredits() {
            showMessage('🎮 LABIRINTO DOS MAGOS\n\n✨ Criado com magia e código\n🧙‍♂️ Um jogo de aventura mágica\n\n🎯 Desafie-se através dos 5 níveis!\n💫 Cada nível traz novos mistérios!', 4000);
        }

        function backToMenu() {
            showScreen('menu-screen');
        }

        function restartGame() {
            currentLevel = 1;
            moves = 0;
            keys = 0;
            coins = 0;
            totalScore = 0;
            playerHealth = maxHealth; // Resetar vida
            showScreen('game-screen');
            initGame();
        }

        /**
         * Inicializa o jogo
         */
        function initGame() {
            playerHealth = maxHealth;
            loadLevel(currentLevel);
            updateHealthDisplay(); // Atualizar display inicial
            showMessage('🧙‍♂️ Bem-vindo à Torre dos Magos!\n❤️ Você tem 3 pontos de vida\n⚔️ 5 níveis épicos te aguardam!\n✨ Use as setas ou WASD para mover', 3000);
        }

        /**
         * Carrega um nível específico
         */
        function loadLevel(level) {
            if (level > levels.length) {
                showEndScreen(true);
                return;
            }

            const maze = levels[level - 1];
            gameState = {
                maze: maze.map(row => [...row]),
                teleports: [],
                mirrors: [],
                levelStartTime: Date.now()
            };

            // Encontrar posição inicial do jogador e localizar elementos especiais
            for (let y = 0; y < maze.length; y++) {
                for (let x = 0; x < maze[y].length; x++) {
                    if (maze[y][x] === 2) {
                        playerPos = { x, y };
                        gameState.maze[y][x] = 0;
                    } else if (maze[y][x] === 8) {
                        gameState.teleports.push({ x, y });
                    } else if (maze[y][x] === 9) {
                        gameState.mirrors.push({ x, y });
                    }
                }
            }

            renderMaze();
            updateStats();
            showLevelMessage();
        }

        /**
         * Renderiza o labirinto na tela
         */
        function renderMaze() {
            const gridElement = document.getElementById('grid');
            gridElement.innerHTML = '';

            for (let y = 0; y < gameState.maze.length; y++) {
                for (let x = 0; x < gameState.maze[y].length; x++) {
                    const cell = document.createElement('div');
                    cell.className = 'cell';

                    // Se é a posição do jogador
                    if (x === playerPos.x && y === playerPos.y) {
                        cell.className += ' player';
                        cell.textContent = gameElements.player;
                    } else {
                        // Aplicar estilos baseados no tipo de célula
                        switch (gameState.maze[y][x]) {
                            case 0: 
                                cell.className += ' path'; 
                                break;
                            case 1: 
                                cell.className += ' wall'; 
                                break;
                            case 3: 
                                cell.className += ' key'; 
                                cell.textContent = gameElements.key; 
                                break;
                            case 4: 
                                cell.className += ' exit'; 
                                cell.textContent = gameElements.exit; 
                                break;
                            case 5: 
                                cell.className += ' door'; 
                                cell.textContent = gameElements.door; 
                                break;
                            case 6: 
                                cell.className += ' coin'; 
                                cell.textContent = gameElements.coin; 
                                break;
                            case 7: 
                                cell.className += ' trap'; 
                                cell.textContent = gameElements.trap; 
                                break;
                            case 8: 
                                cell.className += ' teleport'; 
                                cell.textContent = gameElements.teleport; 
                                break;
                            case 9: 
                                cell.className += ' mirror'; 
                                cell.textContent = gameElements.mirror; 
                                break;
                        }
                    }

                    gridElement.appendChild(cell);
                }
            }
        }

        /**
         * Move o jogador em uma direção específica
         */
        function movePlayer(direction) {
            let newX = playerPos.x;
            let newY = playerPos.y;

            // Calcular nova posição baseada na direção
            switch (direction) {
                case 'up': newY--; break;
                case 'down': newY++; break;
                case 'left': newX--; break;
                case 'right': newX++; break;
            }

            // Verificar limites do labirinto
            if (newX < 0 || newX >= gameState.maze[0].length || 
                newY < 0 || newY >= gameState.maze.length) {
                return;
            }

            const targetCell = gameState.maze[newY][newX];

            // Verificar colisão com paredes
            if (targetCell === 1) {
                showMessage('🪨 As pedras antigas bloqueiam seu caminho!', 1000);
                return;
            }

            // Verificar barreiras mágicas (portas)
            if (targetCell === 5) {
                if (keys > 0) {
                    keys--;
                    gameState.maze[newY][newX] = 0;
                    showMessage('🔮 Barreira mágica quebrada com sua chave!', 1500);
                } else {
                    showMessage('🛡️ Esta barreira precisa de uma chave mágica!', 1500);
                    return;
                }
            }

            // Mover jogador para nova posição
            playerPos.x = newX;
            playerPos.y = newY;
            moves++;

            // Processar elementos na nova posição
            const currentCell = gameState.maze[newY][newX];
            processCell(currentCell, newX, newY);

            renderMaze();
            updateStats();
        }

        /**
         * Processa a interação com diferentes tipos de células
         */
        function processCell(cellType, x, y) {
            switch (cellType) {
                case 3: // Chave mágica
                    keys++;
                    gameState.maze[y][x] = 0;
                    showMessage('🔮 Chave mágica obtida!\nAgora você pode quebrar barreiras!', 1500);
                    break;

                case 4: // Portal de saída
                    if (currentLevel < levels.length) {
                        const levelScore = calculateLevelScore();
                        totalScore += levelScore;
                        
                        showMessage(`⭐ Nível ${currentLevel} conquistado!\n🎯 Pontuação: ${levelScore}\n🧙‍♂️ Avançando para o nível ${currentLevel + 1}`, 3000);
                        
                        setTimeout(() => {
                            currentLevel++;
                            resetLevelStats();
                            loadLevel(currentLevel);
                        }, 3000);
                    } else {
                        const finalScore = totalScore + calculateLevelScore();
                        showEndScreen(false, finalScore);
                    }
                    return;

                case 6: // Cristal de mana
                    coins++;
                    gameState.maze[y][x] = 0;
                    showMessage('💎 Cristal de mana coletado!\n✨ Sua magia se fortalece!', 1200);
                    break;

                case 7: // Feitiço armadilha - AGORA CAUSA DANO
                    takeDamage();
                    const penalty = Math.min(currentLevel + 1, 5);
                    moves += penalty;
                    
                    const trapMessages = [
                        '⚡ FEITIÇO ARMADILHA!\n💔 Você perdeu 1 ponto de vida!',
                        '👻 ARMADILHA SOMBRIA!\n💔 Sua essência vital foi drenada!',
                        '🌪️ TURBILHÃO MÁGICO!\n💔 A magia sombria te feriu!'
                    ];
                    
                    const randomMessage = trapMessages[Math.floor(Math.random() * trapMessages.length)];
                    showMessage(randomMessage + `\n(+${penalty} movimentos de penalidade)`, 2500);
                    break;

                case 8: // Teletransporte
                    teleportPlayer();
                    break;

                case 9: // Espelho mágico
                    mirrorEffect();
                    break;
            }
        }

        /**
         * Aplica dano ao jogador
         */
        function takeDamage(damage = 1) {
            if (playerHealth <= 0) return;
            
            playerHealth -= damage;
            updateHealthDisplay();
            
            // Efeito visual de dano
            const hearts = document.querySelectorAll('.heart');
            if (hearts[playerHealth]) {
                hearts[playerHealth].classList.add('damage');
                setTimeout(() => hearts[playerHealth].classList.remove('damage'), 500);
            }
            
            // Verificar game over
            if (playerHealth <= 0) {
                setTimeout(() => {
                    showMessage('💀 GAME OVER!\n🧙‍♂️ O mago sucumbiu às forças sombrias...\n🔄 Reiniciando nível...', 3000);
                    setTimeout(() => {
                        resetLevel();
                        playerHealth = maxHealth;
                        updateHealthDisplay();
                    }, 3000);
                }, 1000);
            }
        }

        /**
         * Cura o jogador
         */
        function healPlayer(amount = 1) {
            if (playerHealth >= maxHealth) return;
            
            playerHealth = Math.min(maxHealth, playerHealth + amount);
            updateHealthDisplay();
            
            // Efeito visual de cura
            const hearts = document.querySelectorAll('.heart');
            hearts[playerHealth - 1].classList.add('damage');
            setTimeout(() => hearts[playerHealth - 1].classList.remove('damage'), 500);
        }

        /**
         * Atualiza a exibição dos corações
         */
        function updateHealthDisplay() {
            for (let i = 1; i <= maxHealth; i++) {
                const heart = document.getElementById(`heart${i}`);
                if (heart) {
                    if (i <= playerHealth) {
                        heart.classList.remove('empty');
                        heart.textContent = '❤️';
                    } else {
                        heart.classList.add('empty');
                        heart.textContent = '💔';
                    }
                }
            }
        }

        /**
         * Executa o teletransporte do jogador
         */
        function teleportPlayer() {
            const availableTeleports = gameState.teleports.filter(tp => 
                tp.x !== playerPos.x || tp.y !== playerPos.y
            );

            if (availableTeleports.length > 0) {
                const randomTeleport = availableTeleports[Math.floor(Math.random() * availableTeleports.length)];
                playerPos.x = randomTeleport.x;
                playerPos.y = randomTeleport.y;
                showMessage('🌀 TELETRANSPORTE ATIVADO!\n✨ Você foi transportado magicamente!', 1500);
                
                setTimeout(() => {
                    renderMaze();
                }, 200);
            }
        }

        /**
         * Executa o efeito do espelho mágico
         */
        function mirrorEffect() {
            const effects = [
                () => {
                    // Duplicar cristais próximos
                    let crystalsAdded = 0;
                    for (let dy = -2; dy <= 2; dy++) {
                        for (let dx = -2; dx <= 2; dx++) {
                            const checkX = playerPos.x + dx;
                            const checkY = playerPos.y + dy;
                            if (checkX >= 0 && checkX < gameState.maze[0].length && 
                                checkY >= 0 && checkY < gameState.maze.length &&
                                gameState.maze[checkY][checkX] === 0 && crystalsAdded < 2) {
                                gameState.maze[checkY][checkX] = 6;
                                crystalsAdded++;
                            }
                        }
                    }
                    showMessage('🪞 ESPELHO DA ABUNDÂNCIA!\n💎 Cristais de mana surgiram ao seu redor!', 2000);
                },
                () => {
                    // Remover armadilhas próximas
                    let trapsRemoved = 0;
                    for (let dy = -2; dy <= 2; dy++) {
                        for (let dx = -2; dx <= 2; dx++) {
                            const checkX = playerPos.x + dx;
                            const checkY = playerPos.y + dy;
                            if (checkX >= 0 && checkX < gameState.maze[0].length && 
                                checkY >= 0 && checkY < gameState.maze.length &&
                                gameState.maze[checkY][checkX] === 7) {
                                gameState.maze[checkY][checkX] = 0;
                                trapsRemoved++;
                            }
                        }
                    }
                    if (trapsRemoved > 0) {
                        showMessage('🪞 ESPELHO DA PROTEÇÃO!\n🛡️ Armadilhas próximas foram desarmadas!', 2000);
                    } else {
                        showMessage('🪞 ESPELHO DA VISÃO!\n👁️ Você vê através das ilusões...', 1500);
                    }
                },
                () => {
                    // Ganhar chave extra
                    keys++;
                    showMessage('🪞 ESPELHO DA SABEDORIA!\n🔮 Uma chave mágica apareceu em suas mãos!', 2000);
                },
                () => {
                    // Curar jogador
                    if (playerHealth < maxHealth) {
                        healPlayer(1);
                        showMessage('🪞 ESPELHO DA VITALIDADE!\n💖 Sua vida foi restaurada!', 2000);
                    } else {
                        // Se já tem vida cheia, dar outro benefício
                        coins += 2;
                        showMessage('🪞 ESPELHO DA FORTUNA!\n💎 Cristais extras apareceram!', 2000);
                    }
                }
            ];
            
            const randomEffect = effects[Math.floor(Math.random() * effects.length)];
            randomEffect();
        }

        /**
         * Atualiza as estatísticas na interface
         */
        function updateStats() {
            document.getElementById('moves').textContent = moves;
            document.getElementById('key-count').textContent = `🔮 ${keys}`;
            document.getElementById('coin-count').textContent = `💎 ${coins}`;
            document.getElementById('level').textContent = currentLevel;
        }

        /**
         * Mostra mensagem para o jogador
         */
        function showMessage(text, duration) {
            const messageElement = document.getElementById('message');
            messageElement.innerHTML = text.replace(/\n/g, '<br>');
            messageElement.style.display = 'block';

            setTimeout(() => {
                messageElement.style.display = 'none';
            }, duration);
        }

        /**
         * Mostra mensagem específica do nível
         */
        function showLevelMessage() {
            const levelMessages = [
                '🏰 Torre dos Novatos\n🧙‍♂️ Aprenda os fundamentos da magia!',
                '⚡ Câmara das Armadilhas\n🔥 Cuidado com os feitiços perigosos!',
                '🌀 Santuário dos Portais\n✨ Domine o poder do teletransporte!',
                '🪞 Labirinto das Ilusões\n🔮 Nada é o que parece... use os espelhos com sabedoria!',
                '🏰 Fortaleza do Arquimago\n⚔️ O desafio final! Combine todos seus poderes!'
            ];
            
            if (currentLevel <= levelMessages.length) {
                setTimeout(() => {
                    showMessage(levelMessages[currentLevel - 1], 2500);
                }, 500);
            }
        }

        /**
         * Reinicia o nível atual
         */
        function resetLevel() {
            resetLevelStats();
            loadLevel(currentLevel);
            showMessage('🔄 Nível reiniciado!\n🧙‍♂️ Tente novamente, jovem mago!', 1500);
        }

        /**
         * Reseta as estatísticas do nível
         */
        function resetLevelStats() {
            moves = 0;
            keys = 0;
            playerHealth = maxHealth; // Resetar vida
            updateHealthDisplay(); // Atualizar display
            // Não resetar coins para manter progresso
        }

        /**
         * Calcula pontuação do nível
         */
        function calculateLevelScore() {
            const baseScore = 1000;
            const levelMultiplier = currentLevel * 200;
            const movesPenalty = Math.max(0, moves - 30) * 5;
            const coinsBonus = coins * 100;
            const keysBonus = keys * 50;
            
            return Math.max(100, baseScore + levelMultiplier - movesPenalty + coinsBonus + keysBonus);
        }

        /**
         * Mostra tela final
         */
        function showEndScreen(gameComplete = false, finalScore = 0) {
            if (gameComplete) {
                document.getElementById('end-title').textContent = '🏆 ARQUIMAGO SUPREMO!';
                showMessage('🎉 PARABÉNS!\n🧙‍♂️ Você dominou todos os segredos da torre!\n⭐ Você é agora um Arquimago Supremo!', 4000);
            } else {
                document.getElementById('end-title').textContent = '🎯 Nível Concluído!';
            }
            
            document.getElementById('end-level').textContent = currentLevel;
            document.getElementById('end-moves').textContent = moves;
            document.getElementById('end-coins').textContent = coins;
            document.getElementById('end-score').textContent = finalScore || calculateLevelScore();
            
            setTimeout(() => {
                showScreen('end-screen');
            }, gameComplete ? 4000 : 1000);
        }

        /**
         * Manipulador de eventos do teclado
         */
        document.addEventListener('keydown', (event) => {
            // Prevenir scroll da página com as setas
            if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'KeyW', 'KeyA', 'KeyS', 'KeyD'].includes(event.code)) {
                event.preventDefault();
            }

            switch (event.code) {
                case 'ArrowUp':
                case 'KeyW':
                    movePlayer('up');
                    break;
                case 'ArrowDown':
                case 'KeyS':
                    movePlayer('down');
                    break;
                case 'ArrowLeft':
                case 'KeyA':
                    movePlayer('left');
                    break;
                case 'ArrowRight':
                case 'KeyD':
                    movePlayer('right');
                    break;
                case 'KeyR':
                    resetLevel();
                    break;
                case 'Escape':
                    backToMenu();
                    break;
            }
        });

        /**
         * Suporte a gestos para dispositivos móveis
         */
        let touchStartX = 0;
        let touchStartY = 0;

        document.addEventListener('touchstart', (event) => {
            touchStartX = event.touches[0].clientX;
            touchStartY = event.touches[0].clientY;
        });

        document.addEventListener('touchend', (event) => {
            if (!touchStartX || !touchStartY) {
                return;
            }

            let touchEndX = event.changedTouches[0].clientX;
            let touchEndY = event.changedTouches[0].clientY;

            let diffX = touchStartX - touchEndX;
            let diffY = touchStartY - touchEndY;

            const minSwipeDistance = 30;

            if (Math.abs(diffX) > Math.abs(diffY)) {
                if (Math.abs(diffX) > minSwipeDistance) {
                    if (diffX > 0) {
                        movePlayer('left');
                    } else {
                        movePlayer('right');
                    }
                }
            } else {
                if (Math.abs(diffY) > minSwipeDistance) {
                    if (diffY > 0) {
                        movePlayer('up');
                    } else {
                        movePlayer('down');
                    }
                }
            }

            touchStartX = 0;
            touchStartY = 0;
        });

        /**
         * Inicialização quando a página carrega
         */
        document.addEventListener('DOMContentLoaded', () => {
            // O jogo inicia no menu
            console.log('🧙‍♂️ Labirinto dos Magos carregado!');
        });