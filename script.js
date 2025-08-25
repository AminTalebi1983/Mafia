const roles = [
    "پدرخوانده","دکتر","شهروند 1","شهروند 2","شهروند 3",
    "شهروند 4","مافیای ساده","کاراگاه","حرفه ای","مافیای ساده","شهروند 5"
];

let players = [];

function addPlayer() {
    const nameInput = document.getElementById("playerName");
    const name = nameInput.value.trim();
    if (name) {
        players.push(name);
        updatePlayerList();
        nameInput.value = "";
    } else alert("لطفاً نام بازیکن را وارد کنید!");
}

function updatePlayerList() {
    const list = document.getElementById("playerList");
    list.innerHTML = "";
    players.forEach(player => {
        const li = document.createElement("li");
        li.textContent = player;
        list.appendChild(li);
    });
}

function assignRoles() {
    const n = players.length;
    if (n === 0) { alert("هیچ بازیکنی وارد نشده!"); return; }
    if (n > roles.length) { alert("تعداد بازیکنان بیشتر از تعداد نقش‌هاست!"); return; }

    let selectedRoles = roles.slice(0,n);
    for (let i = selectedRoles.length-1;i>0;i--){
        const j = Math.floor(Math.random()*(i+1));
        [selectedRoles[i], selectedRoles[j]] = [selectedRoles[j], selectedRoles[i]];
    }

    let result="";
    for (let i=0;i<n;i++){ result += `${players[i]} → ${selectedRoles[i]}\n`; }
    document.getElementById("result").textContent=result;
}

