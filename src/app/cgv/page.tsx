import type { Metadata } from "next";
import { LegalShell } from "@/components/LegalShell";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Conditions Générales de Vente (CGV)",
  description: "Conditions générales de vente des prestations photographiques et vidéo NYA SHOOT.",
};

export default function CGVPage() {
  const { legal } = SITE_CONFIG;
  return (
    <LegalShell
      eyebrow="PRESTATIONS COMMERCIALES · FRANCE"
      title="Conditions Générales de Vente"
      updatedAt="Décembre 2026"
    >
      <section>
        <h2>1. Champ d&apos;application</h2>
        <p>
          Les présentes Conditions Générales de Vente (CGV) régissent
          l&apos;ensemble des prestations de photographie, vidéographie et
          direction visuelle proposées par{" "}
          <strong>{SITE_CONFIG.brandName}</strong> ({legal.ownerFullName}, SIRET
          : {legal.siret}) auprès de ses clients particuliers et professionnels.
        </p>
      </section>

      <section>
        <h2>2. Devis, réservation et acompte</h2>
        <p>
          Toute prestation fait l&apos;objet d&apos;un devis écrit détaillant la
          nature du shooting (Pilates, Lifestyle, Sports, Mode, Mariage,
          Events), la durée, le lieu, les livrables et le tarif. La date est
          définitivement bloquée à réception du devis signé et d&apos;un acompte
          de <strong>[À compléter : ex. 30 % ou 50 %]</strong> du montant total.
        </p>
      </section>

      <section>
        <h2>3. Tarifs et modalités de règlement</h2>
        <p>
          Les tarifs sont exprimés en euros (€). {legal.vatMention}. Le solde de
          la prestation est exigible selon l&apos;échéancier précisé sur le
          devis et au plus tard avant la livraison définitive des fichiers haute
          définition. Les frais de déplacement hors Paris/Île-de-France font
          l&apos;objet d&apos;un chiffrage préalable.
        </p>
      </section>

      <section>
        <h2>4. Livraison des livrables</h2>
        <p>
          Les photographies et/ou vidéos sélectionnées et post-traitées dans le
          style éditorial de {SITE_CONFIG.brandName} sont livrées via galerie en
          ligne privée sécurisée dans le délai indiqué au devis. Les fichiers
          bruts (RAW / rushes non montés) ne sont pas cédés, sauf accord écrit
          spécifique.
        </p>
      </section>

      <section>
        <h2>5. Propriété intellectuelle & droits d&apos;exploitation</h2>
        <p>
          {SITE_CONFIG.brandName} reste titulaire des droits moraux et
          patrimoniaux d&apos;auteur sur ses créations (Code de la propriété
          intellectuelle). L&apos;étendue des droits d&apos;utilisation cédés au
          client (usage privé, réseaux sociaux, site web, presse ou campagne
          publicitaire) est définie précisément sur le devis et la facture.
        </p>
      </section>

      <section>
        <h2>6. Annulation, report et force majeure</h2>
        <p>
          Toute demande de report doit être formulée par écrit dès que possible
          et reste soumise aux disponibilités de {SITE_CONFIG.brandName}. Les
          conditions d&apos;annulation et de retenue d&apos;acompte sont
          précisées au devis signé. En cas de force majeure dûment justifiée,
          les parties recherchent prioritairement une date de report.
        </p>
      </section>

      <section>
        <h2>7. Droit applicable et médiation</h2>
        <p>
          Les présentes CGV sont soumises au droit français. Pour les clients
          consommateurs, en cas de litige non résolu à l&apos;amiable, le client
          peut recourir gratuitement à un médiateur de la consommation{" "}
          <strong>[À compléter : coordonnées du médiateur choisi]</strong>.
        </p>
      </section>
    </LegalShell>
  );
}
