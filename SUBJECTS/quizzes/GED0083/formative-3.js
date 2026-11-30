
window.PandoraQuizzes.register({
  id: "GED0083-M03-F03",
  subject: "GED0083",
  module: 3,
  assessmentGroup: "assessment-3",
  title: "Formative 3",
  kind: "formative",
  version: 1,
  description: "Formative 3 covering static electricity, electric charge, charging by induction, grounding, Coulomb's law, and the superposition principle.",
  createdAt: "2026-11-07T01:00:00+08:00",
  showOnHome: true,

  questions: [
    {
      id: "q1",
      type: "multiple_choice",
      question: "Lightning is _____.",
      options: [
        "a high-voltage electric current.",
        "a buildup of neutrons",
        "harmless",
        "a large discharge of static electricity"
      ],
      correctAnswer: 3,
      explanation: "Lightning occurs when a large electrical potential difference causes a sudden electrostatic discharge between clouds or between a cloud and the ground. The discharge produces a brief, powerful electric current.",
      reference: "OpenStax University Physics Volume 2, Chapter 5 — Electric Charges and Fields"
    },
    {
      id: "q2",
      type: "multiple_choice",
      question: "If a substance has a higher number of electrons than protons on its surface, what type of charge does it have?",
      options: [
        "No charge at all",
        "A positive charge.",
        "A neutral charge",
        "A negative charge."
      ],
      correctAnswer: 3,
      explanation: "Electrons carry negative electric charge, while protons carry positive charge. When an object has more electrons than protons, it has an excess of negative charge and becomes negatively charged.",
      reference: "OpenStax University Physics Volume 2, Section 5.1 — Electric Charge and Electric Field"
    },
    {
      id: "q3",
      type: "multiple_choice",
      question: "An object becomes positively charged when which of the following occurs?",
      options: [
        "gains electrons",
        "losses protons",
        "losses electrons",
        "gains neutrons"
      ],
      correctAnswer: 2,
      explanation: "An object becomes positively charged when it loses electrons. Removing negatively charged electrons leaves an excess of positive charge from the protons remaining in the material.",
      reference: "OpenStax University Physics Volume 2, Section 5.1 — Electric Charge"
    },
    {
      id: "q4",
      type: "multiple_choice",
      question: "Two uncharged, conducting spheres, A and B, are held at rest on insulating stands and are in contact. A positively charged rod is brought near sphere A as suggested in the figure. While the rod is in place, someone moves sphere B away from A. How will the spheres be charged, if at all?",
      options: [
        "A negative; B negative",
        "A positive; B positive",
        "A negative; B positive",
        "A positive ; B negative"
      ],
      correctAnswer: 2,
      explanation: "Charging by induction occurs when a charged object causes charges to redistribute in nearby conductors. The positively charged rod attracts electrons toward sphere A, making A negative and leaving sphere B with an electron deficiency, making B positive. Separating the spheres while the rod remains nearby preserves these net charges.",
      reference: "OpenStax University Physics Volume 2, Section 5.2 — Conductors, Insulators, and Charging by Induction"
    },
    {
      id: "q5",
      type: "multiple_choice",
      question: "Which of the following is caused by static electricity?",
      options: [
        "a lightning strike during a storm",
        "a light bulb coming on when a switch is turned on",
        "a magnet being attracted to a refrigerator",
        "a stove getting hot when it is turned on"
      ],
      correctAnswer: 0,
      explanation: "Lightning is a large electrostatic discharge resulting from the separation and accumulation of electric charges in storm clouds. The other choices involve ordinary circuit operation, magnetism, or electrical heating.",
      reference: "OpenStax University Physics Volume 2, Chapter 5 — Electric Charges and Fields"
    },
    {
      id: "q6",
      type: "multiple_choice",
      question: "Two identical metal spheres A and B are on their insulator mountings, both initially neutral. A is on the left and B is on the right. They are first brought into contact. A negatively charged rod is then held close to the left of A. To answer the following question, drawing a figure is absolutely necessary.\n\nIf you connect the right of sphere B to the neutral Earth,",
      options: [
        "the Earth does not accept those electrons.",
        "that end becomes positive.",
        "the electrons flow to the Earth."
      ],
      correctAnswer: 2,
      explanation: "A negatively charged rod repels mobile electrons in the connected metal spheres toward the far side, near sphere B. When B is grounded, some of these electrons flow into the Earth through the grounding connection. This is charging by induction using grounding.",
      reference: "OpenStax University Physics Volume 2, Section 5.2 — Charging by Induction and Grounding"
    },
    {
      id: "q7",
      type: "multiple_choice",
      question: "If two objects with static charge are attracted, what do you know about them?",
      options: [
        "They are both positively charged.",
        "One is positively charged and one is negatively charged, and you can tell which is which by looking at them.",
        "They are both negatively charged.",
        "One is positively charged and one is negatively charged, but you won't be able to tell which is which."
      ],
      correctAnswer: 3,
      explanation: "Two objects carrying opposite net charges attract each other. Because both objects are described as charged, the intended explanation is that one is positive and the other is negative. Attraction alone does not reveal which object carries which sign. A charged object can also attract a neutral object through polarization, but the question specifies two charged objects.",
      reference: "OpenStax University Physics Volume 2, Sections 5.1–5.3 — Electric Charge and Coulomb's Law"
    },
    {
      id: "q8",
      type: "multiple_choice",
      question: "If each of the charges doubles, what happens to the electric force?",
      options: [
        "Stays the same",
        "Doubles",
        "Quadruples",
        "Reduced by half"
      ],
      correctAnswer: 2,
      explanation: "Coulomb's law states that electric force is proportional to the product of the two charges: F = k|q1q2|/r². Doubling both charges multiplies the product by 2 × 2 = 4, so the electric force quadruples when distance stays constant.",
      reference: "OpenStax University Physics Volume 2, Section 5.3 — Coulomb's Law"
    },
    {
      id: "q9",
      type: "multiple_choice",
      question: "Particles with opposite charges",
      options: [
        "repel",
        "attract",
        "rebel",
        "attack"
      ],
      correctAnswer: 1,
      explanation: "Oppositely charged particles exert attractive electrostatic forces on each other. Like charges repel, while unlike charges attract.",
      reference: "OpenStax University Physics Volume 2, Section 5.3 — Coulomb's Law"
    },
    {
      id: "q10",
      type: "multiple_choice",
      question: "The law, governing the force between electric charges is known as",
      options: [
        "Ampere's law",
        "Ohm's law",
        "Coulomb's law",
        "Faraday's law"
      ],
      correctAnswer: 2,
      explanation: "Coulomb's law describes the electrostatic force between electric charges. The force is directly proportional to the product of the charge magnitudes and inversely proportional to the square of their separation.",
      reference: "OpenStax University Physics Volume 2, Section 5.3 — Coulomb's Law"
    },
    {
      id: "q11",
      type: "true_false",
      question: "The net force due to different charges around a single charge can be determined using superposition principle.",
      correctAnswer: true,
      explanation: "The superposition principle states that the net electric force on a charge is the vector sum of the individual forces exerted by all other charges. Each force is calculated separately using Coulomb's law and then combined according to its direction.",
      reference: "OpenStax University Physics Volume 2, Section 5.3 — Coulomb's Law and Superposition"
    },
    {
      id: "q12",
      type: "multiple_choice",
      question: "The distance between two charges doubles at the same time that the charge on each also doubles. What happens to the electric force?",
      options: [
        "Quadruples",
        "Doubles",
        "no change",
        "cut in half"
      ],
      correctAnswer: 2,
      explanation: "Doubling each charge multiplies the force by 4 because the charge product becomes four times greater. Doubling the separation divides the force by 4 because distance is squared in Coulomb's law. The factors cancel: 4/4 = 1, so the electric force remains unchanged.",
      reference: "OpenStax University Physics Volume 2, Section 5.3 — Coulomb's Law"
    },
    {
      id: "q13",
      type: "multiple_choice",
      question: "A charge of +3 C is 27 m away from another charge. They exert an attractive force of 2.59 × 10⁸ N on each other. What is the 2nd charge?",
      options: [
        "7 C",
        "5 C",
        "-5 C",
        "-7 C"
      ],
      correctAnswer: 3,
      explanation: "Using Coulomb's law, |q2| = Fr²/(k|q1|). Substituting F = 2.59 × 10⁸ N, r = 27 m, k = 8.99 × 10⁹ N·m²/C², and q1 = 3 C gives approximately 7 C. Because the force is attractive and the first charge is positive, the second charge must be negative. Therefore, q2 = -7 C.",
      reference: "OpenStax University Physics Volume 2, Section 5.3 — Coulomb's Law"
    },
    {
      id: "q14",
      type: "multiple_choice",
      question: "Two charges of equal magnitudes and at a distance r exert a force F on each other. If the charges are halved and distance between them is doubled, then the new force acting on each charge is _____.",
      options: [
        "F / 4",
        "F / 16",
        "F / 8",
        "4F"
      ],
      correctAnswer: 1,
      explanation: "Halving both charges reduces their product to one-fourth of the original. Doubling the distance reduces the force by another factor of four. Therefore, F_new = F × (1/4) × (1/4) = F/16.",
      reference: "OpenStax University Physics Volume 2, Section 5.3 — Coulomb's Law"
    },
    {
      id: "q15",
      type: "multiple_choice",
      question: "Two small spheres have equal charges q and are separated by a distance d. The force exerted on each sphere by the other has magnitude F. If the charges on each sphere is doubled and d is halved, the force on each sphere has magnitude",
      options: [
        "2F",
        "8F",
        "4F",
        "16F"
      ],
      correctAnswer: 3,
      explanation: "CORRECTED ANSWER: 16F. According to Coulomb's law, doubling each charge increases the force by a factor of 2 × 2 = 4. Halving the distance increases the force by another factor of 4 because force is inversely proportional to distance squared. Thus, F_new = 4 × 4 × F = 16F. The originally selected 8F is incorrect.",
      reference: "OpenStax University Physics Volume 2, Section 5.3 — Coulomb's Law"
    }
  ]
});
