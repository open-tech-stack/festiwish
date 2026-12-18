const faq = [
    ["Faut-il un compte ?", "Non. Tes cartes et brouillons restent dans ton navigateur ; ton nom n'est demandé que lorsque tu veux créer ou garder une carte."],
    ["Comment mon proche reçoit-il la carte ?", "Par un lien court (par exemple dans WhatsApp). Il ouvre un cadeau, regarde les animations puis découvre ta carte."],
    ["Mes photos sont-elles visibles par d'autres ?", "Une photo n'est envoyée que si tu crées un lien court. Elle n'est accessible qu'avec ce lien, et les plus anciennes sont supprimées automatiquement."],
    ["Y a-t-il du son ?", "Jamais. Les animations sont uniquement visuelles."],
];

export function Faq() {
    return (
        <section className="mx-auto max-w-3xl px-4 pb-20">
            <h2 className="mb-6 text-center font-display text-3xl text-gold sm:text-4xl">Questions fréquentes</h2>
            <div className="space-y-3">
                {faq.map(([q, a]) => (
                    <details key={q} className="glass group rounded-2xl p-5 open:border-gold-400/30">
                        <summary className="cursor-pointer list-none text-lg font-medium text-white marker:hidden">{q}</summary>
                        <p className="mt-3 text-base text-slate-300">{a}</p>
                    </details>
                ))}
            </div>
        </section>
    );
}
