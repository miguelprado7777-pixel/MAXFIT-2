let currentUser = null;
let exerciciosTreinoAtual = [];

const exerciciosDB = [
    { id: 1, nome: "Supino Reto", categoria: "peito", calorias: 8 },
    { id: 2, nome: "Supino Inclinado", categoria: "peito", calorias: 7 },
    { id: 3, nome: "Crucifixo", categoria: "peito", calorias: 6 },
    { id: 4, nome: "Flexões", categoria: "peito", calorias: 7 },
    { id: 5, nome: "Barra Fixa", categoria: "costas", calorias: 8 },
    { id: 6, nome: "Remada Curvada", categoria: "costas", calorias: 7 },
    { id: 7, nome: "Pulldown", categoria: "costas", calorias: 6 },
    { id: 8, nome: "Remada Sentado", categoria: "costas", calorias: 6 },
    { id: 9, nome: "Agachamento", categoria: "pernas", calorias: 10 },
    { id: 10, nome: "Leg Press", categoria: "pernas", calorias: 9 },
    { id: 11, nome: "Cadeira Extensora", categoria: "pernas", calorias: 6 },
    { id: 12, nome: "Cadeira Flexora", categoria: "pernas", calorias: 6 },
    { id: 13, nome: "Levantamento Terra", categoria: "pernas", calorias: 10 },
    { id: 14, nome: "Desenvolvimento", categoria: "ombros", calorias: 7 },
    { id: 15, nome: "Elevação Lateral", categoria: "ombros", calorias: 5 },
    { id: 16, nome: "Elevação Frontal", categoria: "ombros", calorias: 5 },
    { id: 17, nome: "Rosca Direta", categoria: "bracos", calorias: 5 },
    { id: 18, nome: "Rosca Martelo", categoria: "bracos", calorias: 5 },
    { id: 19, nome: "Tríceps Testa", categoria: "bracos", calorias: 5 },
    { id: 20, nome: "Tríceps Corda", categoria: "bracos", calorias: 5 },
    { id: 21, nome: "Abdominal", categoria: "abdomen", calorias: 6 },
    { id: 22, nome: "Prancha", categoria: "abdomen", calorias: 5 },
    { id: 23, nome: "Abdominal Bicicleta", categoria: "abdomen", calorias: 7 },
    { id: 24, nome: "Corrida", categoria: "cardio", calorias: 12 },
    { id: 25, nome: "Bicicleta", categoria: "cardio", calorias: 10 },
    { id: 26, nome: "Elíptico", categoria: "cardio", calorias: 9 },
    { id: 27, nome: "Pular Corda", categoria: "cardio", calorias: 13 }
];

const planosDB = [
    {
        id: 1,
        nome: "Iniciante - Corpo Completo",
        descricao: "3x por semana, ideal para começar",
        exercicios: [
            { id: 9, series: 3, reps: 12 },
            { id: 1, series: 3, reps: 12 },
            { id: 5, series: 3, reps: 8 },
            { id: 14, series: 3, reps: 10 },
            { id: 17, series: 3, reps: 12 },
            { id: 19, series: 3, reps: 12 }
        ]
    },
    {
        id: 2,
        nome: "Intermediário - Upper/Lower",
        descricao: "4x por semana, treino dividido",
        exercicios: [
            { id: 1, series: 4, reps: 10 },
            { id: 2, series: 3, reps: 12 },
            { id: 6, series: 4, reps: 10 },
            { id: 14, series: 3, reps: 12 }
        ]
    },
    {
        id: 3,
        nome: "Avançado - Push/Pull/Legs",
        descricao: "6x por semana, máximo rendimento",
        exercicios: [
            { id: 1, series: 4, reps: 8 },
            { id: 2, series: 4, reps: 10 },
            { id: 3, series: 3, reps: 12 },
            { id: 14, series: 4, reps: 10 }
        ]
    },
    {
        id: 4,
        nome: "Perda de Peso - Cardio + Força",
        descricao: "5x por semana, queima de gordura",
        exercicios: [
            { id: 24, series: 1, reps: 20 },
            { id: 9, series: 3, reps: 15 },
            { id: 4, series: 3, reps: 15 },
            { id: 21, series: 3, reps: 20 }
        ]
    }
];

