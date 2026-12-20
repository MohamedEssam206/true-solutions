import type { Localized } from "@/i18n/config";

/**
 * Privacy policy and terms of service. Each section is an optional paragraph,
 * an optional bullet list, then an optional closing paragraph.
 * A section with `contact` ends with the company email as a link.
 */
export interface LegalSection {
  id: string;
  title: Localized;
  intro?: Localized;
  items?: Localized[];
  outro?: Localized;
  contact?: boolean;
}

export interface LegalDocument {
  title: Localized;
  lead: Localized;
  updated: Localized;
  sections: LegalSection[];
}

const lastUpdated: Localized = { ar: "ديسمبر 2026", en: "December 2026" };

export const privacyPolicy: LegalDocument = {
  title: { ar: "سياسة الخصوصية", en: "Privacy policy" },
  lead: {
    ar: "خصوصيتك تهمّنا. هنا نوضّح ببساطة ما نجمعه من بيانات، ولماذا، وكيف نحميه.",
    en: "Your privacy matters to us. Here we explain simply what data we collect, why, and how we protect it.",
  },
  updated: lastUpdated,
  sections: [
    {
      id: "who-we-are",
      title: { ar: "من نحن", en: "Who we are" },
      intro: {
        ar: "هذا الموقع تديره True Solutions، وهي شركة برمجيات من القاهرة تصمّم وتطوّر المواقع والتطبيقات والمتاجر الإلكترونية وأنظمة الإدارة. باستخدامك للموقع أو تواصلك معنا، فأنت توافق على ما ورد في هذه السياسة.",
        en: "This website is run by True Solutions, a software company in Cairo that designs and builds websites, apps, online stores and management systems. By using the site or contacting us, you agree to this policy.",
      },
    },
    {
      id: "data-we-collect",
      title: { ar: "البيانات التي نجمعها", en: "Data we collect" },
      intro: {
        ar: "نجمع فقط ما تقدّمه لنا بنفسك عبر نموذج التواصل أو واتساب أو البريد الإلكتروني:",
        en: "We only collect what you give us yourself through the contact form, WhatsApp or email:",
      },
      items: [
        { ar: "الاسم ورقم الهاتف، والبريد الإلكتروني واسم الشركة إن وُجدا.", en: "Your name and phone number, and your email and company name if you share them." },
        { ar: "الخدمة التي تهمّك ومحتوى رسالتك.", en: "The service you are interested in and the content of your message." },
        {
          ar: "بيانات تقنية عامة تسجّلها الاستضافة تلقائيًا، مثل عنوان IP ونوع المتصفح، لأغراض الأمان ومنع الرسائل المزعجة.",
          en: "General technical data recorded automatically by our hosting, such as IP address and browser type, for security and to block spam.",
        },
      ],
    },
    {
      id: "how-we-use-data",
      title: { ar: "كيف نستخدم بياناتك", en: "How we use your data" },
      intro: { ar: "لا نبيع بياناتك ولا نشاركها مع جهات إعلانية. نستخدمها فقط من أجل:", en: "We never sell your data or share it with advertisers. We only use it to:" },
      items: [
        { ar: "الرد على استفسارك وإرسال عرض مناسب لمشروعك.", en: "Answer your enquiry and send a suitable offer for your project." },
        { ar: "التواصل معك بخصوص طلبك ومتابعة مشروعك.", en: "Contact you about your request and follow up on your project." },
        { ar: "تحسين الموقع وتجربة الاستخدام.", en: "Improve the website and its experience." },
        { ar: "الالتزام بأي متطلبات قانونية، إن وُجدت.", en: "Meet any legal requirements, where they apply." },
      ],
    },
    {
      id: "storage-and-access",
      title: { ar: "أين نخزّن البيانات ومن يصل إليها", en: "Where data is stored and who can see it" },
      intro: {
        ar: "تصلنا رسائل نموذج التواصل على بريدنا الإلكتروني عبر مزوّد خدمة بريد آمن، ويقتصر الوصول إليها على فريق True Solutions. نستعين بمزوّدي خدمات تقنية (الاستضافة والبريد الإلكتروني) لتشغيل الموقع، وهم ملزمون بحماية البيانات.",
        en: "Contact form messages reach our inbox through a secure email provider, and only the True Solutions team can read them. We rely on technical providers (hosting and email) to run the site, and they are bound to protect the data.",
      },
    },
    {
      id: "cookies",
      title: { ar: "ملفات تعريف الارتباط والتخزين المحلي", en: "Cookies and local storage" },
      intro: {
        ar: "لا نستخدم ملفات تعريف ارتباط إعلانية أو أدوات تتبّع. يحفظ الموقع في متصفحك بعض التفضيلات فقط، مثل اللغة والوضع الليلي أو النهاري، ليتذكّرها في زيارتك القادمة. يمكنك حذفها في أي وقت من إعدادات متصفحك.",
        en: "We use no advertising cookies or tracking tools. The site keeps only a few preferences in your browser, such as language and dark or light mode, to remember them on your next visit. You can clear them at any time in your browser settings.",
      },
    },
    {
      id: "retention",
      title: { ar: "مدة الاحتفاظ بالبيانات", en: "How long we keep data" },
      intro: {
        ar: "نحتفظ ببيانات التواصل للمدة اللازمة لخدمتك ومتابعة طلبك، ثم نحذفها عند انتهاء الحاجة إليها، ما لم يوجد التزام قانوني بخلاف ذلك.",
        en: "We keep contact details for as long as needed to serve you and follow up on your request, then delete them when no longer needed, unless the law requires otherwise.",
      },
    },
    {
      id: "your-rights",
      title: { ar: "حقوقك", en: "Your rights" },
      items: [
        { ar: "طلب نسخة من بياناتك التي لدينا.", en: "Ask for a copy of the data we hold about you." },
        { ar: "طلب تصحيح بياناتك أو حذفها.", en: "Ask us to correct or delete your data." },
        { ar: "الاعتراض على استخدام بياناتك في التواصل معك.", en: "Object to us using your data to contact you." },
      ],
      outro: {
        ar: "لممارسة أي من هذه الحقوق، راسلنا وسنرد عليك في أقرب وقت:",
        en: "To use any of these rights, email us and we will reply as soon as we can:",
      },
      contact: true,
    },
    {
      id: "external-links",
      title: { ar: "الروابط الخارجية", en: "External links" },
      intro: {
        ar: "قد يحتوي الموقع على روابط لمواقع أخرى، مثل واتساب وفيسبوك ومشاريع عملائنا. لا نتحكم في سياسات خصوصيتها ولا نتحمّل مسؤوليتها.",
        en: "The site may link to other websites, such as WhatsApp, Facebook and our clients' projects. We don't control their privacy policies and are not responsible for them.",
      },
    },
    {
      id: "policy-updates",
      title: { ar: "تحديث السياسة", en: "Changes to this policy" },
      intro: {
        ar: "قد نحدّث هذه السياسة من وقت لآخر، وسيظهر تاريخ آخر تحديث أعلى الصفحة. استمرارك في استخدام الموقع بعد التحديث يعني موافقتك عليه.",
        en: "We may update this policy from time to time; the date of the last update appears at the top of the page. Continuing to use the site after an update means you accept it.",
      },
    },
    {
      id: "contact",
      title: { ar: "تواصل معنا", en: "Contact us" },
      intro: { ar: "لأي استفسار عن الخصوصية:", en: "For any privacy question:" },
      contact: true,
    },
  ],
};

