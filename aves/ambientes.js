// Porte relativo ao bem-te-vi e velocidade cênica em m/s. Ajustes de animação,
// não medições de campo. A galeria usa um ambiente principal por espécie.
export const ambientes = {
  'Mangue e estuário': {
    'garca-branca-pequena':[2.65,8], 'garca-azul':[2.7,8], savacu:[2.8,8], guara:[2.75,9]
  },
  'Rios e riachos': {
    socozinho:[1.65,7], 'martim-pescador-grande':[1.85,10], 'martim-pescador-verde':[1.32,9],
    'martim-pescador-pequeno':[.86,8], 'pula-pula-ribeirinho':[.64,5]
  },
  'Brejos e mata alagável': {
    tapicuru:[2.4,8], jacana:[1.15,6], 'saracura-do-mato':[1.7,6]
  },
  'Cidade e terrenos abertos': {
    coleirinho:[.5,5], chupim:[.93,7], 'sabia-poca':[1.04,6], 'andorinha-grande':[.92,10]
  },
  'Mata da serra': {
    tangara:[.65,5], araponga:[1.25,6], 'saira-militar':[.61,5], 'sabia-coleira':[1.02,6]
  },
  'Copas e sub-bosque': {
    'sai-azul':[.57,5], 'gaturamo-verdadeiro':[.51,5], 'teque-teque':[.45,4], 'pula-pula':[.55,4]
  }
};
export const portes = Object.assign({}, ...Object.values(ambientes));