function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.add('hidden');
    });
    document.getElementById(pageId).classList.remove('hidden');
    
    if (pageId === 'dashboardPage') {
        loadDashboard();
    } else if (pageId === 'exerciciosPage') {
        loadExercicios();
    } else if (pageId === 'treinosPage') {
        loadTreinos();
    } else if (pageId === 'planosPage') {
        loadPlanos();
    } else if (pageId === 'historicoPage') {
        loadHistorico();
    } else if (pageId === 'calculadorasPage') {
        loadCalculadoras();
    } else if (pageId === 'perfilPage') {
        loadPerfil();
    } else if (pageId === 'definicoesPage') {
        loadDefinicoes();
    } else if (pageId === 'localizacaoPage') {
        loadMapa();
    } else if (pageId === 'novoTreinoPage') {
        document.getElementById('treinoData').valueAsDate = new Date();
        exerciciosTreinoAtual = [];
    }
}

function togglePasswordVisibility(inputId) {
    const input = document.getElementById(inputId);
    const icon = inputId === 'loginPassword' ? document.getElementById('toggleLoginPass') : document.getElementById('toggleRegPass');
    
    if (input.type === "password") {
        input.type = "text";
        icon.textContent = "🔒";
    } else {
        input.type = "password";
        icon.textContent = "👁️";
    }
}

function calcularIdade(dataNascimento) {
    const hoje = new Date();
    const nascimento = new Date(dataNascimento);
    let idade = hoje.getFullYear() - nascimento.getFullYear();
    const mes = hoje.getMonth() - nascimento.getMonth();
    
    if (mes < 0 || (mes === 0 && hoje.getDate() < nascimento.getDate())) {
        idade--;
    }
    
    return idade;
}

function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

function register() {
    const nome = document.getElementById("regNome").value.trim();
    const email = document.getElementById("regEmail").value.trim().toLowerCase();
    const password = document.getElementById("regPassword").value;
    const dataNascimento = document.getElementById("regDataNascimento").value;
    const peso = parseFloat(document.getElementById("regPeso").value);
    const altura = parseInt(document.getElementById("regAltura").value);
    const sexo = document.getElementById("regSexo").value;
    const nivel = document.getElementById("regNivel").value;
    
    if (!nome || !email || !password || !dataNascimento || !peso || !altura) {
        alert("Preencha todos os campos");
        return;
    }
    
    if (!validarEmail(email)) {
        alert("Por favor, insira um email válido");
        return;
    }
    
    if (password.length < 6) {
        alert("A palavra-passe deve ter pelo menos 6 caracteres");
        return;
    }
    
    const idade = calcularIdade(dataNascimento);
    
    if (idade < 13) {
        alert("Você deve ter pelo menos 13 anos para se registrar");
        return;
    }
    
    const users = JSON.parse(localStorage.getItem("users")) || [];
    
    if (users.find(u => u.email.toLowerCase() === email)) {
        alert("Este email já existe");
        return;
    }
    
    const user = {
        nome,
        email: email.toLowerCase(),
        password,
        dataNascimento,
        idade,
        peso,
        altura,
        sexo,
        nivel,
        dataCriacao: new Date().toISOString(),
        treinos: [],
        objetivos: {
            tipo: "manter",
            pesoAlvo: peso
        }
    };
    
    users.push(user);
    localStorage.setItem("users", JSON.stringify(users));
    
    console.log("Conta criada:", { email: user.email, senha: user.password });
    
    alert(`Conta criada com sucesso!\n\nEmail: ${email}\nSenha guardada com ${password.length} caracteres\n\nPode agora fazer login.`);
    showPage('loginPage');
    
    document.getElementById("regNome").value = "";
    document.getElementById("regEmail").value = "";
    document.getElementById("regPassword").value = "";
    document.getElementById("regDataNascimento").value = "";
    document.getElementById("regPeso").value = "";
    document.getElementById("regAltura").value = "";
}

