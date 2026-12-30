/*
  Privacy Policy (Adatvédelmi tájékoztató) and Legal Notice (Impresszum).

  ▶ FILLING IN THE COMPANY DETAILS
  Edit `company` below once: both pages, in both languages, use it.
  Everything still in [brackets] is shown on the site as a placeholder.

  ▶ TEXT FORMAT
  Each section has a heading and a list of blocks. A block is either a
  paragraph (text) or a bullet list (array of texts). Simple HTML such as
  <a href="…"> and <strong> may be used inside the texts.

  This is a careful starting point, not legal advice: have it checked
  before the site goes live on flowtech.hu.
*/
import type { Lang } from '../i18n/routes';
import { site } from '../config/site';

/** The business behind the website. */
export const company = {
  name: '[Cégnév vagy egyéni vállalkozó neve]',
  seat: '[Székhely: irányítószám, város, utca, házszám]',
  registry: '[Cégjegyzékszám és a nyilvántartó cégbíróság, vagy egyéni vállalkozói nyilvántartási szám]',
  taxNumber: '[Adószám]',
  representative: '[Képviselő neve]',
  /** When the privacy policy takes effect, e.g. '2027. január 15.' / 'January 15, 2027'. */
  effectiveHu: '[hatálybalépés dátuma]',
  effectiveEn: '[effective date]',
};

/** The form-sending service, filled in once it is chosen (step 9). */
const formService = {
  hu: '[űrlapküldő szolgáltató neve, címe – a választás után kerül ide]',
  en: '[form service name and address – added once it is chosen]',
};

const mail = `<a href="mailto:${site.email}">${site.email}</a>`;
const tel = `<a href="${site.phoneHref}">${site.phone}</a>`;

export type Block = string | string[];
export interface LegalSection {
  heading: string;
  blocks: Block[];
}
export interface LegalPageContent {
  title: string;
  description: string;
  eyebrow: string;
  heading: string;
  updated: string;
  sections: LegalSection[];
}

