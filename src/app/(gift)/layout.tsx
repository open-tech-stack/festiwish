/** Vue « cadeau » : aucun header, aucun footer — uniquement la surprise. */
export default function GiftLayout({ children }: { children: React.ReactNode }) {
  return <main className="relative z-10 min-h-dvh">{children}</main>;
}
