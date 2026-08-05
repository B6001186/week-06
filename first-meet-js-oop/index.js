class Animal {
  constructor(name, species, organs) {
    this.name = name;
    this.species = species;
    this.organs = organs;
  }
}

class Mammal extends Animal {
  constructor(name, species, organs, furColor) {
    super(name, species, organs);
    this.furColor = furColor;
  }

  fallInLove() {
    console.log(
      `The little fluffy-${this.organs} ${this.furColor} ${this.species} named ${this.name} fell in love with someone who lived in the big forest.`,
    );
  }

  know() {
    console.log(
      `The ${this.furColor}, long-${this.organs} ${this.species} named ${this.name} know that someone is in love with him.`,
    );
  }
}

class Reptile extends Animal {
  constructor(name, species, organs, shellColor) {
    super(name, species, organs);
    this.shellColor = shellColor;
  }

  perform() {
    console.log(
      `An old ${this.shellColor}-${this.organs} ${this.species} named ${this.name} officiated the wedding ceremony for the couple.`,
    );
  }
}

const picky = new Mammal("Picky", "squirrel", "tail", "brown");
const vonka = new Mammal("Vonka", "rabbit", "ear", "white");
const kame = new Reptile("Kame", "turtle", "shell", "green");

picky.fallInLove();
vonka.know();
console.log(
  `One day, ${picky.name} and ${vonka.name} had the opportunity to get to know each other. They liked each other and decided to get married.`,
);
kame.perform();
