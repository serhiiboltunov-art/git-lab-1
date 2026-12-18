console.log("================================");
console.log("       ГРА: БИТВА З МОНСТРОМ");
console.log("================================\n");

// Створюємо об'єкт гравця
const player = {
name: "Капітан Щит",
health: 100,
maxHealth: 100,
attack: 20,
costume: "Синій костюм із зіркою та щитом"
};

// Створюємо об'єкт монстра
const monster = {
name: "Циклоп",
health: 80,
attack: 15
};

// Масив інвентаря гравця
const inventory = [
"Меч",
"Щит",
"Зілля здоров'я"
];

// Виведення початкового стану гри
function showStatus() {
console.log("\n---------- СТАН БИТВИ ----------");
console.log("Герой:", player.name);
console.log("Здоров'я героя:", player.health, "HP");
console.log("Монстр:", monster.name);
console.log("Здоров'я монстра:", monster.health, "HP");

console.log("Інвентар героя:");
for (const item of inventory) {
    console.log("- " + item);
}
console.log("--------------------------------");
}

// Функція атаки героя
function attack() {
console.log("\n" + player.name + " атакує " + monster.name + "!");

monster.health = Math.max(0, monster.health - player.attack);

console.log("Здоров'я Циклопа:", monster.health, "HP");
}

// Функція атаки монстра
function monsterAttack() {
if (monster.health > 0 && player.health > 0) {
let damage = monster.attack;

    // Щит зменшує отриману шкоду
    if (inventory.includes("Щит")) {
        damage -= 3;
        console.log("Щит героя блокує частину удару!");
    }

    player.health = Math.max(0, player.health - damage);

    console.log("Циклоп атакує героя!");
    console.log("Здоров'я героя:", player.health, "HP");
}
}

// Функція використання предметів
function useItem(itemName) {
if (player.health <= 70 && player.health > 0) {
const itemIndex = inventory.indexOf(itemName);

    if (itemIndex !== -1) {
        switch (itemName) {
            case "Зілля здоров'я":
                player.health = Math.min(
                    player.maxHealth,
                    player.health + 25
                );

                inventory.splice(itemIndex, 1);

                console.log("\nГерой використав зілля здоров'я!");
                console.log("Здоров'я героя:", player.health, "HP");
                break;

            default:
                console.log("Цей предмет не можна використати.");
        }
    }
}
}

// Початок гри
console.log("Герой:", player.name);
console.log("Костюм:", player.costume);
console.log("Здоров'я:", player.health, "HP");
console.log("\nМонстр:", monster.name);
console.log("Здоров'я:", monster.health, "HP");

showStatus();

// Організація битви за допомогою циклу
let round = 1;

while (player.health > 0 && monster.health > 0) {
console.log("\n========== РАУНД " + round + " ==========");

attack();

if (monster.health > 0) {
    monsterAttack();
    useItem("Зілля здоров'я");
}

round++;

showStatus();
}

// Визначення переможця
console.log("\n========== КІНЕЦЬ БИТВИ ==========");

if (player.health > 0 && monster.health <= 0) {
console.log("🏆 ПЕРЕМОГА!");
console.log(player.name + " переміг Циклопа!");
} else if (monster.health > 0 && player.health <= 0) {
console.log("ПОРАЗКА!");
console.log(monster.name + " переміг героя!");
} else {
console.log("НІЧИЯ!");
}

console.log("\nДякуємо за гру!");