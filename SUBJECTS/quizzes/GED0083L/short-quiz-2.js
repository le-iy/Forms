
window.PandoraQuizzes.register({
  id: "GED0083L-M02-SQ02",
  subject: "GED0083L",
  module: 2,
  assessmentGroup: "short-quizzes",
  title: "Short Quiz 2 - Thermal Expansion",
  kind: "formative",
  version: 1,
  description: "10-item short quiz covering linear thermal expansion, expansion coefficients, temperature change, dial gauge readings, and percentage error. Original score: 8/10.",
  createdAt: "2026-11-29T11:48:00+08:00",
  showOnHome: true,
  questions: [
    {
      id: "q1",
      type: "true_false",
      question: "Brass rod expands more with an increase in temperature than the steel of the same length.",
      correctAnswer: true,
      explanation: "For rods with equal initial lengths and the same temperature increase, linear expansion depends on the material's coefficient of linear expansion. Brass typically has a higher coefficient than steel. Using ΔL = αL₀ΔT, a larger α produces a greater change in length when L₀ and ΔT are unchanged. For example, the supplied table gives brass as 19 × 10⁻⁶/K and carbon steel as 10.8 × 10⁻⁶/K.",
      reference: "GED0083L — Linear Thermal Expansion; Coefficients of Brass and Steel"
    },
    {
      id: "q2",
      type: "multiple_choice",
      question: "Alex noticed that a metal door that sticks on hot days does not stick when it cools off at night. This is because the metal contracts as it cools. The reason for this is that, as the metal cools, the atoms:",
      options: [
        "merge together to form fewer atoms",
        "become smaller and take up less space",
        "speed up and move farther apart",
        "slow down and move closer together"
      ],
      correctAnswer: 3,
      explanation: "When a metal cools, its atoms generally vibrate with less thermal energy. Due to the anharmonic nature of atomic interactions, the average separation between neighboring atoms decreases, causing the metal to contract. The atoms do not merge into fewer atoms or physically shrink. Thus the simplified correct explanation is that they slow down and move closer together.",
      reference: "GED0083L — Thermal Contraction; Microscopic Explanation of Thermal Expansion"
    },
    {
      id: "q3",
      type: "identification",
      question: "The linear expansion coefficient for silver is 2 × 10⁻⁵/°C. A 1.55-m. bar of silver is heated from 20°C to 120°C. The increase in length is approximately ____ mm. Input a value in 2 decimal places.",
      correctAnswer: "3.10",
      explanation: "Apply ΔL = αL₀ΔT. Given α = 2 × 10⁻⁵/°C, L₀ = 1.55 m, and ΔT = 120 − 20 = 100°C. Therefore ΔL = (2 × 10⁻⁵)(1.55)(100) = 0.00310 m. Convert meters to millimeters: 0.00310 × 1000 = 3.10 mm. Final answer: 3.10.",
      reference: "GED0083L — Linear Expansion Equation: ΔL = αL₀ΔT"
    },
    {
      id: "q4",
      type: "identification",
      question: "The length of copper wire at 20°C is 4.45m. Calculate its new length in meters when the temperature is 95°C. Given α = 1.7×10⁻⁵ /°C. Input a value in 3 decimal places.",
      correctAnswer: "4.456",
      explanation: "Use L = L₀(1 + αΔT). The temperature change is ΔT = 95 − 20 = 75°C. The expansion is ΔL = (1.7 × 10⁻⁵)(4.45)(75) = 0.00567375 m. Thus L = 4.45 + 0.00567375 = 4.45567375 m. Rounded to exactly three decimal places, the new length is 4.456 m.",
      reference: "GED0083L — Final Length After Linear Thermal Expansion"
    },
    {
      id: "q5",
      type: "identification",
      question: "A metal bar 1 m in length increases its length by 0.0006 m when its temperature is increased by 1 C°. Under the same conditions, a 1-ft length of the same material would increase its length by ____ ft. Input a value in 4 decimal places",
      correctAnswer: "0.0006",
      explanation: "Linear expansion is proportional to the original length for the same material and temperature change. The first rod expands by 0.0006 m per 1 m, giving a relative expansion ΔL/L₀ = 0.0006. A rod that is initially 1 ft long therefore expands by 0.0006 × 1 ft = 0.0006 ft. The numerical value remains the same because both the original length and its increase are expressed in feet.",
      reference: "GED0083L — Relative Linear Expansion and Unit Consistency"
    },
    {
    id: "q6",
    type: "multiple_choice",
    question: "Refer to the table below:\n\nWhich metal expands the greatest as the temperature increases?",
    image: "./SUBJECTS/quizzes/GED0083L/imgs/ged0083l-sq2-q6-table.png",
    options: ["4", "1", "2", "3"],
    correctAnswer: 1,
    explanation: "Aluminium has the highest coefficient of linear expansion in the table: 23.1 × 10⁻⁶/K. Therefore, for equal initial lengths and temperature changes, aluminium expands the most. It corresponds to Sl. No. 1.",
    reference: "GED0083L — Short Quiz 2, Question 6: Linear Expansion Coefficients"
    },
    {
      id: "q7",
      type: "identification",
      question: "In Activity 2, the initial temperature of a 64-cm steel rod is 24°C. The temperature increases to 60.2 °C and the dial gauge reading is 0.55mm. The experimental value of the coefficient of expansion of steel is ______×10⁻⁵/C°. Input a 1 decimal value without the unit.",
      correctAnswer: "2.4",
      explanation: "Rearrange ΔL = αL₀ΔT to α = ΔL/(L₀ΔT). Convert 64 cm into 640 mm. Temperature change: ΔT = 60.2 − 24 = 36.2°C. Then α = 0.55/(640 × 36.2) = 0.0000237396/°C = 2.37396 × 10⁻⁵/°C. Rounded to one decimal place in the requested coefficient format, the answer is 2.4.",
      reference: "GED0083L — Activity 2: Experimental Coefficient of Linear Expansion"
    },
    {
      id: "q8",
      type: "identification",
      question: "In Activity 2, the initial temperature of a 64-cm brass rod is 24°C. The temperature increases to 65°C and the dial gauge needle points to 54. The smallest scale division (SSD) of the dial gauge is 0.01mm. The final length of the rod is _______ mm. Input a value in 2 decimal places.",
      correctAnswer: "640.54",
      explanation: "Convert the initial length to millimeters: 64 cm = 640 mm. Dial gauge displacement is 54 divisions × 0.01 mm/division = 0.54 mm. The final length is L = 640 + 0.54 = 640.54 mm. The correct value to two decimal places is 640.54.",
      reference: "GED0083L — Activity 2: Dial Gauge Measurements and Final Rod Length"
    },
    {
      id: "q9",
      type: "identification",
      question: "In Activity 2, the initial temperature of a 60-cm brass rod is 24°C. The temperature reaches the maximum temperature of 86°C and the dial gauge reading is 0.84 mm. What is the percent error of the coefficient of linear expansion of brass? Input a value in 2 decimal places without the % sign.",
      correctAnswer: "18.85",
      explanation: "Convert the original length: 60 cm = 600 mm. The temperature change is 86 − 24 = 62°C. Experimental coefficient: αexp = 0.84/(600 × 62) = 2.2580645 × 10⁻⁵/°C. Using the table's accepted brass coefficient αref = 19 × 10⁻⁶/°C = 1.9 × 10⁻⁵/°C, the percentage error is |αexp − αref|/αref × 100 = |2.2580645 − 1.9|/1.9 × 100 = 18.8455%. Rounded to two decimal places: 18.85.",
      reference: "GED0083L — Activity 2: Percent Error; Brass Reference Coefficient 19 × 10⁻⁶/K"
    },
    {
      id: "q10",
      type: "identification",
      question: "If the experimental coefficient of linear expansion of steel is 1.39×10⁻⁵/C°, what is the percent error of the coefficient? Input a value in 2 decimal places without the percent sign.",
      correctAnswer: "15.83",
      explanation: "Using an accepted steel coefficient of 1.20 × 10⁻⁵/°C, calculate percentage error as |αexp − αref|/αref × 100. Substitution gives |1.39 − 1.20|/1.20 × 100 = 15.8333%, or 15.83 to two decimal places. This matches the submitted response. The exact result depends on the accepted reference coefficient: using the carbon-steel value of 10.8 × 10⁻⁶/K shown in Question 6 would instead give 28.70%.",
      reference: "GED0083L — Percent Error Formula; Steel Linear Expansion Reference Coefficients"
    }
  ]
});
