export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_CONTENT: { title: string; subtitle: string; items: FaqItem[] } = {
  title: "Common Questions",
  subtitle:
    "Quick answers about bookings, vaccinations, boarding, and how we care for every pet.",
  items: [
    {
      id: "faq-1",
      question: "How should I prepare my pet for a grooming appointment?",
      answer:
        "A short walk beforehand helps dogs settle calmly during their session. Let our groomers know about any sensitive areas, skin conditions, or past anxieties so we can adjust water temperature, brushing tools, and pacing.",
    },
    {
      id: "faq-2",
      question: "What vaccinations are required for boarding and training?",
      answer:
        "For the safety of all pets, we require up-to-date core vaccinations (rabies, DHPP, and Bordetella for dogs; FVRCP and rabies for cats). If your pet is due for a booster, our veterinary team can complete it prior to check-in.",
    },
    {
      id: "faq-3",
      question: "Can I tour the boarding suites before booking a stay?",
      answer:
        "Yes. We welcome pet parents to visit during office hours, meet the caregivers, and see our resting areas and supervised play zones so you feel completely confident before leaving your companion with us.",
    },
    {
      id: "faq-4",
      question: "How does the pet adoption process work at Paws n' Play?",
      answer:
        "Start by visiting our center or sending a message through our contact form. We arrange a relaxed meet-and-greet, share the pet's full health history from our veterinary team, and guide you through the transition home.",
    },
    {
      id: "faq-5",
      question: "Do you carry nutrition and essentials for birds and fish too?",
      answer:
        "Yes. Alongside dog and cat essentials, our shop stocks balanced seed blends, perches, water dispensers, aquariums, gravel, and specialty fish food carefully vetted by our care team.",
    },
  ],
};
