console.log("==================================");
console.log("       ГРА: БИТВА З МОНСТРОМ");
console.log("==================================\n");

// Батьківський клас Character
class Character {
#health;

constructor(name, health, attackPower) {
    this.name = name;
    this.#health = health;
    this.maxHealth = health;
    this.attackPower = attackPower;
}

// Отримання поточного здоров'я
get health() {
    return this.#health;
}

// Атака іншого персонажа
attack(target) {
    console.log(`${this.name} атакує ${target.name}!`);
    target.takeDamage(this.attackPower);
}

// Отримання пошкодження
takeDamage(damage) {
    this.#health = Math.max(0, this.#health - damage);
    console.log(`Здоров'я ${this.name}: ${this.#health} HP`);
}

// Відновлення здоров'я
heal(amount) {
    this.#health = Math.min(
        this.maxHealth,
        this.#health + amount
    );
    console.log(`Здоров'я ${this.name}: ${this.#health} HP`);
}

// Перевірка, чи живий персонаж
isAlive() {
    return this.#health > 0;
}

// Виведення стану персонажа
showStatus() {
    console.log(`${this.name}: ${this.#health} HP`);
}
}

// Клас Player наслідує Character
class Player extends Character {
constructor(name) {
super(name, 100, 20);

    this.inventory = [
        "Меч",
        "Щит",
        "Зілля здоров'я"
    ];
}

// Щит зменшує отриману шкоду
takeDamage(damage) {
    if (this.inventory.includes("Щит")) {
        damage = Math.max(0, damage - 5);
        console.log("Щит героя блокує частину удару!");
    }

    super.takeDamage(damage);
}

// Використання предметів
useItem(itemName) {
    const index = this.inventory.indexOf(itemName);

    if (index === -1) {
        return;
    }

    if (itemName === "Зілля здоров'я") {
        console.log(`${this.name} використав зілля здоров'я!`);
        this.heal(25);
        this.inventory.splice(index, 1);
    }
}

// Виведення інвентарю
showInventory() {
    console.log("Інвентар героя:");

    this.inventory.forEach(item => {
        console.log(`- ${item}`);
    });
}
}

// Клас Monster наслідує Character
class Monster extends Character {
constructor(name) {
super(name, 80, 15);
}
}

// Створення персонажів
const player = new Player("Капітан Щит");
const monster = new Monster("Циклоп");

// Початковий стан гри
console.log("=== ПОЧАТОК БИТВИ ===");

player.showStatus();
monster.showStatus();
player.showInventory();

console.log("\n==================================");

// Організація битви
let round = 1;

while (player.isAlive() && monster.isAlive()) {
console.log("\n========== РАУНД " + round + " ==========");

// Атака героя
player.attack(monster);

// Монстр атакує, якщо ще живий
if (monster.isAlive()) {
    monster.attack(player);
}

// Автоматичне використання зілля
if (player.isAlive() && player.health <= 70) {
    player.useItem("Зілля здоров'я");
}

round++;

// Поточний стан персонажів
console.log("\n--- Стан після раунду ---");
player.showStatus();
monster.showStatus();
}

// Визначення переможця
console.log("\n========== КІНЕЦЬ БИТВИ ==========");

if (player.isAlive() && !monster.isAlive()) {
    console.log("🏆 ПЕРЕМОГА!");
    console.log(player.name + " переміг " + monster.name + "!");
} else if (!player.isAlive() && monster.isAlive()) {
    console.log("ПОРАЗКА!");
    console.log(monster.name + " переміг героя!");
} else {
    console.log("НІЧИЯ!");
}

console.log("\nДякуємо за гру!");