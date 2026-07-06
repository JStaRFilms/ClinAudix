export interface Facility {
  id: string;
  name: string;
  state: string;
}

const LOCAL_FACILITIES: Facility[] = [
  { id: 'fethae', name: 'Federal Teaching Hospital, Ado-Ekiti (FETHAE)', state: 'Ekiti' },
  { id: 'eksuth', name: 'Ekiti State University Teaching Hospital (EKSUTH)', state: 'Ekiti' },
  { id: 'abuad', name: 'Afe Babalola University Multi-System Hospital (ABUAD MSH)', state: 'Ekiti' },
  { id: 'ssh-ado', name: 'State Specialist Hospital, Ado-Ekiti', state: 'Ekiti' },
  { id: 'luth', name: 'Lagos University Teaching Hospital (LUTH)', state: 'Lagos' },
  { id: 'uch', name: 'University College Hospital (UCH), Ibadan', state: 'Oyo' },
  { id: 'oauthc', name: 'Obafemi Awolowo University Teaching Hospitals Complex (OAUTHC)', state: 'Osun' },
  { id: 'nha', name: 'National Hospital, Abuja', state: 'FCT' }
];

export const facilitiesService = {
  /**
   * Fetches facilities from the database API route or falls back to a local registry.
   * This structure prevents exposing Neon database credentials on the client side.
   */
  async getFacilities(): Promise<Facility[]> {
    try {
      // Simulate network request delay
      await new Promise((resolve) => setTimeout(resolve, 150));
      
      const response = await fetch('/api/facilities');
      if (!response.ok) {
        throw new Error('Neon DB API endpoint offline or not configured');
      }
      return (await response.json()) as Facility[];
    } catch (error) {
      // Quietly log the fallback message
      console.info('Database API offline. Loaded local clinical facilities registry.', error);
      return LOCAL_FACILITIES;
    }
  }
};
