const drugDatabase = [
  {
    id: "aspirin",
    name: "Aspirin",
    genericName: "Acetylsalicylic acid",
    pregnancy: "C (D in 3rd trimester)",
    lactation: "L3 (Moderately Safe)",
    diseases: {
      "Asthma": "May trigger bronchospasm in aspirin-sensitive patients.",
      "Peptic Ulcer": "Contraindicated due to risk of bleeding.",
      "Gout": "Low doses can inhibit urate excretion."
    },
    interactions: {
      "warfarin": "Increased risk of bleeding due to antiplatelet effects.",
      "ibuprofen": "May reduce the cardioprotective effect of low-dose aspirin.",
      "enoxaparin": "Increased risk of bleeding."
    }
  },
  {
    id: "warfarin",
    name: "Warfarin",
    genericName: "Warfarin Sodium",
    pregnancy: "X (Contraindicated)",
    lactation: "L2 (Safe)",
    diseases: {
      "Hypertension": "Risk of cerebral hemorrhage if blood pressure is not controlled.",
      "Liver Disease": "Increased sensitivity to warfarin."
    },
    interactions: {
      "aspirin": "Severe risk of bleeding.",
      "ibuprofen": "Increased risk of GI bleeding.",
      "paracetamol": "High doses (>2g/day) may increase INR."
    }
  },
  {
    id: "paracetamol",
    name: "Paracetamol",
    genericName: "Acetaminophen",
    pregnancy: "B (Safe)",
    lactation: "L1 (Safe)",
    diseases: {
      "Liver Disease": "Risk of hepatotoxicity at high doses.",
      "Alcoholism": "Increased risk of liver damage."
    },
    interactions: {
      "warfarin": "High doses may enhance anticoagulant effect."
    }
  },
  {
    id: "ibuprofen",
    name: "Ibuprofen",
    genericName: "Ibuprofen",
    pregnancy: "C (D in 3rd trimester)",
    lactation: "L1 (Safe)",
    diseases: {
      "Asthma": "May cause bronchospasm in some patients.",
      "Kidney Disease": "May worsen renal function.",
      "Heart Failure": "May cause fluid retention."
    },
    interactions: {
      "aspirin": "Reduces aspirin's antiplatelet effect.",
      "warfarin": "Increased risk of bleeding."
    }
  },
  {
    id: "metformin",
    name: "Metformin",
    genericName: "Metformin Hydrochloride",
    pregnancy: "B (Safe)",
    lactation: "L2 (Safe)",
    diseases: {
      "Kidney Disease": "Contraindicated if eGFR < 30 mL/min due to lactic acidosis risk.",
      "Heart Failure": "Increased risk of lactic acidosis in unstable HF."
    },
    interactions: {
      "contrast_dye": "Risk of lactic acidosis; withhold metformin before procedures."
    }
  },
  {
    id: "amlodipine",
    name: "Amlodipine",
    genericName: "Amlodipine Besylate",
    pregnancy: "C",
    lactation: "L2 (Safe)",
    diseases: {
      "Heart Failure": "Use with caution; may cause peripheral edema.",
      "Liver Disease": "Requires dose adjustment."
    },
    interactions: {
      "simvastatin": "Amlodipine increases simvastatin levels (limit simvastatin to 20mg)."
    }
  },
  {
    id: "simvastatin",
    name: "Simvastatin",
    genericName: "Simvastatin",
    pregnancy: "X (Contraindicated)",
    lactation: "L5 (Contraindicated)",
    diseases: {
      "Liver Disease": "Contraindicated in active liver disease.",
      "Muscle Disease": "Risk of myopathy/rhabdomyolysis."
    },
    interactions: {
      "amlodipine": "Increased risk of myopathy.",
      "clarithromycin": "Significant increase in simvastatin levels; avoid combination."
    }
  }
];

export default drugDatabase;