export const termsOfService: LegalDocument = {
  title: { ar: "الشروط والأحكام", en: "Terms and conditions" },
  lead: {
    ar: "قواعد واضحة للتعامل معنا، حتى تعرف من البداية ما لك وما عليك.",
    en: "Clear rules for working with us, so you know from the start what to expect and what is expected of you.",
  },
  updated: lastUpdated,
  sections: [
    {
      id: "scope",
      title: { ar: "نطاق هذه الشروط", en: "Scope of these terms" },
      intro: {
        ar: "تنظّم هذه الشروط استخدام موقع True Solutions والتعامل معنا في خدمات التصميم والتطوير. عند الاتفاق على مشروع، يكون عرض السعر أو العقد المكتوب هو المرجع الأساسي لتفاصيل النطاق والمدة والتكلفة، وتُكمّله هذه الشروط.",
        en: "These terms cover the use of the True Solutions website and working with us on design and development services. When we agree on a project, the approved quote or written contract is the main reference for scope, timeline and cost, and these terms complete it.",
      },
    },
    {
      id: "services",
      title: { ar: "الخدمات ونطاق العمل", en: "Services and scope of work" },
      intro: {
        ar: "تُحدَّد مخرجات كل مشروع في عرض السعر المعتمد. أي عمل خارج هذا النطاق يُعدّ طلبًا إضافيًا يُتفق على تكلفته ومدته قبل البدء.",
        en: "Each project's deliverables are set out in the approved quote. Any work outside that scope is an extra request, with its cost and timeline agreed before it starts.",
      },
    },
    {
      id: "pricing",
      title: { ar: "الأسعار والدفع", en: "Pricing and payment" },
      items: [
        {
          ar: "أي أسعار أو تكلفة تقريبية نذكرها قبل التعاقد استرشادية، والسعر النهائي هو المذكور في عرض السعر المعتمد.",
          en: "Any prices or estimates we give before signing are indicative; the final price is the one in the approved quote.",
        },
        {
          ar: "تُسدَّد الدفعات وفق الجدول المتفق عليه، ويبدأ العمل بعد سداد الدفعة الأولى.",
          en: "Payments follow the agreed schedule, and work starts once the first payment is made.",
        },
        { ar: "قد يتأخر التسليم أو يتوقف العمل إذا تأخر سداد دفعة مستحقة.", en: "Delivery may be delayed, or work paused, if a due payment is late." },
      ],
    },
    {
      id: "client-responsibilities",
      title: { ar: "مسؤوليات العميل", en: "Client responsibilities" },
      items: [
        {
          ar: "توفير المحتوى والمواد (نصوص، صور، شعارات) في المواعيد المتفق عليها.",
          en: "Provide content and materials (text, images, logos) on the agreed dates.",
        },
        { ar: "التأكد من أن المحتوى المقدَّم مملوك له أو مرخّص له باستخدامه.", en: "Make sure the content provided is owned by, or licensed to, the client." },
        {
          ar: "الرد على طلبات الاعتماد والمراجعة في وقت معقول حتى لا يتأخر الجدول.",
          en: "Respond to approval and review requests in reasonable time so the schedule isn't delayed.",
        },
      ],
    },
    {
      id: "revisions",
      title: { ar: "المراجعات والتعديلات", en: "Revisions and changes" },
      intro: {
        ar: "يتضمن كل مشروع عددًا محددًا من جولات المراجعة يُذكر في عرض السعر. التعديلات الإضافية بعد اعتماد المراحل أو خارج هذا العدد قد تُحتسب بشكل منفصل.",
        en: "Each project includes a set number of revision rounds, stated in the quote. Extra changes after a stage is approved, or beyond that number, may be charged separately.",
      },
    },
    {
      id: "intellectual-property",
      title: { ar: "الملكية الفكرية", en: "Intellectual property" },
      items: [
        {
          ar: "تنتقل ملكية التصميم والكود المسلَّمين للعميل بعد سداد كامل المستحقات.",
          en: "Ownership of the delivered design and code passes to the client once everything due is paid.",
        },
        {
          ar: "تظل الأدوات والمكتبات ومكوّنات الطرف الثالث خاضعة لتراخيصها الأصلية.",
          en: "Third-party tools, libraries and components remain under their own licences.",
        },
        {
          ar: "يحق لنا عرض المشروع المنفَّذ ضمن معرض أعمالنا ومواد التسويق، ما لم يُتفق كتابيًا على غير ذلك.",
          en: "We may show the finished project in our portfolio and marketing, unless agreed otherwise in writing.",
        },
      ],
    },
    {
      id: "third-party",
      title: { ar: "الاستضافة والدومين وخدمات الطرف الثالث", en: "Hosting, domains and third-party services" },
      intro: {
        ar: "قد يعتمد المشروع على خدمات طرف ثالث (استضافة، دومين، متاجر التطبيقات، بوابات دفع). تخضع هذه الخدمات لشروط مزوّديها ورسومهم، ولا نتحمّل مسؤولية انقطاعها أو تغيير سياساتها.",
        en: "A project may rely on third-party services (hosting, domains, app stores, payment gateways). These are subject to their providers' terms and fees, and we are not responsible for their outages or policy changes.",
      },
    },
    {
      id: "support",
      title: { ar: "الدعم بعد التسليم", en: "Support after delivery" },
      intro: {
        ar: "تُحدَّد فترة الدعم بعد الإطلاق وشروط الصيانة المستمرة، إن وُجدت، في عرض السعر الخاص بكل مشروع.",
        en: "The support period after launch, and any ongoing maintenance terms, are set out in each project's quote.",
      },
    },
    {
      id: "no-guarantee",
      title: { ar: "عدم ضمان النتائج", en: "No guaranteed results" },
      intro: {
        ar: "نلتزم بتنفيذ أساس تقني سليم يدعم ظهور مشروعك وأداءه، لكننا لا نضمن ترتيبًا محددًا في محركات البحث ولا حجم مبيعات أو زيارات معيّنًا، فهذه النتائج تتأثر بعوامل خارجة عن إرادتنا.",
        en: "We build a sound technical base that supports your project's visibility and performance, but we can't guarantee a specific search ranking or level of sales or traffic, as these depend on factors outside our control.",
      },
    },
    {
      id: "liability",
      title: { ar: "حدود المسؤولية", en: "Limitation of liability" },
      intro: {
        ar: "لا نتحمّل مسؤولية أي خسائر غير مباشرة ناتجة عن استخدام الموقع أو المشروع المسلَّم، وتقتصر مسؤوليتنا في حدها الأقصى على قيمة ما سدّده العميل عن الخدمة محل النزاع.",
        en: "We are not liable for any indirect losses from using the website or the delivered project, and our liability is limited to the amount the client paid for the service in dispute.",
      },
    },
    {
      id: "termination",
      title: { ar: "الإلغاء والإنهاء", en: "Cancellation and termination" },
      intro: {
        ar: "يحق لأي من الطرفين إنهاء التعاقد كتابيًا. في حال الإلغاء، يُسدَّد ما يقابل العمل المنجز حتى تاريخ الإنهاء وفق ما يُتفق عليه في العقد.",
        en: "Either party may end the agreement in writing. On cancellation, the work completed up to that date is paid for as agreed in the contract.",
      },
    },
    {
      id: "governing-law",
      title: { ar: "القانون الواجب التطبيق", en: "Governing law" },
      intro: {
        ar: "تخضع هذه الشروط وتُفسَّر وفق القوانين المعمول بها في الدولة المتفق عليها في العقد، وتُحَل أي خلافات بالتفاهم الودّي أولًا ثم عبر الجهات المختصة.",
        en: "These terms are governed by the laws of the country agreed in the contract. Any dispute is settled amicably first, then through the competent authorities.",
      },
    },
    {
      id: "contact",
      title: { ar: "تواصل معنا", en: "Contact us" },
      intro: { ar: "لأي استفسار عن هذه الشروط:", en: "For any question about these terms:" },
      contact: true,
    },
  ],
};
