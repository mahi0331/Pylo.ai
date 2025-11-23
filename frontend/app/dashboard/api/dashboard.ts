import { getHeader, getHeaderForFormData } from "@/app/(presentation-generator)/services/api/header";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000';

export class DashboardApi {
  /**
   * Get presentation data by ID
   */
  static async getPresentation(presentationId: string) {
    try {
      const headers = getHeader();
      const response = await fetch(`${BASE_URL}/ppt/presentation?presentation_id=${presentationId}`, {
        method: 'GET',
        headers,
      });

      if (!response.ok) {
        throw new Error(`Failed to get presentation: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('[PYLO-AI] Error fetching presentation:', error);
      throw error;
    }
  }

  /**
   * Set slide thumbnail
   */
  static async setSlideThumbnail(presentationId: string, file: File) {
    try {
      const headers = getHeaderForFormData();
      const formData = new FormData();
      formData.append('thumbnail', file);
      formData.append('presentation_id', presentationId);

      const response = await fetch(`${BASE_URL}/ppt/presentation/thumbnail`, {
        method: 'POST',
        headers,
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Failed to set slide thumbnail: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('[PYLO-AI] Error setting slide thumbnail:', error);
      throw error;
    }
  }
}