/* ------------------------------------------------------------------ */
/* Privacy Policy                                                      */
/* ------------------------------------------------------------------ */
export const privacy: Record<Lang, LegalPageContent> = {
  hu: {
    title: 'Adatvédelmi tájékoztató – Flowtech',
    description: 'Hogyan kezeli a Flowtech az ajánlatkérés és a kapcsolatfelvétel során megadott személyes adatokat.',
    eyebrow: 'Jogi információk',
    heading: 'Adatvédelmi tájékoztató',
    updated: `Hatályos: ${company.effectiveHu}`,
    sections: [
      {
        heading: '1. Kik vagyunk?',
        blocks: [
          'Ez a tájékoztató azt írja le, hogyan kezeljük a személyes adataidat, amikor a weboldalunkat használod, ajánlatot kérsz tőlünk vagy kapcsolatba lépsz velünk. A tájékoztató az Európai Unió általános adatvédelmi rendelete (GDPR) és az információs önrendelkezési jogról és az információszabadságról szóló 2011. évi CXII. törvény (Infotv.) alapján készült.',
          'Az adatkezelő:',
          [
            `Név: ${company.name}`,
            `Székhely: ${company.seat}`,
            `Nyilvántartási szám: ${company.registry}`,
            `Adószám: ${company.taxNumber}`,
            `E-mail: ${mail}`,
            `Telefon: ${tel}`,
          ],
          'Adatvédelmi tisztviselő kijelölésére nem vagyunk kötelesek. Adatvédelmi kérdésekben a fenti e-mail-címen érsz el minket.',
        ],
      },
      {
        heading: '2. Milyen adatokat kezelünk és miért?',
        blocks: [
          '<strong>Ajánlatkérés és kapcsolatfelvétel (űrlap, e-mail, telefon)</strong>',
          'Ha kitöltöd az általános vagy a részletes ajánlatkérő űrlapot, írsz nekünk vagy felhívsz, az alábbi adatokat kezeljük:',
          [
            'név, e-mail-cím, telefonszám (ha megadod), cégnév (ha megadod);',
            'az esemény adatai: típusa, dátuma, helyszíne, beltéri vagy kültéri jellege, időtartama;',
            'a kért szolgáltatások és a hozzájuk tartozó technikai részletek;',
            'az üzenetedben önként megadott egyéb információk.',
          ],
          'Az adatkezelés célja, hogy válaszoljunk a megkeresésedre, ajánlatot adjunk, és egyeztessünk veled a rendezvényről.',
          'Az adatkezelés jogalapja: a szerződés megkötését megelőzően, a te kérésedre tett lépések (GDPR 6. cikk (1) bekezdés b) pont), valamint az űrlapon a jelölőnégyzettel megadott hozzájárulásod (GDPR 6. cikk (1) bekezdés a) pont). A hozzájárulásodat bármikor visszavonhatod, ez nem érinti a visszavonás előtti adatkezelés jogszerűségét.',
          'Megőrzési idő: ha nem jön létre megrendelés, a megkeresés lezárásától számított legfeljebb 1 évig. Ha megrendelés lesz belőle, az adatokat a szerződés teljesítéséhez szükséges ideig, a számviteli bizonylatokhoz kapcsolódó adatokat pedig a számvitelről szóló 2000. évi C. törvény 169. §-a szerint 8 évig őrizzük meg.',
          'Az adatok megadása önkéntes, de a név és az e-mail-cím nélkül nem tudunk válaszolni a megkeresésedre.',
          '<strong>A weboldal látogatása</strong>',
          'A weboldal tárhelyszolgáltatója (lásd a 3. pontot) a biztonságos működés érdekében technikai naplóadatokat rögzíthet, például a látogató IP-címét, a böngésző típusát és a látogatás időpontját. Ezekhez az adatokhoz mi nem férünk hozzá, és nem használjuk őket a látogatók azonosítására. Jogalap: jogos érdek a weboldal biztonságos működtetéséhez (GDPR 6. cikk (1) bekezdés f) pont).',
        ],
      },
      {
        heading: '3. Kik férhetnek hozzá az adatokhoz? (adatfeldolgozók)',
        blocks: [
          'Az adatokat nem adjuk el, és nem adjuk át harmadik félnek marketingcélra. Az alábbi szolgáltatókat vesszük igénybe, akik a megbízásunkból, a mi utasításaink szerint kezelhetik az adatokat:',
          [
            `Űrlapküldés: ${formService.hu} – az űrlapon megadott adatokat továbbítja hozzánk e-mailben.`,
            'E-mail: Google Ireland Limited (Gordon House, Barrow Street, Dublin 4, Írország) – a Gmail levelezés szolgáltatója.',
            'Tárhely: GitHub, Inc. (88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA) – a weboldal kiszolgálója (GitHub Pages).',
          ],
          'A GitHub, Inc. és a Google csoport az Egyesült Államokban is kezelhet adatokat. Ezek a vállalatok részt vesznek az EU–USA adatvédelmi keretrendszerben (EU-U.S. Data Privacy Framework), így az adattovábbítás az Európai Bizottság megfelelőségi határozata alapján történik.',
        ],
      },
      {
        heading: '4. Sütik és külső tartalmak',
        blocks: [
          'A weboldal nem használ sütiket (cookie-kat), és nem használ látogatottságmérő vagy hirdetési eszközöket. A betűtípusokat, képeket és videókat a saját tárhelyünkről töltjük be, így a böngésződ ezek miatt nem kapcsolódik más szolgáltatókhoz.',
          'Az oldalon található linkek (például Instagram, LinkedIn, partnereink oldalai) külső weboldalakra vezetnek. Ha ezekre kattintasz, az ottani szolgáltató saját adatkezelési szabályai érvényesek.',
        ],
      },
      {
        heading: '5. Hogyan védjük az adatokat?',
        blocks: [
          'Az adatokhoz csak azok férnek hozzá, akiknek a megkeresés megválaszolásához vagy a rendezvény lebonyolításához szükségük van rájuk. A weboldal titkosított (HTTPS) kapcsolaton keresztül érhető el, a levelezéshez pedig erős jelszóval és kétlépcsős azonosítással védett fiókot használunk.',
        ],
      },
      {
        heading: '6. Milyen jogaid vannak?',
        blocks: [
          'A GDPR alapján az alábbi jogok illetnek meg:',
          [
            '<strong>Hozzáférés:</strong> tájékoztatást kérhetsz arról, milyen adatokat kezelünk rólad, és másolatot kérhetsz róluk.',
            '<strong>Helyesbítés:</strong> kérheted a pontatlan adatok javítását vagy kiegészítését.',
            '<strong>Törlés:</strong> kérheted az adataid törlését, ha azokra már nincs szükség, vagy visszavonod a hozzájárulásodat.',
            '<strong>Korlátozás:</strong> bizonyos esetekben kérheted, hogy az adataidat csak tároljuk, de ne használjuk.',
            '<strong>Adathordozhatóság:</strong> kérheted, hogy a megadott adataidat géppel olvasható formában kiadjuk neked vagy egy másik adatkezelőnek.',
            '<strong>Tiltakozás:</strong> a jogos érdeken alapuló adatkezelés ellen tiltakozhatsz.',
            '<strong>A hozzájárulás visszavonása:</strong> bármikor, egy e-maillel.',
          ],
          `Kérésedet a ${mail} címre küldheted. Legfeljebb egy hónapon belül válaszolunk.`,
        ],
      },
      {
        heading: '7. Panasz és jogorvoslat',
        blocks: [
          'Ha úgy érzed, hogy megsértettük az adatvédelmi jogaidat, kérjük, először írj nekünk, hogy rendezhessük a helyzetet. Panaszt tehetsz a Nemzeti Adatvédelmi és Információszabadság Hatóságnál is:',
          [
            'Nemzeti Adatvédelmi és Információszabadság Hatóság (NAIH)',
            'Cím: 1055 Budapest, Falk Miksa utca 9–11.',
            'Levelezési cím: 1363 Budapest, Pf. 9.',
            'Telefon: +36 1 391 1400',
            'E-mail: <a href="mailto:ugyfelszolgalat@naih.hu">ugyfelszolgalat@naih.hu</a>',
            'Web: <a href="https://naih.hu" target="_blank" rel="noopener noreferrer">naih.hu</a>',
          ],
          'Jogaid megsértése esetén bírósághoz is fordulhatsz. A per – választásod szerint – a lakóhelyed vagy tartózkodási helyed szerint illetékes törvényszék előtt is megindítható.',
        ],
      },
      {
        heading: '8. A tájékoztató módosítása',
        blocks: [
          'A tájékoztatót időnként frissíthetjük, például ha új szolgáltatót veszünk igénybe. A mindenkori változat ezen az oldalon érhető el, a hatálybalépés dátumával együtt.',
        ],
      },
    ],
  },

  en: {
    title: 'Privacy Policy – Flowtech',
    description: 'How Flowtech handles the personal data you give us when you request a quote or get in touch.',
    eyebrow: 'Legal information',
    heading: 'Privacy Policy',
    updated: `Effective: ${company.effectiveEn}`,
    sections: [
      {
        heading: '1. Who we are',
        blocks: [
          'This policy explains how we handle your personal data when you use our website, request a quote or get in touch with us. It is based on the EU General Data Protection Regulation (GDPR) and the Hungarian Act CXII of 2011 on informational self-determination and freedom of information.',
          'The data controller:',
          [
            `Name: ${company.name}`,
            `Registered address: ${company.seat}`,
            `Registration number: ${company.registry}`,
            `Tax number: ${company.taxNumber}`,
            `Email: ${mail}`,
            `Phone: ${tel}`,
          ],
          'We are not required to appoint a data protection officer. For any data protection question, write to the email address above.',
        ],
      },
      {
        heading: '2. What data we handle and why',
        blocks: [
          '<strong>Quote requests and enquiries (form, email, phone)</strong>',
          'When you fill in the general or the detailed request form, email us or call us, we handle the following data:',
          [
            'your name, email address, phone number (if given) and company (if given);',
            'event details: type, date, location, indoor or outdoor, duration;',
            'the services you ask for and the technical details that go with them;',
            'anything else you choose to tell us in your message.',
          ],
          'We use this data to reply to your enquiry, prepare a quote and plan the event with you.',
          'Legal basis: steps taken at your request before entering into a contract (GDPR Article 6(1)(b)), and the consent you give with the checkbox on the form (GDPR Article 6(1)(a)). You can withdraw your consent at any time; this does not affect the lawfulness of what happened before.',
          'How long we keep it: if no booking follows, for up to 1 year after the enquiry is closed. If it becomes a booking, for as long as needed to deliver it; data linked to accounting records is kept for 8 years, as required by section 169 of the Hungarian Accounting Act (Act C of 2000).',
          'Giving us your data is voluntary, but without your name and email address we cannot reply to you.',
          '<strong>Visiting the website</strong>',
          'Our hosting provider (see section 3) may log technical data to keep the website secure, such as visitors’ IP addresses, browser type and time of visit. We do not have access to this data and do not use it to identify visitors. Legal basis: legitimate interest in running the website securely (GDPR Article 6(1)(f)).',
        ],
      },
      {
        heading: '3. Who can access the data (processors)',
        blocks: [
          'We never sell your data or pass it on to anyone for marketing. We use the following providers, who may handle the data on our behalf and on our instructions:',
          [
            `Form sending: ${formService.en} – forwards what you enter in the form to us by email.`,
            'Email: Google Ireland Limited (Gordon House, Barrow Street, Dublin 4, Ireland) – provider of our Gmail mailbox.',
            'Hosting: GitHub, Inc. (88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA) – serves the website (GitHub Pages).',
          ],
          'GitHub, Inc. and the Google group may also process data in the United States. They take part in the EU-U.S. Data Privacy Framework, so such transfers rely on the European Commission’s adequacy decision.',
        ],
      },
      {
        heading: '4. Cookies and external content',
        blocks: [
          'This website uses no cookies and no analytics or advertising tools. Fonts, images and videos are loaded from our own hosting, so your browser does not connect to other providers because of them.',
          'Links on the site (for example Instagram, LinkedIn or our partners’ websites) lead to external websites. If you follow them, that provider’s own privacy rules apply.',
        ],
      },
      {
        heading: '5. How we protect your data',
        blocks: [
          'Only the people who need your data to reply to you or to run your event can access it. The website is only served over an encrypted (HTTPS) connection, and our mailbox is protected by a strong password and two-step verification.',
        ],
      },
      {
        heading: '6. Your rights',
        blocks: [
          'Under the GDPR you have the right to:',
          [
            '<strong>Access:</strong> ask what data we hold about you and get a copy of it.',
            '<strong>Rectification:</strong> have inaccurate data corrected or completed.',
            '<strong>Erasure:</strong> have your data deleted when it is no longer needed or you withdraw your consent.',
            '<strong>Restriction:</strong> in certain cases, ask us to keep your data but not use it.',
            '<strong>Portability:</strong> receive the data you gave us in a machine-readable format, or have it sent to another controller.',
            '<strong>Objection:</strong> object to processing based on legitimate interest.',
            '<strong>Withdraw consent:</strong> at any time, with a single email.',
          ],
          `Send your request to ${mail}. We reply within one month at the latest.`,
        ],
      },
      {
        heading: '7. Complaints',
        blocks: [
          'If you feel we have not respected your data protection rights, please write to us first so we can put it right. You can also lodge a complaint with the Hungarian data protection authority:',
          [
            'Nemzeti Adatvédelmi és Információszabadság Hatóság (NAIH)',
            'Address: Falk Miksa utca 9–11, 1055 Budapest, Hungary',
            'Postal address: 1363 Budapest, Pf. 9., Hungary',
            'Phone: +36 1 391 1400',
            'Email: <a href="mailto:ugyfelszolgalat@naih.hu">ugyfelszolgalat@naih.hu</a>',
            'Web: <a href="https://naih.hu" target="_blank" rel="noopener noreferrer">naih.hu</a>',
          ],
          'You may also go to court. You can choose to bring the case before the regional court of your place of residence.',
        ],
      },
      {
        heading: '8. Changes to this policy',
        blocks: [
          'We may update this policy from time to time, for example when we start using a new provider. The current version is always available on this page, with its effective date.',
        ],
      },
    ],
  },
};

