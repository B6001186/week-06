import { createInterface } from "node:readline";

const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
});

//console.log(rl);

function askForCommand() {
  rl.question(
    "\n[l] Left | [r] Right | [i] Inspect | [d] Directory | [q] Quit\n> ",
    (answer) => {
      const command = answer.trim().toLowerCase();

      if (command === "q") {
        console.log("\nThank you for visiting the JS Terminal Zoo.");
        rl.close();
        return;
      }

      handleCommand(command);
      displayZoo();
      askForCommand();
    },
  );
}

function handleCommand(command) {
  if (command === "l") {
    console.log(visitor.moveLeft());
  } else if (command === "r") {
    console.log(visitor.moveRight(zooPath.length - 1));
  } else if (command === "i") {
    inspectLocation();
  } else if (command === "d") {
    showZooDirectory();
  } else {
    console.log("Please enter l, r, i, d, or q");
  }
}

class Animal {
  constructor(name, species, symbol) {
    this.name = name;
    this.species = species;
    this.symbol = symbol;
  }
}

class Lion extends Animal {
  constructor(name, species, symbol) {
    super(name, species, symbol);
  }
}

class Elephant extends Animal {
  constructor(name, species, symbol) {
    super(name, species, symbol);
  }
}

class Bird extends Animal {
  constructor(name, species, symbol) {
    super(name, species, symbol);
  }
}

class Bear extends Animal {
  constructor(name, species, symbol) {
    super(name, species, symbol);
  }
}

class Visitor {
  constructor(name) {
    this.name = name;
    this.position = 0;
  }

  moveLeft() {
    if (this.position !== 0) {
      this.position -= 1;
      return `${this.name} walks to the left.`;
    } else {
      return `${this.name} is already at the entrance.`;
    }
  }

  moveRight(lengthZooPath) {
    if (this.position !== lengthZooPath) {
      this.position += 1;
      return `${this.name} walks to the right.`;
    } else {
      return `${this.name} is already at the end of zoo path.`;
    }
  }
}

const animals = [
  new Lion("Simba", "lion", "🦁"),
  new Elephant("Ella", "elephant", "🐘"),
  new Bird("Zazu", "bird", "🐦"),
  new Bear("Baloo", "bear", "🐻"),
];

const zooPath = [
  {
    symbol: "🚪",
    name: "Entrance",
    description:
      "The main entrance to the zoo. The morning visitors are arriving.",
  },
  {
    symbol: animals[0].symbol,
    name: "Lion enclosure",
    animal: animals[0],
  },
  {
    symbol: "🌳",
    name: "Garden",
    description: "A quiet garden with large trees and shaded benches.",
  },
  {
    symbol: animals[1].symbol,
    name: "Elephant enclosure",
    animal: animals[1],
  },
  {
    symbol: animals[2].symbol,
    name: "Aviary",
    animal: animals[2],
  },
  {
    symbol: animals[3].symbol,
    name: "Bear habitat",
    animal: animals[3],
  },
  {
    symbol: "🍽️",
    name: "Food court",
    description: "The food court smells like popcorn and fresh fruit.",
  },
];

const zooName = "JS Terminal Zoo";

const visitor = new Visitor("Faii");

function showZooDirectory() {
  console.log(`\nZoo directory`);
  console.table(animals);
}

function displayZoo() {
  console.log(`\n === ${zooName} ===`);

  let path1 = [];
  path1 = zooPath.map((item) => item?.symbol);
  console.log(path1.join(" — "));

  let path2 = [];
  for (let i = 0; i < zooPath.length; i++) {
    if (i === visitor.position) {
      path2.push("👩");
    } else {
      path2.push("⬜");
    }
  }
  console.log(path2.join(" — "));
}

function inspectLocation() {
  // console.log(`now position is ${visitor.position}`);

  if (visitor.position != null) {
    if (zooPath[visitor.position].description != undefined) {
      console.log(`\nYou are at: ${zooPath[visitor.position].name}`);
      console.log(`${zooPath[visitor.position].description}`);
    } else {
      console.log(`\nYou are at: ${zooPath[visitor.position].name}`);
      console.log(
        `${zooPath[visitor.position].animal?.name} is a ${zooPath[visitor.position].animal?.species}`,
      );
      console.log(`${zooPath[visitor.position].animal?.name} roars!`);
    }
  }
}

function prepareAnimalFood() {
  console.log(`\nThe zookeeper is preparing the animal feed...`)
  setTimeout(() => {
    console.log("The animal feed is ready.");
  }, 2000);
  console.log(`Visitors can continue exploring.`)
}

console.log(`Welcome to the ${zooName} Explorer.`);
showZooDirectory();
displayZoo();
inspectLocation();
prepareAnimalFood();
askForCommand();