function login() {
    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;
    
    console.log("Tentando login com email:", email);
    
    if (!email || !password) {
        alert("Preencha todos os campos");
        return;
    }
    
    if (!validarEmail(email)) {
        alert("Por favor, insira um email válido");
        return;
    }
    
    const users = JSON.parse(localStorage.getItem("users")) || [];
    console.log("Total de utilizadores:", users.length);
    
    const user = users.find(u => u.email.toLowerCase() === email);
    
    if (!user) {
        alert("Email não encontrado. Por favor, crie uma conta primeiro.");
        console.log("Emails disponíveis:", users.map(u => u.email));
        return;
    }
    
    console.log("Utilizador encontrado:", user.nome);
    console.log("Senha guardada:", user.password);
    console.log("Senha digitada:", password);
    console.log("Senhas são iguais?", user.password === password);
    
    if (user.password !== password) {
        alert(`Palavra-passe incorreta.\n\nDica: Verifique se digitou corretamente.\nSenha tem ${user.password.length} caracteres.`);
        return;
    }
    
    currentUser = user;
    
    document.getElementById("loginEmail").value = "";
    document.getElementById("loginPassword").value = "";
    
    alert(`Bem-vindo de volta, ${currentUser.nome}!`);
    showPage('dashboardPage');
}

function logout() {
    currentUser = null;
    document.getElementById("loginEmail").value = "";
    document.getElementById("loginPassword").value = "";
    showPage('welcomePage');
}

function loadDashboard() {
    if (!currentUser) return;
    
    document.getElementById("userName").textContent = `Olá, ${currentUser.nome.split(' ')[0]}!`;
    document.getElementById("statPeso").textContent = `${currentUser.peso} kg`;
    
    const imc = calcularIMC(currentUser.peso, currentUser.altura);
    document.getElementById("statIMC").textContent = imc.toFixed(1);
    
    const totalTreinos = currentUser.treinos ? currentUser.treinos.length : 0;
    document.getElementById("statTreinos").textContent = totalTreinos;
    
    let totalCalorias = 0;
    if (currentUser.treinos) {
        currentUser.treinos.forEach(treino => {
            totalCalorias += treino.calorias || 0;
        });
    }
    document.getElementById("statCalorias").textContent = totalCalorias;
}

function loadExercicios() {
    const container = document.getElementById("exerciciosList");
    const categoria = document.getElementById("filterCategoria").value;
    
    let exercicios = exerciciosDB;
    if (categoria !== "todos") {
        exercicios = exerciciosDB.filter(e => e.categoria === categoria);
    }
    
    container.innerHTML = exercicios.map(ex => `
        <div class="item-card">
            <h3>${ex.nome}</h3>
            <p>Categoria: ${ex.categoria.charAt(0).toUpperCase() + ex.categoria.slice(1)}</p>
            <p>Calorias: ~${ex.calorias} kcal/min</p>
        </div>
    `).join('');
}

function filterExercicios() {
    loadExercicios();
}

function loadTreinos() {
    const container = document.getElementById("treinosList");
    
    if (!currentUser.treinos || currentUser.treinos.length === 0) {
        container.innerHTML = '<p style="text-align:center;color:#666;">Nenhum treino registado ainda.</p>';
        return;
    }
    
    container.innerHTML = currentUser.treinos.map((treino, index) => `
        <div class="item-card">
            <h3>${treino.nome}</h3>
            <p>Data: ${new Date(treino.data).toLocaleDateString('pt-PT')}</p>
            <p>Duração: ${treino.duracao} min</p>
            <p>Exercícios: ${treino.exercicios.length}</p>
            <p>Calorias: ${treino.calorias} kcal</p>
            <button class="btn-danger" onclick="deletarTreino(${index})">Excluir</button>
        </div>
    `).join('');
}

function adicionarExercicioAoTreino() {
    const exercicioHTML = `
        <div class="exercicio-item">
            <select class="exercicio-select">
                ${exerciciosDB.map(ex => `<option value="${ex.id}">${ex.nome}</option>`).join('')}
            </select>
            <input type="number" placeholder="Séries" min="1" value="3" class="exercicio-series">
            <input type="number" placeholder="Reps" min="1" value="12" class="exercicio-reps">
            <button class="btn-small" onclick="this.parentElement.remove()">Remover</button>
        </div>
    `;
    document.getElementById("exerciciosTreino").insertAdjacentHTML('beforeend', exercicioHTML);
}

