// Graduate words and wins, taken from messages De'trybe students sent.
// First names only, to protect students' privacy.

export type Story = {
  quote: string;
  name: string;
  program: string;
  year: string;
  photo?: string;
};

export const stories: Story[] = [
  {
    quote: "You take your time to explain in detail and you’re always ready to assist. The class is worth every penny I paid.",
    name: "Dvary",
    program: "Master VA with Dera",
    year: "2025",
  },
  {
    quote: "Thank you ma, you taught me well. Thanks for carrying us along and pouring yourself out to us. I appreciate it.",
    name: "Favour",
    program: "Master VA with Dera",
    year: "2025",
  },
  {
    quote: "You’re the best coach!",
    name: "A Master VA student",
    program: "Master VA with Dera",
    year: "2025",
  },
];

/** Results students shared after the course. */
export const wins: { name: string; text: string }[] = [
  { name: "Adetunji", text: "Hired as a virtual assistant through RemoteVA." },
  { name: "Upwork", text: "Hired as a virtual assistant for a culinary travel brand, starting immediately." },
  { name: "A Master VA student", text: "Invited to interview for a virtual assistant role after reworking her CV in class." },
];

/** Video testimonials (files in /public/videos). */
export const videos: { name: string; label: string; src: string; poster: string }[] = [
  { name: "Precious Abengowe", label: "Cohort 2", src: "/videos/precious-abengowe.mp4", poster: "/videos/precious-abengowe.jpg" },
  { name: "Amaka Ikwaneme", label: "Master VA student", src: "/videos/amaka-ikwaneme.mp4", poster: "/videos/amaka-ikwaneme.jpg" },
  { name: "Peter Mary", label: "Master VA student", src: "/videos/peter-mary.mp4", poster: "/videos/peter-mary.jpg" },
  { name: "Master VA student", label: "Student review", src: "/videos/student-testimonial-4.mp4", poster: "/videos/student-testimonial-4.jpg" },
];

/**
 * Screenshots of real messages and results (files in /public/images/proof).
 * Personal details such as phone numbers, other people's emails and
 * signatures are blurred or left out.
 */
export const proofShots: { src: string; alt: string; caption: string; width: number; height: number }[] = [
  { src: "/images/proof/upwork-hired.jpg", caption: "Hired on Upwork", alt: "Upwork email: hired as a virtual assistant for a culinary travel brand", width: 600, height: 1298 },
  { src: "/images/proof/remoteva-welcome.jpg", caption: "Welcome to RemoteVA", alt: "Email welcoming Adetunji to RemoteVA after a successful selection", width: 1000, height: 672 },
  { src: "/images/proof/chat-worth-every-penny.jpg", caption: "“Worth every penny”", alt: "WhatsApp message: the class is worth every penny I paid", width: 720, height: 677 },
  { src: "/images/proof/interview-invite-cv.jpg", caption: "Interview invite after CV work", alt: "RemoteVA interview invitation, with the coach replying: glad we worked on the CV", width: 717, height: 886 },
  { src: "/images/proof/remoteva-offer-letter.jpg", caption: "Employment offer: Virtual Assistant", alt: "First page of a virtual assistant employment offer through RemoteVA", width: 540, height: 480 },
  { src: "/images/proof/chat-best-coach.jpg", caption: "“You’re the best coach”", alt: "WhatsApp message from a student: you’re the best coach, with a photo of her calendar assignment", width: 720, height: 1271 },
  { src: "/images/proof/upwork-invite.jpg", caption: "Invited to an Upwork job", alt: "Upwork email: invited to submit a proposal for a virtual assistant job", width: 600, height: 1298 },
  { src: "/images/proof/interview-invite.jpg", caption: "Interview with RemoteVA", alt: "RemoteVA email inviting a student to a virtual assistant interview", width: 760, height: 950 },
];
