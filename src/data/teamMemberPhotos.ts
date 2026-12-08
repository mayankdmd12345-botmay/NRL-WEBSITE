/**
 * CENTRALIZED TEAM MEMBER PHOTOGRAPH MAPPING
 * ==========================================
 * Maps each existing team member ID (`member-1` .. `member-10`) to their
 * uploaded photograph in `public/images/team/members/`.
 *
 * Kunal Mittal (`member-8`) remains `null` (neutral portrait placeholder)
 * until his photograph is added.
 */
export const teamMemberPhotos: Record<string, string | null> = {
  "member-1": "/images/team/members/mayank.jpg", // Mayank
  "member-2": "/images/team/members/aarav.jpg", // Aarav
  "member-3": "/images/team/members/gagan.jpg", // Gagan
  "member-4": "/images/team/members/aayush.jpg", // Aayush
  "member-5": "/images/team/members/anushka.jpg", // Anuskha
  "member-6": "/images/team/members/anshika.jpg", // Anshika
  "member-7": "/images/team/members/avika.jpg", // Avika
  "member-8": "/images/team/members/kunal-mittal.jpg", // Kunal Mittal — Part Assembler
  "member-9": "/images/team/members/kunal.jpg", // Kunal
  "member-10": "/images/team/members/aviyansh.jpg", // Aviyansh
};