function salvarTreino() {
    const nome = document.getElementById("treinoNome").value.trim();
    const data = document.getElementById("treinoData").value;
    const duracao = parseInt(document.getElementById("treinoDuracao").value.split(':')[0]) * 60 + 
                    parseInt(document.getElementById("treinoDuracao").value.split(':')[1] || 0);
    
    if (!nome || !data) {
        alert("Preencha nome e data do treino");
        return;
    }
    
    const exerciciosItems = document.querySelectorAll('.exercicio-item');
    const exercicios = [];
    
    exerciciosItems.forEach(item => {
        const id = parseInt(item.querySelector('.exercicio-select').value);
        const series = parseInt(item.querySelector('.exercicio-series').value);
        const reps = parseInt(item.querySelector('.exercicio-reps').value);
        exercicios.push({ id, series, reps });
    });
    
    if (exercicios.length === 0) {
        alert("Adicione pelo menos um exercício");
        return;
    }
    
    let totalCalorias = 0;
    exercicios.forEach(ex => {
        const exercicio = exerciciosDB.find(e => e.id === ex.id);
        totalCalorias += exercicio.calorias * ex.series * (ex.reps / 10);
    });
    
    const treino = {
        nome,
        data,
        duracao: duracao || 60,
        exercicios,
        calorias: Math.round(totalCalorias)
    };
    
    if (!currentUser.treinos) {
        currentUser.treinos = [];
    }
    currentUser.treinos.push(treino);
    
    salvarUsuario();
    
    document.getElementById("treinoNome").value = "";
    document.getElementById("treinoDuracao").value = "";
    document.getElementById("exerciciosTreino").innerHTML = "";
    
    alert("Treino salvo com sucesso!");
    showPage('treinosPage');
}

function deletarTreino(index) {
    if (confirm("Deseja realmente excluir este treino?")) {
        currentUser.treinos.splice(index, 1);
        salvarUsuario();
        loadTreinos();
        alert("Treino excluído");
    }
}

function loadPlanos() {
    const container = document.getElementById("planosList");
    
    container.innerHTML = planosDB.map(plano => {
        const exerciciosNomes = plano.exercicios.map(ex => {
            const exercicio = exerciciosDB.find(e => e.id === ex.id);
            return `${exercicio.nome} (${ex.series}x${ex.reps})`;
        }).join(', ');
        
        return `
            <div class="item-card">
                <h3>${plano.nome}</h3>
                <p>${plano.descricao}</p>
                <p style="font-size:12px;margin-top:10px;"><strong>Exercícios:</strong> ${exerciciosNomes}</p>
                <button onclick="aplicarPlano(${plano.id})">Usar este Plano</button>
            </div>
        `;
    }).join('');
}

function aplicarPlano(planoId) {
    const plano = planosDB.find(p => p.id === planoId);
    
    showPage('novoTreinoPage');
    document.getElementById("treinoNome").value = plano.nome;
    document.getElementById("treinoData").valueAsDate = new Date();
    document.getElementById("exerciciosTreino").innerHTML = "";
    
    plano.exercicios.forEach(ex => {
        const exercicio = exerciciosDB.find(e => e.id === ex.id);
        const exercicioHTML = `
            <div class="exercicio-item">
                <select class="exercicio-select">
                    ${exerciciosDB.map(e => `<option value="${e.id}" ${e.id === ex.id ? 'selected' : ''}>${e.nome}</option>`).join('')}
                </select>
                <input type="number" placeholder="Séries" min="1" value="${ex.series}" class="exercicio-series">
                <input type="number" placeholder="Reps" min="1" value="${ex.reps}" class="exercicio-reps">
                <button class="btn-small" onclick="this.parentElement.remove()">Remover</button>
            </div>
        `;
        document.getElementById("exerciciosTreino").insertAdjacentHTML('beforeend', exercicioHTML);
    });
}

