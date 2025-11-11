// Returns a random DNA base
const returnRandBase = () => {
  const dnaBases = ["A", "T", "C", "G"];
  return dnaBases[Math.floor(Math.random() * 4)];
};

// Returns a random single strand of DNA containing 15 bases
const mockUpStrand = () => {
  const newStrand = [];
  for (let i = 0; i < 15; i++) {
    newStrand.push(returnRandBase());
  }
  return newStrand;
};

// console.log(mockUpStrand()); // Returns an array of 15 basis to represent a single DNA

const pAequorFactory = (num, array) => {
  return {
    _specimenNum: num,
    _dna: array,
    get specimenNum() {
      return this._specimenNum;
    },
    get dna() {
      return this._dna;
    },

    // mutate dna strand by changing one random base
    mutate() {
      let randNum = Math.floor(Math.random() * this.dna.length); // find index position
      let randBase = returnRandBase(); // generates replacement base
      // console.log(randBase);
      if (this.dna[randNum] !== randBase) {
        this.dna.splice(randNum, 1, randBase);
        const mutated = this.dna;
        return mutated;
      } else {
        randBase = returnRandBase(); // run again until they are not equal
        this.dna.splice(randNum, 1, randBase);
        return this.dna;
      }
    },

    // Compare the DNA sequences of different P. aequor.
    compareDNA(pAequor) {
      let score = 0; // set counter
      for (let i = 0; i < 15; i++) {
        if (this.dna[i] === pAequor.dna[i]) {
          score++; // Adds one to score for every base that is the same
        }
      }
      // calculate the percent of equal base(s)
      const percent = Math.floor((score / 15) * 100);
      return `Specimen ${this.specimenNum} and Specimen ${pAequor.specimenNum} have ${percent}% DNA in common`;
    },

    // A method that checks if the dna will likely survive or not
    willLikelySurvive() {
      let count = 0;
      this.dna.forEach((base) => {
        if (base === "C" || base === "G") {
          count++;
        }
      });
      if (count >= 9) {
        return true;
      } else {
        return false;
      }
    },
  };
};

// Testing the Object Factory - pAequorFactory
// console.log(pAequorFactory(1, mockUpStrand()));
// console.log(pAequorFactory(1, mockUpStrand())._dna);
// console.log(pAequorFactory(6, mockUpStrand())._specimenNum)
// console.log(pAequorFactory(2, mockUpStrand()).mutate());

// Create a new Strand to test the compareDNA method
// const testStrand = pAequorFactory(2, mockUpStrand());
// console.log(testStrand._dna);

// Testing the CompareDNA Method
// console.log(pAequorFactory(1, mockUpStrand()).compareDNA(testStrand));

// Testing the willLikelySurvive method
// console.log(pAequorFactory(1, mockUpStrand()).willLikelySurvive());


// Creating 30 instances of pAequor that can survive

const findSurvivors = () => {
  // Empty string to hold pAequor sample
  const survivors = [];

  let i = 0; // start count for loop
  let count = 0; // start count for specimen numbers

  // The Loop
  do{
    i++;
    count++;
    let pool = pAequorFactory(count, mockUpStrand())
    if (pool.willLikelySurvive()){
      survivors.push(pool); // If the dna will survive, move to the empty survivors array
    } else {
      i--; // If the dna will not survive, don't move to the empty array and decrease the counter by 1
    }
  } while (i < 30){
    return survivors;
  }
};

const pAequorSample = findSurvivors();
console.log(pAequorSample);