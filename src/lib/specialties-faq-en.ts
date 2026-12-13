// English FAQs for the specialty pages (/en/especialidades/[slug]).
// They mirror the Spanish FAQs in SPECIALTIES_MAP (src/lib/content.ts).
import type { FAQ } from "@/lib/db/specialties";

export const SPECIALTY_FAQ_EN: Record<string, FAQ[]> = {
  "ginecologo-puerto-vallarta": [
    { q: "How often should I see a gynecologist?", a: "An annual gynecological check-up is recommended starting at age 21 or when you become sexually active. Pregnant women have more frequent visits depending on the trimester." },
    { q: "Do you offer 3D and 4D ultrasound in the office?", a: "Yes. Our gynecologists have 3D and 4D ultrasound equipment right in the office for fetal monitoring and gynecological diagnosis, so you don't need to go to a hospital." },
    { q: "Do you see international or foreign patients?", a: "Absolutely. Madeira Medical Group is located in Versalles, an area with many local and international patients. Our doctors speak Spanish and English." },
    { q: "What should I do if I have a gynecological emergency?", a: "Contact us on WhatsApp at +52 322 293-6235. Our team will guide you right away and, if needed, refer you to the right hospital." },
  ],
  "ortodoncista-invisalign-puerto-vallarta": [
    { q: "How long does Invisalign treatment take?", a: "It depends on how complex the case is, but on average it takes between 6 and 18 months. We estimate the time for your specific case during the first evaluation." },
    { q: "Is Invisalign more expensive than traditional braces?", a: "Invisalign costs about the same as high-quality fixed braces. We offer payment plans, and the comfort and look of clear aligners usually make it worth it." },
    { q: "At what age can orthodontic treatment start?", a: "For children, jaw orthopedics can start at age 6–7. Fixed braces or Invisalign are usually recommended from age 12, once all permanent teeth are in." },
    { q: "Do you see medical tourism patients for orthodontics?", a: "Yes, we see patients from Mexico and abroad. We can start your evaluation and treatment plan while you're in Puerto Vallarta and follow up virtually." },
  ],
  "implantes-dentales-puerto-vallarta": [
    { q: "How long does a dental implant last?", a: "With proper care, titanium dental implants can last a lifetime. The crown (the visible part) may need to be replaced after 10–15 years depending on wear." },
    { q: "Is the implant procedure painful?", a: "The procedure is done under local anesthesia, so you won't feel pain during surgery. You may have mild discomfort for a few days afterward, which is managed with medication." },
    { q: "Can I get dental implants during a trip to Puerto Vallarta?", a: "Yes. Many of our patients are medical tourists. Placing the implant takes one session; healing into the bone takes 3–6 months, and follow-up can be coordinated with your dentist at home." },
    { q: "What does smile design include?", a: "Smile design combines whitening, veneers, implants or crowns depending on your case. We start with a photo analysis and a digital simulation so you can see the result before treatment begins." },
  ],
  "cirugia-plastica-puerto-vallarta": [
    { q: "What are the most requested aesthetic procedures?", a: "The most common are blepharoplasty (eyelids), buccal fat removal, botulinum toxin, facial fillers and neck liposuction. We offer a personal evaluation to define the right plan for you." },
    { q: "How much recovery time will I need?", a: "It depends on the procedure. Non-surgical treatments (Botox, fillers) need no recovery time. Larger surgeries may need 7–14 days of relative rest." },
    { q: "Will the results look natural?", a: "Our philosophy is harmony and a natural look. We use conservative techniques that enhance your features without looking 'done'." },
    { q: "Do you see medical tourism patients?", a: "Yes. Puerto Vallarta is a well-known medical tourism destination. We can coordinate your procedure and recovery during your visit." },
  ],
  "medicina-estetica-puerto-vallarta": [
    { q: "How long does botulinum toxin (Botox) last?", a: "Botox lasts between 3 and 6 months depending on the treated area and your metabolism. Preventive touch-ups every 4–5 months are recommended." },
    { q: "Are collagen biostimulators safe?", a: "Yes. Products like Sculptra or Radiesse have strong scientific evidence. They gradually and safely stimulate your body's own collagen production." },
    { q: "At what age is preventive aesthetic medicine recommended?", a: "Many patients start preventive treatments at 28–30. Preventive aesthetic medicine slows aging and uses less product than corrective treatments." },
    { q: "Can I get a treatment and go back to work the same day?", a: "Most non-surgical treatments are outpatient with no downtime. With Botox and fillers you can return to your activities right away." },
  ],
  "endocrinologo-puerto-vallarta": [
    { q: "When should I see an endocrinologist?", a: "If you have diabetes, thyroid problems, hard-to-control weight, hormonal imbalances, or growth disorders in children, an endocrinologist is the right specialist." },
    { q: "Do you treat type 1 and type 2 diabetes?", a: "Yes. We treat both types with up-to-date protocols, including continuous glucose monitoring, insulin pumps and GLP-1 therapy for type 2 diabetes." },
    { q: "Do you have a pediatric endocrinologist?", a: "Yes. Our pediatric endocrinologist specializes in growth and puberty problems, childhood diabetes and calcium metabolism in children." },
    { q: "What tests should I bring to my first visit?", a: "Ideally bring recent lab results (glucose, HbA1c, thyroid panel, lipid panel). If you don't have them, BIOS LAB inside Madeira Medical Group can take them the same day." },
  ],
  "alergia-inmunologia-pediatria-puerto-vallarta": [
    { q: "At what age can an allergy test be done?", a: "Skin prick tests can be done from age 2. For younger babies we use specific blood tests to detect sensitivities." },
    { q: "What is allergy immunotherapy?", a: "It is the only treatment that addresses the cause of the allergy. It gives increasing doses of the allergen to desensitize the patient, on a classic or accelerated schedule." },
    { q: "Does the specialist also see adults?", a: "Yes. Dr. Zúñiga Reyes treats both children and adults with allergy and clinical immunology problems." },
    { q: "Can you handle pediatric urgent care?", a: "We see urgent visits during office hours. For serious emergencies after hours, we direct you to Puerto Vallarta hospitals with pediatric emergency rooms." },
  ],
  "medicina-interna-puerto-vallarta": [
    { q: "When should I see an internal medicine doctor?", a: "When you have chronic conditions such as high blood pressure, diabetes, autoimmune diseases, or several conditions at once. The internist coordinates your overall health." },
    { q: "Do you do same-day pre-surgery evaluations?", a: "Yes. We can schedule a pre-operative evaluation on short notice. It includes medical history, EKG, lab interpretation and a clearance note for surgery." },
    { q: "Do you review lab results from other labs?", a: "Absolutely. If you bring previous results from any lab, our internist reviews them in the context of your full medical history." },
    { q: "Do you see international patients without local medical records?", a: "Yes. Many of our patients are visitors or foreign residents. We work with whatever records you bring and do a full evaluation from scratch if needed." },
  ],
  "geriatra-puerto-vallarta": [
    { q: "At what age should I see a geriatrician?", a: "Usually from age 65, or earlier if there are several chronic conditions, frequent falls, memory loss or loss of independence." },
    { q: "Do you evaluate dementia and Alzheimer's?", a: "Yes. We use validated cognitive tests (Mini-Mental, MoCA) and create a diagnosis and follow-up plan for cognitive decline and dementia." },
    { q: "Can you make home visits in Puerto Vallarta?", a: "Please check availability directly with our specialist. For patients with limited mobility we look at care alternatives." },
    { q: "Do you see foreign retirees living in Puerto Vallarta?", a: "Yes. We have extensive experience with American and Canadian retirees in the area. Visits can be in English if needed." },
  ],
  "nutriologo-puerto-vallarta": [
    { q: "What does the first nutrition visit include?", a: "The first visit includes medical history, body measurements, InBody body-composition analysis, a nutritional diagnosis and your personalized meal plan." },
    { q: "Can you help if I have a medical condition like diabetes or hypothyroidism?", a: "Yes. Clinical nutrition complements medical treatment of chronic conditions. We work together with the specialists at Madeira Medical Group." },
    { q: "Do you offer virtual follow-up?", a: "Yes. Follow-up visits can be in person or online, with access to a nutrition app to log your meals and stay in touch." },
    { q: "How soon will I see results?", a: "Most patients see changes in body composition in 4–6 weeks when they follow the plan. Results depend on each person's goal and starting point." },
  ],
  "psicologo-puerto-vallarta": [
    { q: "What is vicarious violence?", a: "It is violence in which the abuser harms you through your children, using them to cause suffering. As forensic psychologists we evaluate, document and prepare the expert report that supports your case before the courts." },
    { q: "What is a forensic psychological evaluation and what is it for?", a: "It is a professional evaluation with legal validity that is presented as evidence in family, criminal or domestic violence cases. It can establish psychological harm, credibility of testimony, parental fitness, or the impact of sexual offenses and family violence." },
    { q: "Do you handle custody and parental alienation cases?", a: "Yes. We evaluate parental fitness and family dynamics, with reports that can be presented to the family court to protect the children's well-being." },
    { q: "Do you offer therapy for anxiety, trauma and depression?", a: "Yes. We treat anxiety, panic attacks, depression, grief and post-traumatic stress (PTSD) with an integrative approach that includes Acceptance and Commitment Therapy (ACT) and mindfulness. Sessions in person in Versalles or online, in English or Spanish." },
    { q: "How do I know if I need therapy?", a: "If you're dealing with anxiety, ongoing sadness, relationship problems, violence, or a stage of life you feel you can't handle alone, a session with a psychologist can help you regain balance." },
  ],
  "laboratorio-clinico-puerto-vallarta": [
    { q: "Do I need an appointment for the lab?", a: "Not necessarily. You can walk in during opening hours. For special tests or fasting blood work, we recommend checking the schedule first." },
    { q: "How soon are results ready?", a: "Most basic tests are ready the same day. Some specialized tests can take 24–48 hours. We let you know when they're available." },
    { q: "Can you send results digitally?", a: "Yes. Results can be sent digitally so your doctor has them before your visit." },
    { q: "Do you run complete prenatal panels?", a: "Yes. Our prenatal panel includes TORCH, glucose, blood type, urinalysis and every test requested for pregnancy check-ups." },
  ],
  "armonizacion-facial-puerto-vallarta": [
    { q: "How long does hyaluronic acid last?", a: "Depending on the area and product, hyaluronic acid lasts between 9 and 18 months. Areas with little movement (chin, cheekbones) last longer than lips or under-eye circles." },
    { q: "Does facial harmonization look natural?", a: "With the right technique and dose, absolutely. The goal is to enhance your natural beauty, not change who you are. Our philosophy is 'less is more'." },
    { q: "How long does a facial harmonization session take?", a: "A full session can take 45 minutes to 1.5 hours depending on the procedures included. It's outpatient and needs no recovery time." },
    { q: "Can I get facial harmonization before an important event?", a: "We recommend doing it at least 2 weeks before an important event so any mild swelling goes down and the result looks its best." },
  ],
  "cirugia-maxilofacial-puerto-vallarta": [
    { q: "Does wisdom tooth removal require a hospital stay?", a: "Usually not. Most wisdom tooth extractions are done as outpatient procedures with local anesthesia or conscious sedation. Only very complex cases need a hospital." },
    { q: "What is orthognathic surgery?", a: "It is surgery to correct deformities of the facial skeleton that affect the bite, chewing and appearance. It is done together with orthodontic treatment." },
    { q: "Do you treat facial fractures from accidents?", a: "Yes. Dr. Martínez Rojo has experience treating facial trauma. Contact us so we can assess the urgency and coordinate the right care." },
    { q: "How long is recovery after wisdom tooth removal?", a: "Generally 3–5 days of mild to moderate discomfort controlled with medication. The tissue heals completely in 2–3 weeks." },
  ],
  "medicina-regenerativa-puerto-vallarta": [
    { q: "What is bioidentical hormone therapy?", a: "These are hormones with the same structure as the ones your body makes. They're used to restore optimal hormone levels in menopause, andropause and hormone deficiencies." },
    { q: "What are exosomes used for?", a: "Exosomes are extracellular vesicles that carry growth factors. They're used for tissue regeneration, facial rejuvenation, hair loss and injury recovery." },
    { q: "Is regenerative medicine safe?", a: "Yes, when performed by certified doctors. Our specialists follow evidence-based protocols and use certified pharmaceutical-grade products." },
    { q: "How many sessions will I need to see results?", a: "It depends on the treatment and goal. Some protocols show improvement from the first session; others are 3–6 month processes for deeper metabolic optimization." },
  ],
};