function loadHistorico() {
    if (!currentUser.treinos || currentUser.treinos.length === 0) {
        document.getElementById("historicoList").innerHTML = '<p style="text-align:center;color:#666;">Nenhum treino no histórico.</p>';
        return;
    }
    
    const hoje = new Date();
    const mesAtual = hoje.getMonth();
    const anoAtual = hoje.getFullYear();
    
    const treinosMes = currentUser.treinos.filter(t => {
        const dataTreino = new Date(t.data);
        return dataTreino.getMonth() === mesAtual && dataTreino.getFullYear() === anoAtual;
    });
    
    document.getElementById("totalTreinosMes").textContent = treinosMes.length;
    
    const totalCalorias = treinosMes.reduce((sum, t) => sum + (t.calorias || 0), 0);
    document.getElementById("totalCaloriasMes").textContent = totalCalorias;
    
    const totalTempo = treinosMes.reduce((sum, t) => sum + (t.duracao || 0), 0);
    document.getElementById("totalTempoMes").textContent = totalTempo;
    
    const container = document.getElementById("historicoList");
    container.innerHTML = currentUser.treinos.slice().reverse().map(treino => {
        const exerciciosNomes = treino.exercicios.map(ex => {
            const exercicio = exerciciosDB.find(e => e.id === ex.id);
            return exercicio ? exercicio.nome : 'Desconhecido';
        }).join(', ');
        
        return `
            <div class="item-card">
                <h3>${treino.nome}</h3>
                <p>Data: ${new Date(treino.data).toLocaleDateString('pt-PT')}</p>
                <p>Duração: ${treino.duracao} min</p>
                <p>Calorias: ${treino.calorias} kcal</p>
                <p style="font-size:12px;"><strong>Exercícios:</strong> ${exerciciosNomes}</p>
            </div>
        `;
    }).join('');
    
    drawProgressChart();
}

function drawProgressChart() {
    const canvas = document.getElementById("progressChart");
    const ctx = canvas.getContext("2d");
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    if (!currentUser.treinos || currentUser.treinos.length === 0) {
        ctx.fillStyle = "#666";
        ctx.font = "16px Arial";
        ctx.textAlign = "center";
        ctx.fillText("Sem dados suficientes", canvas.width / 2, canvas.height / 2);
        return;
    }
    
    const ultimos7Treinos = currentUser.treinos.slice(-7);
    const maxCalorias = Math.max(...ultimos7Treinos.map(t => t.calorias || 0));
    
    const barWidth = canvas.width / ultimos7Treinos.length - 10;
    
    ultimos7Treinos.forEach((treino, index) => {
        const barHeight = (treino.calorias / maxCalorias) * (canvas.height - 40);
        const x = index * (barWidth + 10) + 5;
        const y = canvas.height - barHeight - 20;
        
        ctx.fillStyle = "#4f46e5";
        ctx.fillRect(x, y, barWidth, barHeight);
        
        ctx.fillStyle = "#000";
        ctx.font = "10px Arial";
        ctx.textAlign = "center";
        ctx.fillText(treino.calorias, x + barWidth / 2, y - 5);
    });
}

function loadCalculadoras() {
    const imc = calcularIMC(currentUser.peso, currentUser.altura);
    document.getElementById("calcIMC").textContent = imc.toFixed(1);
    
    let status = "";
    if (imc < 18.5) status = "Abaixo do peso";
    else if (imc < 25) status = "Peso normal";
    else if (imc < 30) status = "Sobrepeso";
    else status = "Obesidade";
    document.getElementById("calcIMCStatus").textContent = status;
    
    const tmb = calcularTMB(currentUser.peso, currentUser.altura, currentUser.idade, currentUser.sexo);
    document.getElementById("calcTMB").textContent = Math.round(tmb);
    
    const fatorAtividade = {
        sedentario: 1.2,
        leve: 1.375,
        moderado: 1.55,
        intenso: 1.725,
        extremo: 1.9
    };
    
    const calManutencao = tmb * fatorAtividade[currentUser.nivel];
    document.getElementById("calcCalManu").textContent = Math.round(calManutencao);
    document.getElementById("calcCalPerda").textContent = Math.round(calManutencao - 500);
    document.getElementById("calcCalGanho").textContent = Math.round(calManutencao + 500);
    
    const alturaM = currentUser.altura / 100;
    const pesoMin = 18.5 * alturaM * alturaM;
    const pesoMax = 24.9 * alturaM * alturaM;
    document.getElementById("calcPesoIdeal").textContent = `${pesoMin.toFixed(1)} - ${pesoMax.toFixed(1)}`;
}

