export function storageErrorMessage(e: unknown): string {
    if (e instanceof DOMException && (e.name === "QuotaExceededError" || e.code === 22))
        return "Espace de stockage insuffisant sur cet appareil.";
    if (e instanceof Error && /indexeddb|storage|database/i.test(e.message))
        return "Le stockage local est indisponible (navigation privée ?).";
    return "Échec de la sauvegarde. Réessaie.";
  }