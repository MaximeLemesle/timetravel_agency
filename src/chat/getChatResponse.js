const simulatedDelay = 500;

function includesAny(text, keywords) {
  return keywords.some((keyword) => text.includes(keyword));
}

export async function getChatResponse({ message, destinations }) {
  const normalizedMessage = message.toLowerCase();

  await new Promise((resolve) => {
    window.setTimeout(resolve, simulatedDelay);
  });

  if (includesAny(normalizedMessage, ['prix', 'tarif', 'budget', 'combien'])) {
    return destinations
      .map((destination) => `${destination.name}: a partir de ${destination.price}.`)
      .join(' ');
  }

  if (includesAny(normalizedMessage, ['art', 'culture', 'raffinement', 'musee'])) {
    return "Je vous orienterais d'abord vers Florence 1504 pour sa profondeur artistique. Paris 1889 conviendra davantage si vous recherchez une elegance plus mondaine et monumentale.";
  }

  if (includesAny(normalizedMessage, ['aventure', 'dinosaure', 'nature', 'prehistoire'])) {
    return "Le Cretace est notre proposition la plus spectaculaire. Elle convient aux voyageurs qui veulent de l'ampleur, du vivant et une sensation d'expedition rare, a partir de 4990 EUR.";
  }

  if (includesAny(normalizedMessage, ['premiere', 'debut', 'decouvrir', 'simple'])) {
    return "Pour une premiere experience, Paris 1889 reste le choix le plus naturel: un repere iconique, une ambiance claire et un niveau d'immersion immediatement rassurant.";
  }

  if (includesAny(normalizedMessage, ['faq', 'agence', 'securite', 'comment'])) {
    return "TimeTravel Agency presente des voyages temporels fictifs, concus comme des experiences premium guidees. Chaque depart est pense pour rester lisible, elegant et credible dans sa mise en scene.";
  }

  if (includesAny(normalizedMessage, ['paris', '1889', 'tour eiffel'])) {
    return "Paris 1889 se distingue par la Belle Epoque, l'Exposition Universelle et la presence naissante de la Tour Eiffel. C'est un voyage de culture, de style et de prestige.";
  }

  if (includesAny(normalizedMessage, ['florence', '1504', 'renaissance', 'michel-ange'])) {
    return "Florence 1504 convient aux voyageurs qui recherchent une immersion artistique de haut niveau, au plus pres de la Renaissance, des ateliers et de l'architecture florentine.";
  }

  if (includesAny(normalizedMessage, ['cretace', 'dinosaures'])) {
    return "Le Cretace offre une aventure prehistorique d'une grande intensite visuelle, encadree pour rester fluide et pleinement demonstrative.";
  }

  return "Je peux vous recommander une destination selon votre budget, votre sensibilite artistique ou votre gout pour l'aventure. Dites-moi simplement ce que vous voulez ressentir.";
}

// TODO: remplacer ce fallback par un appel a une API serverless.
// Exemple futur: POST /api/chat avec la variable d'environnement VITE_LLM_API_URL
