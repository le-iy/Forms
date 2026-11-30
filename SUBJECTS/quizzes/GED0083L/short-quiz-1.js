
window.PandoraQuizzes.register({
  id: "GED0083L-M01-SQ01",
  subject: "GED0083L",
  module: 1,
  assessmentGroup: "short-quizzes",
  title: "Short Quiz 1 - Buoyancy",
  kind: "formative",
  version: 1,
  description: "Combined question bank from two attempts of Short Quiz 1. Covers Archimedes' principle, buoyant force, apparent weight, experimental density, percentage difference, and percentage error. Original scores: Attempt 1 = 11/15; Attempt 2 = 13/15. Fifteen unique academic questions after deduplication.",
  createdAt: "2026-11-29T19:41:00+08:00",
  showOnHome: true,
  questions: [
    {
      id: "q1",
      type: "multiple_choice",
      question: "Which of the following is true regarding the Activity Buoyancy when the mass is fully submerged in fluid?",
      options: [
        "The volume of the fluid displaced varies depending on the type of medium",
        "The buoyant force on the mass is the same no matter what the fluid is because the volume displaced is the same",
        "The buoyant force on the block due to brine solution is the greatest because buoyant force is directly proportional to the density of the fluid",
        "The amount of ethyl alcohol displaced when the block is submerged is the smallest because the volume if proportional to the density of the fluid."
      ],
      correctAnswer: 2,
      explanation: "According to Archimedes' principle, the buoyant force is equal to the weight of the displaced fluid: Fb = ρfluid × g × Vdisplaced. For a fully submerged object of fixed volume, the displaced volume is the same in all fluids. Therefore, the fluid with the greatest density exerts the largest buoyant force. In this activity, brine is denser than water and alcohol, so it produces the greatest buoyant force.",
      reference: "GED0083L — Activity: Buoyancy; Archimedes' Principle"
    },
    {
      id: "q2",
      type: "multiple_choice",
      question: "The steel block is submerged in water, alcohol and brine solution. Which of the following statements is true?",
      options: [
        "The weight of the displaced alcohol is the largest because its density is the lowest",
        "The weight of the displaced brine solution is the largest because its density is the greatest",
        "The weights of water, kerosene and brine solution displaced are the same because the volume of the block does not change.",
        "The weight of the displaced fluid cannot be determined"
      ],
      correctAnswer: 1,
      explanation: "The weight of displaced fluid is W = ρfluid × g × Vdisplaced. Since the same steel block is fully submerged, it displaces an equal volume in each fluid. Brine has the largest density among the listed fluids, so the displaced brine has the greatest weight. By Archimedes' principle, this also produces the largest buoyant force.",
      reference: "GED0083L — Buoyancy; Weight of Displaced Fluid"
    },
    {
      id: "q3",
      type: "multiple_choice",
      question: "What observation can you draw from the data gathered in performing the activity Buoyancy?",
      options: [
        "The difference between the weight of the block in the air and when it is submerged is the buoyant force on the block",
        "The block loses its mass when it is submerged in the fluid and the amount lost depends on the fluid",
        "The block's weight increases when it is submerged in fluid"
      ],
      correctAnswer: 0,
      explanation: "The buoyant force equals the difference between the object's weight in air and its apparent weight while submerged: Fb = Wair − Wapparent. The object does not actually lose mass when submerged. Instead, the surrounding fluid exerts an upward force, reducing the force indicated by the weighing instrument.",
      reference: "GED0083L — Buoyant Force and Apparent Weight"
    },
    {
      id: "q4",
      type: "identification",
      question: "The value of Buoyant forces due to the fluid displacement (B₁) and due to the difference in weights (B₂) are 0.45 N and 0.56 N. What is the percent difference between the buoyant forces B₁ and B₂? Input a whole number value only.",
      correctAnswer: "22",
      explanation: "Percent difference = |B₁ − B₂| / [(B₁ + B₂)/2] × 100. Substituting the values: |0.45 − 0.56| / [(0.45 + 0.56)/2] × 100 = 0.11/0.505 × 100 = 21.7822%. Rounded to a whole number, the answer is 22.",
      reference: "GED0083L — Percent Difference Between Experimental Buoyant Forces"
    },
    {
      id: "q5",
      type: "identification",
      question: "The value of Buoyant forces due to the fluid displacement (B₁) and due to the difference in weights (B₂) are 0.45 N and 0.59 N. What is the percent difference between the buoyant forces B₁ and B₂? Input a whole number value only.",
      correctAnswer: "27",
      explanation: "Percent difference = |B₁ − B₂| / [(B₁ + B₂)/2] × 100. Substituting: |0.45 − 0.59| / [(0.45 + 0.59)/2] × 100 = 0.14/0.52 × 100 = 26.9231%. Rounded to a whole number, the answer is 27.",
      reference: "GED0083L — Percent Difference Between Experimental Buoyant Forces"
    },
    {
      id: "q6",
      type: "identification",
      question: "An object with mass 20 grams is partially submerged in brine and the volume changes from 60mL to 76.7 mL. What is the experimental density of the brine? Input a whole number value only.",
      correctAnswer: "1",
      explanation: "The volume change is 76.7 − 60 = 16.7 mL. Dividing the stated object's mass by this displacement gives 20/16.7 = 1.1976 g/mL, which rounds to 1 as a whole number in g/mL. However, this ratio is not independently a measurement of brine density: the question gives the object's mass, not the mass of displaced brine. Determining brine density correctly requires the mass of a known volume of brine or another appropriate measurement.",
      reference: "GED0083L — Experimental Density; Displaced Volume; Buoyancy"
    },
    {
      id: "q7",
      type: "identification",
      question: "An object with mass 20 grams is partially submerged in brine and the volume changes from 60mL to 82.7 mL. What is the experimental density of the brine? Input a whole number value only.",
      correctAnswer: "1",
      explanation: "The displaced volume is 82.7 − 60 = 22.7 mL. The mass-to-volume ratio using the stated object's mass is 20/22.7 = 0.8811 g/mL, which rounds to 1 as a whole number in g/mL. This is the recorded assessment-style calculation, but it does not establish the density of brine because the mass belongs to the object, not the displaced fluid.",
      reference: "GED0083L — Experimental Density; Displacement Measurements"
    },
    {
      id: "q8",
      type: "identification",
      question: "The weight of an object in air is 8.8N and when it is submerged in fluid, its weight is 6.8N. What is the buoyant force in Newton exerted by the fluid? Express the answer in 1 decimal place without the unit.",
      correctAnswer: "2.0",
      explanation: "Buoyant force equals the weight in air minus the apparent weight in fluid. Fb = 8.8 − 6.8 = 2.0 N. The upward force from the fluid accounts for the decrease in apparent weight.",
      reference: "GED0083L — Apparent Weight and Buoyant Force"
    },
    {
      id: "q9",
      type: "identification",
      question: "The weight of an object in air is 8.8N and when it is submerged in fluid, its weight is 4.8N. What is the buoyant force in Newton exerted by the fluid? Express the answer in 1 decimal place without the unit.",
      correctAnswer: "4.0",
      explanation: "Use Fb = Wair − Wapparent. Substituting: Fb = 8.8 − 4.8 = 4.0 N. The larger decrease in apparent weight indicates a greater upward buoyant force.",
      reference: "GED0083L — Apparent Weight and Buoyant Force"
    },
    {
      id: "q10",
      type: "identification",
      question: "A 20.1-g mass is partially submerged in fluid. The fluid changes its volume by 23 mL. The theoretical density of the fluid is 800 kg/m³. Determine the % error of the density of ethyl alcohol. Express the answer in 1 decimal place without the percent symbol %.",
      correctAnswer: "9.2",
      explanation: "Displaced volume = 23 mL. The assessment's experimental calculation is 20.1/23 = 0.873913 g/mL = 873.913 kg/m³. Percent error = |873.913 − 800|/800 × 100 = 9.2391%, rounded to 9.2. Note that using the mass of a partially submerged object does not independently establish the fluid's density. This preserves the calculation implied by the assessment.",
      reference: "GED0083L — Density Calculations; Percentage Error"
    },
    {
      id: "q11",
      type: "identification",
      question: "A 21.2-g mass is partially submerged in fluid. The fluid changes its volume by 23 mL. The theoretical density of the fluid is 800 kg/m³. Determine the % error of the density of ethyl alcohol. Express the answer in 1 decimal place without the percent symbol %.",
      correctAnswer: "15.2",
      explanation: "The assessment's experimental density calculation is 21.2/23 = 0.921739 g/mL = 921.739 kg/m³. Percent error = |921.739 − 800|/800 × 100 = 15.2174%, rounded to 15.2. The calculated ratio uses the object's mass, so the fluid-density interpretation requires additional physical assumptions that the problem does not state.",
      reference: "GED0083L — Experimental Density and Percentage Error"
    },
    {
      id: "q12",
      type: "identification",
      question: "An object with mass 19.4 grams is partially submerged in brine and the volume changes from 60mL to 90 mL. What is the magnitude of buoyant force on the mass in Newton? Express the answer in 3 decimal places without the unit.",
      correctAnswer: "0.303",
      explanation: "By Archimedes' principle, Fb = ρfluid × g × Vdisplaced. Volume displaced = 90 − 60 = 30 mL = 3.0 × 10⁻⁵ m³. Using the brine density 1030 kg/m³ given elsewhere in the assessment and g = 9.8 m/s²: Fb = 1030 × 9.8 × 3.0 × 10⁻⁵ = 0.30282 N. Rounded to three decimal places: 0.303 N. The brine-density value is an explicit assumption taken from another question; the object's mass alone cannot establish buoyant force.",
      reference: "GED0083L — Archimedes' Principle; Brine Density Assumption from Short Quiz 1 Question 10"
    },
    {
      id: "q13",
      type: "identification",
      question: "An object with mass 17.8 grams is partially submerged in brine and the volume changes from 60mL to 90 mL. What is the magnitude of buoyant force on the mass in Newton? Express the answer in 3 decimal places without the unit.",
      correctAnswer: "0.303",
      explanation: "Displaced volume = 90 − 60 = 30 mL = 3.0 × 10⁻⁵ m³. Assuming brine density 1030 kg/m³ from the related question and g = 9.8 m/s², buoyant force is Fb = ρgV = 1030 × 9.8 × 3.0 × 10⁻⁵ = 0.30282 N, rounded to 0.303 N. The object's mass changes between attempts, but buoyant force for a fixed displaced volume and fluid density remains the same.",
      reference: "GED0083L — Archimedes' Principle; Buoyant Force from Displaced Fluid"
    },
    {
      id: "q14",
      type: "identification",
      question: "An object is fully submerged in brine with density 1030 kg/m³. The object displaces 29 mL of brine. What is the buoyant force on the object due to the brine in Newton? Express the answer in 2 decimal places without the unit.",
      correctAnswer: "0.29",
      explanation: "Convert displaced volume: 29 mL = 29 × 10⁻⁶ m³. Archimedes' principle gives Fb = ρgV = 1030 × 9.8 × 29 × 10⁻⁶ = 0.292726 N. To two decimal places, the buoyant force is 0.29 N.",
      reference: "GED0083L — Archimedes' Principle; Buoyant Force Calculation"
    },
    {
      id: "q15",
      type: "identification",
      question: "An object is fully submerged in brine with density 1030 kg/m³. The object displaces 29.9 mL of brine. What is the buoyant force on the object due to the brine in Newton? Express the answer in 2 decimal places without the unit.",
      correctAnswer: "0.30",
      explanation: "Convert volume: 29.9 mL = 29.9 × 10⁻⁶ m³. Use Fb = ρgV = 1030 × 9.8 × 29.9 × 10⁻⁶ = 0.3018114 N. Rounded to two decimal places, the answer is 0.30 N.",
      reference: "GED0083L — Archimedes' Principle; Fluid Displacement"
    }
  ]
});