function calcularIMC(peso, altura) {
    const alturaM = altura / 100;
    return peso / (alturaM * alturaM);
}

function calcularTMB(peso, altura, idade, sexo) {
    if (sexo === "M") {
        return 88.362 + (13.397 * peso) + (4.799 * altura) - (5.677 * idade);
    } else {
        return 447.593 + (9.247 * peso) + (3.098 * altura) - (4.330 * idade);
    }
}

function loadPerfil() {
    document.getElementById("perfilNome").textContent = currentUser.nome;
    document.getElementById("perfilEmail").textContent = currentUser.email;
    
    if (currentUser.dataNascimento) {
        currentUser.idade = calcularIdade(currentUser.dataNascimento);
        const dataNasc = new Date(currentUser.dataNascimento).toLocaleDateString('pt-PT');
        document.getElementById("perfilIdade").textContent = `${currentUser.idade} anos (${dataNasc})`;
    } else {
        document.getElementById("perfilIdade").textContent = currentUser.idade + " anos";
    }
    
    document.getElementById("perfilSexo").textContent = currentUser.sexo === "M" ? "Masculino" : "Feminino";
    
    document.getElementById("perfilPeso").value = currentUser.peso;
    document.getElementById("perfilAltura").value = currentUser.altura;
    document.getElementById("perfilNivel").value = currentUser.nivel;
    
    if (currentUser.objetivos) {
        document.getElementById("perfilObjetivo").value = currentUser.objetivos.tipo || "manter";
        document.getElementById("perfilPesoAlvo").value = currentUser.objetivos.pesoAlvo || currentUser.peso;
    }
}

function atualizarPerfil() {
    currentUser.peso = parseFloat(document.getElementById("perfilPeso").value);
    currentUser.altura = parseInt(document.getElementById("perfilAltura").value);
    currentUser.nivel = document.getElementById("perfilNivel").value;
    
    if (currentUser.dataNascimento) {
        currentUser.idade = calcularIdade(currentUser.dataNascimento);
    }
    
    salvarUsuario();
    alert("Perfil atualizado com sucesso!");
    loadDashboard();
}

function atualizarObjetivos() {
    if (!currentUser.objetivos) {
        currentUser.objetivos = {};
    }
    
    currentUser.objetivos.tipo = document.getElementById("perfilObjetivo").value;
    currentUser.objetivos.pesoAlvo = parseFloat(document.getElementById("perfilPesoAlvo").value);
    
    salvarUsuario();
    alert("Objetivos salvos com sucesso!");
}

function salvarUsuario() {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const index = users.findIndex(u => u.email === currentUser.email);
    
    if (index !== -1) {
        users[index] = currentUser;
        localStorage.setItem("users", JSON.stringify(users));
    }
}

function loadDefinicoes() {
    const settings = JSON.parse(localStorage.getItem("settings")) || {};
    
    document.getElementById("settingNotif").checked = settings.notifications !== false;
    document.getElementById("settingDarkMode").checked = settings.darkMode === true;
    document.getElementById("settingSounds").checked = settings.sounds !== false;
    document.getElementById("settingWeightUnit").value = settings.weightUnit || "kg";
    document.getElementById("settingHeightUnit").value = settings.heightUnit || "cm";
    document.getElementById("settingReminderTime").value = settings.reminderTime || "08:00";
    document.getElementById("settingDailyReminder").checked = settings.dailyReminder !== false;
    document.getElementById("settingWeeklyGoal").value = settings.weeklyGoal || 3;
    document.getElementById("settingCalorieGoal").value = settings.calorieGoal || 1500;
}

function saveSettings() {
    const settings = {
        notifications: document.getElementById("settingNotif").checked,
        darkMode: document.getElementById("settingDarkMode").checked,
        sounds: document.getElementById("settingSounds").checked,
        weightUnit: document.getElementById("settingWeightUnit").value,
        heightUnit: document.getElementById("settingHeightUnit").value,
        reminderTime: document.getElementById("settingReminderTime").value,
        dailyReminder: document.getElementById("settingDailyReminder").checked,
        weeklyGoal: parseInt(document.getElementById("settingWeeklyGoal").value),
        calorieGoal: parseInt(document.getElementById("settingCalorieGoal").value)
    };
    
    localStorage.setItem("settings", JSON.stringify(settings));
    
    const messages = [];
    if (settings.notifications) messages.push("✅ Notificações ativadas");
    if (settings.sounds) messages.push("🔊 Sons ativados");
    if (settings.dailyReminder) messages.push(`⏰ Lembrete às ${settings.reminderTime}`);
    messages.push(`🎯 Meta: ${settings.weeklyGoal} treinos/semana`);
    
    alert("Definições guardadas!\n\n" + messages.join("\n"));
}