/* ------------------------------------------------------------------ */
/* Legal Notice (Impresszum)                                           */
/* ------------------------------------------------------------------ */
export const legal: Record<Lang, LegalPageContent> = {
  hu: {
    title: 'Impresszum – Flowtech',
    description: 'A Flowtech weboldal üzemeltetőjének és tárhelyszolgáltatójának adatai.',
    eyebrow: 'Jogi információk',
    heading: 'Impresszum',
    updated: '',
    sections: [
      {
        heading: 'A weboldal üzemeltetője',
        blocks: [
          [
            `Név: ${company.name}`,
            `Székhely: ${company.seat}`,
            `Nyilvántartási szám: ${company.registry}`,
            `Adószám: ${company.taxNumber}`,
            `Képviseli: ${company.representative}`,
            `E-mail: ${mail}`,
            `Telefon: ${tel}`,
          ],
        ],
      },
      {
        heading: 'Tárhelyszolgáltató',
        blocks: [
          [
            'GitHub, Inc.',
            'Cím: 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA',
            'Elérhetőség: <a href="https://support.github.com" target="_blank" rel="noopener noreferrer">support.github.com</a>',
          ],
        ],
      },
      {
        heading: 'Szerzői jogok',
        blocks: [
          'A weboldalon található szövegek, fotók, videók, logók és grafikai elemek a Flowtech, illetve a jogtulajdonosok szellemi tulajdonát képezik. Ezek bármilyen felhasználása – különösen másolása, terjesztése, átdolgozása – csak előzetes írásbeli engedélyünkkel lehetséges.',
          'A referenciák között megjelenő ügyfélnevek és logók a megrendelőink tulajdonát képezik; azokat kizárólag a közös munka bemutatására használjuk.',
        ],
      },
      {
        heading: 'Adatvédelem',
        blocks: ['A személyes adatok kezeléséről az <a href="ADATVEDELEM">Adatvédelmi tájékoztatóban</a> olvashatsz.'],
      },
    ],
  },

  en: {
    title: 'Legal Notice – Flowtech',
    description: 'Details of the operator and the hosting provider of the Flowtech website.',
    eyebrow: 'Legal information',
    heading: 'Legal Notice',
    updated: '',
    sections: [
      {
        heading: 'Website operator',
        blocks: [
          [
            `Name: ${company.name}`,
            `Registered address: ${company.seat}`,
            `Registration number: ${company.registry}`,
            `Tax number: ${company.taxNumber}`,
            `Represented by: ${company.representative}`,
            `Email: ${mail}`,
            `Phone: ${tel}`,
          ],
        ],
      },
      {
        heading: 'Hosting provider',
        blocks: [
          [
            'GitHub, Inc.',
            'Address: 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA',
            'Contact: <a href="https://support.github.com" target="_blank" rel="noopener noreferrer">support.github.com</a>',
          ],
        ],
      },
      {
        heading: 'Copyright',
        blocks: [
          'All texts, photos, videos, logos and graphics on this website are the intellectual property of Flowtech or of their respective owners. Any use of them, in particular copying, distributing or adapting them, requires our prior written permission.',
          'Client names and logos shown among our references belong to our clients and are used only to present our joint work.',
        ],
      },
      {
        heading: 'Privacy',
        blocks: ['How we handle personal data is described in our <a href="ADATVEDELEM">Privacy Policy</a>.'],
      },
    ],
  },
};