function toggleDarkMode() {
    const darkMode = document.getElementById("settingDarkMode").checked;
    
    if (darkMode) {
        document.body.style.background = "linear-gradient(135deg, #2c3e50 0%, #34495e 100%)";
        alert("Modo escuro ativado!");
    } else {
        document.body.style.background = "linear-gradient(135deg, #667eea 0%, #764ba2 100%)";
        alert("Modo claro ativado!");
    }
    
    saveSettings();
}

function exportData() {
    if (!currentUser) {
        alert("Nenhum utilizador conectado");
        return;
    }
    
    const dataStr = JSON.stringify(currentUser, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `maxfit_dados_${currentUser.nome.replace(/\s+/g, '_')}.json`;
    link.click();
    
    alert("Dados exportados com sucesso!");
}

function clearData() {
    if (confirm("Tem certeza que deseja limpar TODOS os dados? Esta ação não pode ser desfeita!")) {
        if (confirm("Última confirmação: Todos os seus treinos, registos e configurações serão perdidos permanentemente!")) {
            localStorage.removeItem("users");
            localStorage.removeItem("settings");
            currentUser = null;
            alert("Todos os dados foram removidos");
            showPage('welcomePage');
        }
    }
}

function verContasRegistadas() {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    
    if (users.length === 0) {
        alert("Nenhuma conta registada ainda.\n\nCrie uma conta para começar!");
        return;
    }
    
    let mensagem = `📋 CONTAS REGISTADAS (${users.length}):\n\n`;
    
    users.forEach((user, index) => {
        mensagem += `${index + 1}. ${user.nome}\n`;
        mensagem += `   Email: ${user.email}\n`;
        mensagem += `   Senha: ${user.password}\n`;
        mensagem += `   Criada: ${new Date(user.dataCriacao).toLocaleDateString('pt-PT')}\n\n`;
    });
    
    alert(mensagem);
    console.log("Contas registadas:", users);
}

function limparTodasContas() {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    
    if (users.length === 0) {
        alert("Não há contas para limpar.");
        return;
    }
    
    if (confirm(`Tem certeza que deseja limpar TODAS as ${users.length} conta(s) registada(s)?`)) {
        localStorage.removeItem("users");
        localStorage.setItem("users", JSON.stringify([]));
        currentUser = null;
        alert("Todas as contas foram removidas!");
        console.log("Contas limpas");
    }
}

function loadMapa() {
    console.log("Mapa carregado");
}

function changeMapLocation() {
    const location = document.getElementById("mapLocation").value;
    const [lat, lng] = location.split(',');
    
    const mapFrame = document.getElementById("googleMap");
    
    const newUrl = `https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d50000!2d${lng}!3d${lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1spt-PT!2spt`;
    
    mapFrame.src = newUrl;
    
    const locationNames = {
        "38.7223,-9.1393": "Lisboa",
        "41.1579,-8.6291": "Porto",
        "40.6412,-8.6535": "Aveiro",
        "40.4168,-3.7038": "Madrid",
        "41.3851,2.1734": "Barcelona"
    };
    
    const cityName = locationNames[location] || "Localização";
    console.log(`Mapa alterado para: ${cityName}`);
    
    alert(`📍 Mapa atualizado para ${cityName}!`);
}

if (localStorage.getItem("users") === null) {
    localStorage.setItem("users", JSON.stringify([]));
}

if (localStorage.getItem("settings") === null) {
    localStorage.setItem("settings", JSON.stringify({
        notifications: true,
        darkMode: false,
        sounds: true,
        weightUnit: "kg",
        heightUnit: "cm",
        reminderTime: "08:00",
        dailyReminder: true,
        weeklyGoal: 3,
        calorieGoal: 1500
    }));
}
